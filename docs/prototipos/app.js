(() => {
  const screens = Array.from(document.querySelectorAll(".screen"));
  const title = document.getElementById("page-title");
  const navButtons = Array.from(document.querySelectorAll(".nav-link"));
  const profiles = {
    student: "Estudante",
    professor: "Professor",
    coordinator: "Coordenação",
  };

  const sampleQuestions = [
    {
      prompt: "Qual prática ajuda a tornar os requisitos de um sistema mais claros antes da implementação?",
      options: [
        "Começar a programar antes de conversar com os usuários.",
        "Validar os requisitos com as pessoas interessadas.",
        "Evitar registrar decisões do projeto.",
        "Definir prazo sem conhecer as necessidades.",
      ],
      answer: 1,
    },
    {
      prompt: "Em um simulado, o que deve ocorrer quando o tempo definido chega ao fim?",
      options: [
        "A tentativa é pausada até o estudante retornar.",
        "As respostas são apagadas.",
        "A tentativa é encerrada e o resultado é calculado.",
        "O cronômetro reinicia automaticamente.",
      ],
      answer: 2,
    },
    {
      prompt: "Qual informação deve aparecer em um relatório destinado à coordenação, segundo a regra de privacidade do projeto?",
      options: [
        "Respostas identificadas de cada estudante.",
        "E-mails institucionais dos participantes.",
        "Indicadores agregados sem identificação individual.",
        "Senhas dos usuários para auditoria.",
      ],
      answer: 2,
    },
  ];

  const state = {
    currentProfile: "student",
    answerSent: false,
    currentQuestionId: null,
    favorites: new Set(),
    showFavoritesOnly: false,
    pending: [],
    approved: [
      {
        id: "sample-discussion",
        text: "Uma revisão com as partes interessadas ajuda a confirmar se o requisito foi entendido da mesma forma.",
        kind: "comment",
      },
    ],
    attemptHistory: [],
    adminQuestions: [
      {
        id: "sample-1",
        prompt: "Como reduzir ambiguidades antes de iniciar o desenvolvimento de um sistema?",
        options: ["Começar a programar antes de conversar com os usuários.", "Validar requisitos com as pessoas interessadas.", "Evitar registrar decisões do projeto.", "Definir prazo sem conhecer as necessidades."],
        explanations: [
          "Iniciar sem alinhamento deixa decisões importantes para uma etapa tardia.",
          "Correta. A validação com stakeholders ajuda a revelar divergências e esclarecer necessidades.",
          "A documentação apoia a comunicação e a rastreabilidade das decisões.",
          "Estimativas não substituem a elicitação e a validação de requisitos.",
        ],
        correctIndex: 1,
        year: "2025",
        course: "Formação Geral",
        component: "Formação geral",
        tags: ["Conhecimentos gerais"],
        active: true,
        sample: true,
      },
    ],
    editingQuestionId: null,
    sim: {
      active: false,
      finished: false,
      seconds: 900,
      timerId: null,
      index: 0,
      answers: Array(sampleQuestions.length).fill(null),
    },
  };

  function canViewScreen(name) {
    if (name === "moderation" || name === "admin") {
      return state.currentProfile === "professor";
    }
    if (name === "report") {
      return state.currentProfile === "coordinator";
    }
    return true;
  }

  function applyProfile(profile) {
    state.currentProfile = profile;
    const label = profiles[profile];

    document.querySelector(".avatar-button").textContent = label.charAt(0);
    document.querySelector(".avatar-button").setAttribute("aria-label", `Perfil demonstrativo: ${label}`);

    let visibleManagementTools = false;
    navButtons.forEach((button) => {
      const requiredRole = button.dataset.role;
      const visible = !requiredRole || canViewScreen(button.dataset.screen);
      button.hidden = !visible;
      visibleManagementTools ||= visible && Boolean(requiredRole);
    });

    document.getElementById("management-navigation").hidden = !visibleManagementTools;
    renderForumDiscussions();

    if (!canViewScreen(document.querySelector(".screen:not([hidden])")?.id.replace("screen-", "") || "dashboard")) {
      showScreen("dashboard");
    }
  }

  function showScreen(name) {
    if (!canViewScreen(name)) {
      showScreen("dashboard");
      return;
    }
    const target = document.getElementById(`screen-${name}`);
    if (!target) return;
    screens.forEach((screen) => {
      screen.hidden = screen !== target;
    });
    title.textContent = target.dataset.title || "ENADE+";
    const activeScreen = name === "question-detail" ? "questions" : name;
    navButtons.forEach((button) => {
      button.classList.toggle("active", button.dataset.screen === activeScreen);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function renderQuestionList() {
    const list = document.getElementById("question-list");
    const empty = document.getElementById("questions-empty");
    list.querySelectorAll(".question-card").forEach((card) => card.remove());
    state.adminQuestions.filter((question) => question.active).forEach((question) => {
      const card = makeElement("article", "question-card");
      card.dataset.questionId = String(question.id);
      card.dataset.year = question.year;
      card.dataset.course = question.course;
      card.dataset.component = question.component;
      const metadata = makeElement("div", "question-card-top");
      metadata.append(makeElement("span", "subtle-tag", question.component));
      metadata.append(makeElement("span", "muted", `${question.year} · questão ilustrativa`));
      if (question.tags.length > 0) {
        const tags = makeElement("div", "question-tags");
        question.tags.forEach((tag) => tags.append(makeElement("span", "question-tag", tag)));
        metadata.append(tags);
      }
      const heading = makeElement("h3", "", question.prompt);
      const description = makeElement("p", "muted", "Conteúdo fictício para demonstração; não é uma questão oficial.");
      const open = makeElement("button", "text-button", "Abrir questão →");
      open.type = "button";
      open.dataset.openQuestion = String(question.id);
      card.append(metadata, heading, description, open);
      list.insertBefore(card, empty);
    });
    applyQuestionFilters();
  }

  function applyQuestionFilters() {
    const filters = {
      year: document.getElementById("filter-year").value,
      course: document.getElementById("filter-course").value,
      component: document.getElementById("filter-component").value,
    };
    let visible = 0;
    document.querySelectorAll("#question-list .question-card").forEach((card) => {
      const matches = (filters.year === "all" || card.dataset.year === filters.year)
        && (filters.course === "all" || card.dataset.course === filters.course)
        && (filters.component === "all" || card.dataset.component === filters.component)
        && (!state.showFavoritesOnly || state.favorites.has(card.dataset.questionId));
      card.hidden = !matches;
      if (matches) visible += 1;
    });
    document.getElementById("questions-empty").hidden = visible > 0;
    document.getElementById("question-count").textContent = visible === 1 ? "1 questão de exemplo" : `${visible} questões de exemplo`;
  }

  function renderQuestionDetails(id) {
    const question = state.adminQuestions.find((item) => String(item.id) === String(id) && item.active);
    if (!question) return;
    state.currentQuestionId = String(question.id);
    state.answerSent = false;
    document.getElementById("detail-prompt").textContent = question.prompt;
    document.getElementById("detail-component").textContent = question.component;
    const detailTags = document.getElementById("detail-tags");
    detailTags.replaceChildren(...question.tags.map((tag) => makeElement("span", "question-tag", tag)));
    detailTags.hidden = question.tags.length === 0;
    document.getElementById("detail-description").textContent = "Selecione uma alternativa. O gabarito só aparece após o envio.";
    document.getElementById("answer-form").reset();
    document.getElementById("answer-message").textContent = "";
    document.getElementById("answer-feedback").hidden = true;
    const options = document.getElementById("detail-options");
    const legend = makeElement("legend", "", "Escolha uma alternativa");
    options.replaceChildren(legend);
    question.options.forEach((option, index) => {
      const label = makeElement("label", "answer-option");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "answer";
      input.value = String(index);
      const text = makeElement("span");
      text.append(makeElement("strong", "", String.fromCharCode(65 + index)), document.createTextNode(` — ${option}`));
      label.append(input, text);
      options.append(label);
    });
    const favorite = state.favorites.has(state.currentQuestionId);
    const button = document.getElementById("favorite-button");
    button.setAttribute("aria-pressed", String(favorite));
    button.querySelector("span").textContent = favorite ? "Remover dos favoritos" : "Favoritar";
    button.firstChild.textContent = favorite ? "★ " : "☆ ";
  }

  document.addEventListener("click", (event) => {
    const screenButton = event.target.closest("[data-screen]");
    if (screenButton) {
      showScreen(screenButton.dataset.screen);
      return;
    }

    const questionButton = event.target.closest("[data-open-question]");
    if (questionButton) {
      renderQuestionDetails(questionButton.dataset.openQuestion);
      showScreen("question-detail");
    }
  });

  document.getElementById("profile-select").addEventListener("change", (event) => {
    applyProfile(event.target.value);
  });

  document.getElementById("question-filter").addEventListener("submit", (event) => {
    event.preventDefault();
    applyQuestionFilters();
  });

  document.getElementById("favorites-only").addEventListener("click", (event) => {
    state.showFavoritesOnly = !state.showFavoritesOnly;
    event.currentTarget.setAttribute("aria-pressed", String(state.showFavoritesOnly));
    event.currentTarget.textContent = state.showFavoritesOnly ? "★ Mostrar todas" : "☆ Mostrar favoritas";
    applyQuestionFilters();
  });

  document.getElementById("answer-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = document.querySelector('input[name="answer"]:checked');
    const message = document.getElementById("answer-message");
    if (!selected) {
      message.textContent = "Selecione uma alternativa antes de enviar.";
      return;
    }
    if (state.answerSent) {
      message.textContent = "Esta resposta já foi enviada nesta demonstração.";
      return;
    }
    const question = state.adminQuestions.find((item) => String(item.id) === state.currentQuestionId);
    if (!question) {
      message.textContent = "Esta questão não está mais disponível para consulta.";
      return;
    }
    state.answerSent = true;
    const correct = Number(selected.value) === question.correctIndex;
    document.getElementById("answer-result").textContent = correct ? "Resposta correta." : "Resposta registrada. Revise o comentário.";
    const explanations = document.getElementById("answer-explanations");
    explanations.replaceChildren();
    question.options.forEach((option, index) => {
      const item = makeElement("li");
      item.append(makeElement("strong", "", `${String.fromCharCode(65 + index)}. `));
      item.append(document.createTextNode(question.explanations[index] || `Alternativa ${String.fromCharCode(65 + index)}.`));
      explanations.append(item);
    });
    document.getElementById("answer-feedback").hidden = false;
    document.querySelectorAll('input[name="answer"]').forEach((input) => {
      input.disabled = true;
    });
    message.textContent = "Resposta registrada localmente para esta demonstração.";
  });

  document.getElementById("favorite-button").addEventListener("click", (event) => {
    const isFavorite = state.favorites.has(state.currentQuestionId);
    if (isFavorite) state.favorites.delete(state.currentQuestionId);
    else state.favorites.add(state.currentQuestionId);
    event.currentTarget.setAttribute("aria-pressed", String(!isFavorite));
    event.currentTarget.querySelector("span").textContent = isFavorite ? "Favoritar" : "Remover dos favoritos";
    event.currentTarget.firstChild.textContent = isFavorite ? "☆ " : "★ ";
    document.getElementById("favorite-count").textContent = String(state.favorites.size);
    applyQuestionFilters();
  });

  function renderSimulationQuestion() {
    const { index, answers } = state.sim;
    const question = sampleQuestions[index];
    const slot = document.getElementById("sim-question-slot");
    slot.replaceChildren();

    const questionBlock = makeElement("div", "sim-question");
    questionBlock.append(makeElement("h3", "", question.prompt));
    const options = makeElement("fieldset", "answer-options");
    options.append(makeElement("legend", "", "Escolha uma alternativa"));
    question.options.forEach((option, optionIndex) => {
      const label = makeElement("label", "answer-option");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "sim-answer";
      input.value = String(optionIndex);
      input.checked = answers[index] === optionIndex;
      input.setAttribute("aria-label", `Alternativa ${String.fromCharCode(65 + optionIndex)}`);
      input.addEventListener("change", () => {
        state.sim.answers[index] = optionIndex;
        updateSimulationProgress();
      });
      const text = makeElement("span");
      const letter = makeElement("strong", "", `${String.fromCharCode(65 + optionIndex)} — `);
      text.append(letter, document.createTextNode(option));
      label.append(input, text);
      options.append(label);
    });
    questionBlock.append(options);
    slot.append(questionBlock);

    document.getElementById("sim-counter").textContent = `Questão ${index + 1} de ${sampleQuestions.length}`;
    document.getElementById("sim-progress").value = index + 1;
    document.getElementById("sim-previous").disabled = index === 0;
    document.getElementById("sim-next").disabled = index === sampleQuestions.length - 1;
    document.getElementById("sim-message").textContent = "";
    updateSimulationProgress();
  }

  function updateSimulationProgress() {
    const count = state.sim.answers.filter((answer) => answer !== null).length;
    document.getElementById("sim-answered").textContent = `${count} respondida${count === 1 ? "" : "s"}`;
  }

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
    const remaining = (seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${remaining}`;
  }

  function finishSimulation(reason) {
    if (!state.sim.active || state.sim.finished) return;
    state.sim.active = false;
    state.sim.finished = true;
    window.clearInterval(state.sim.timerId);
    const answered = state.sim.answers.filter((answer) => answer !== null).length;
    const correct = state.sim.answers.reduce((total, answer, index) => {
      return total + (answer === sampleQuestions[index].answer ? 1 : 0);
    }, 0);
    const percentage = answered === 0 ? null : Math.round((correct / answered) * 100);
    const attempt = {
      number: state.attemptHistory.length + 1,
      answered,
      correct,
      percentage,
      date: new Date().toLocaleDateString("pt-BR"),
    };
    state.attemptHistory.push(attempt);
    document.getElementById("simulator-work").hidden = true;
    document.getElementById("simulator-result").hidden = false;
    document.getElementById("sim-score").textContent = percentage === null ? "Sem respostas para calcular o percentual" : `${percentage}% de acertos`;
    const questionCount = answered === 1 ? "1 questão respondida" : `${answered} questões respondidas`;
    document.getElementById("sim-result-detail").textContent = `${correct} acerto${correct === 1 ? "" : "s"} em ${questionCount}. ${reason}`;

    const examCount = document.getElementById("dashboard-exams");
    examCount.textContent = String(Number(examCount.textContent) + 1);
    const answeredCount = document.getElementById("dashboard-answered");
    answeredCount.textContent = String(Number(answeredCount.textContent) + answered);
    if (percentage !== null) document.getElementById("dashboard-accuracy").textContent = `${percentage}%`;
    const activity = makeElement("div", "activity-row");
    activity.append(makeElement("span", "activity-icon violet", "◷"));
    const details = makeElement("span");
    details.append(makeElement("strong", "", `Simulado demonstrativo — tentativa ${attempt.number}`));
    const historyQuestionCount = answered === 1 ? "1 questão respondida" : `${answered} questões respondidas`;
    details.append(makeElement("small", "", `${attempt.date} · ${historyQuestionCount}`));
    activity.append(details, makeElement("strong", "activity-score", percentage === null ? "—" : `${percentage}%`));
    document.getElementById("activity-history").prepend(activity);
  }

  document.getElementById("start-simulation").addEventListener("click", () => {
    const duration = Number(document.getElementById("sim-duration").value);
    state.sim = {
      active: true,
      finished: false,
      seconds: duration,
      timerId: null,
      index: 0,
      answers: Array(sampleQuestions.length).fill(null),
    };
    document.getElementById("simulator-intro").hidden = true;
    document.getElementById("simulator-result").hidden = true;
    document.getElementById("simulator-work").hidden = false;
    document.getElementById("sim-timer").textContent = formatTime(state.sim.seconds);
    renderSimulationQuestion();
    state.sim.timerId = window.setInterval(() => {
      state.sim.seconds -= 1;
      document.getElementById("sim-timer").textContent = formatTime(state.sim.seconds);
      if (state.sim.seconds <= 0) finishSimulation("O tempo demonstrativo se esgotou.");
    }, 1000);
  });

  document.getElementById("sim-previous").addEventListener("click", () => {
    if (state.sim.index > 0) {
      state.sim.index -= 1;
      renderSimulationQuestion();
    }
  });
  document.getElementById("sim-next").addEventListener("click", () => {
    if (state.sim.index < sampleQuestions.length - 1) {
      state.sim.index += 1;
      renderSimulationQuestion();
    }
  });
  document.getElementById("sim-finish").addEventListener("click", () => finishSimulation("Envio manual demonstrativo."));
  document.getElementById("restart-simulation").addEventListener("click", () => {
    document.getElementById("simulator-result").hidden = true;
    document.getElementById("simulator-intro").hidden = false;
  });

  document.getElementById("forum-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = document.getElementById("forum-text");
    const text = input.value.trim();
    if (!text) return;
    state.pending.push({ id: Date.now(), text, kind: document.getElementById("forum-kind").value });
    input.value = "";
    document.getElementById("forum-status").textContent = "Contribuição enviada e aguardando moderação. Ela ainda não está visível para outros usuários.";
    renderModeration();
  });

  function renderModeration() {
    const list = document.getElementById("moderation-list");
    list.replaceChildren();
    document.getElementById("pending-count").textContent = String(state.pending.length);
    document.getElementById("moderation-empty").hidden = state.pending.length > 0;
    state.pending.forEach((item) => {
      const card = makeElement("article", "stack-item");
      const content = makeElement("div");
      content.append(makeElement("h4", "", `${item.kind === "reply" ? "Resposta" : "Comentário"} de demonstração — autor desta sessão`));
      content.append(makeElement("p", "", item.text));
      const actions = makeElement("div", "stack-actions");
      const approve = makeElement("button", "small-button approve", "Aprovar");
      approve.type = "button";
      approve.addEventListener("click", () => decideModeration(item.id, true));
      const reject = makeElement("button", "small-button reject", "Rejeitar");
      reject.type = "button";
      reject.addEventListener("click", () => decideModeration(item.id, false));
      actions.append(approve, reject);
      card.append(content, actions);
      list.append(card);
    });
  }

  function decideModeration(id, approved) {
    const itemIndex = state.pending.findIndex((item) => item.id === id);
    if (itemIndex < 0) return;
    const [item] = state.pending.splice(itemIndex, 1);
    if (approved) {
      state.approved.push(item);
      renderForumDiscussions();
    }
    document.getElementById("forum-status").textContent = approved
      ? "Contribuição aprovada nesta demonstração."
      : "Contribuição rejeitada nesta demonstração; não foi publicada.";
    renderModeration();
  }

  function renderForumDiscussions() {
    const list = document.getElementById("forum-published");
    if (!list) return;
    list.replaceChildren();

    state.approved.forEach((item) => {
      const post = makeElement("div", "discussion");
      post.append(makeElement("span", "discussion-avatar", "E"));
      const content = makeElement("div");
      content.append(makeElement("strong", "", "Estudante desta sessão"));
      content.append(makeElement("p", "", item.text));
      content.append(makeElement("small", "", `${item.kind === "reply" ? "Resposta" : "Comentário"} aprovado localmente`));
      post.append(content);

      if (state.currentProfile === "professor") {
        const remove = makeElement("button", "small-button reject", "Apagar");
        remove.type = "button";
        remove.setAttribute("aria-label", "Apagar discussão");
        remove.addEventListener("click", () => deleteForumDiscussion(item.id));
        post.append(remove);
      }

      list.append(post);
    });

    document.getElementById("forum-published-empty").hidden = state.approved.length > 0;
  }

  function deleteForumDiscussion(id) {
    if (state.currentProfile !== "professor") return;
    const itemIndex = state.approved.findIndex((item) => item.id === id);
    if (itemIndex < 0) return;
    state.approved.splice(itemIndex, 1);
    renderForumDiscussions();
    document.getElementById("forum-published-status").textContent = "Discussão apagada nesta demonstração.";
  }

  const adminForm = document.getElementById("admin-question-form");
  function renderAdminQuestions() {
    const list = document.getElementById("admin-question-list");
    list.replaceChildren();
    state.adminQuestions.forEach((question) => {
      const card = makeElement("article", `stack-item${question.active ? "" : " inactive-item"}`);
      const content = makeElement("div");
      content.append(makeElement("h4", "", question.prompt));
      content.append(makeElement("p", "", `${question.active ? "Ativa" : "Inativa"} · ${question.options.length} alternativas · Gabarito demonstrativo: ${String.fromCharCode(65 + question.correctIndex)}${question.sample ? " · questão inicial fictícia" : ""}`));
      if (question.tags.length > 0) {
        const tags = makeElement("div", "question-tags");
        question.tags.forEach((tag) => tags.append(makeElement("span", "question-tag", tag)));
        content.append(tags);
      }
      const actions = makeElement("div", "stack-actions");
      const edit = makeElement("button", "small-button", "Editar");
      edit.type = "button";
      edit.addEventListener("click", () => editAdminQuestion(question.id));
      const toggle = makeElement("button", "small-button", question.active ? "Inativar" : "Ativar");
      toggle.type = "button";
      toggle.addEventListener("click", () => {
        if (question.active) state.favorites.delete(String(question.id));
        question.active = !question.active;
        document.getElementById("favorite-count").textContent = String(state.favorites.size);
        renderAdminQuestions();
      });
      const remove = makeElement("button", "small-button reject", "Remover");
      remove.type = "button";
      remove.addEventListener("click", () => {
        state.favorites.delete(String(question.id));
        document.getElementById("favorite-count").textContent = String(state.favorites.size);
        state.adminQuestions = state.adminQuestions.filter((item) => item.id !== question.id);
        if (state.editingQuestionId === question.id) resetAdminForm();
        renderAdminQuestions();
      });
      actions.append(edit, toggle, remove);
      card.append(content, actions);
      list.append(card);
    });
    renderQuestionList();
  }

  function editAdminQuestion(id) {
    const question = state.adminQuestions.find((item) => item.id === id);
    if (!question) return;
    state.editingQuestionId = id;
    document.getElementById("admin-question-title").value = question.prompt;
    document.getElementById("admin-question-options").value = question.options.join("\n");
    document.getElementById("admin-question-answer").value = String.fromCharCode(65 + question.correctIndex);
    document.getElementById("admin-question-comment").value = question.explanations.join("\n");
    document.getElementById("admin-question-tags").value = question.tags.join(", ");
    document.getElementById("admin-form-title").textContent = "Editar questão demonstrativa";
    document.getElementById("admin-save").textContent = "Salvar alterações locais";
    document.getElementById("admin-cancel").hidden = false;
    document.getElementById("admin-status").textContent = "Edição local; nenhuma alteração será enviada.";
    document.getElementById("admin-question-title").focus();
  }

  function resetAdminForm() {
    adminForm.reset();
    document.getElementById("admin-question-options").value = "";
    state.editingQuestionId = null;
    document.getElementById("admin-form-title").textContent = "Cadastrar questão de exemplo";
    document.getElementById("admin-save").textContent = "Adicionar à lista local";
    document.getElementById("admin-cancel").hidden = true;
    document.getElementById("admin-status").textContent = "";
  }

  adminForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const prompt = document.getElementById("admin-question-title").value.trim();
    const tags = [];
    const seenTags = new Set();
    document.getElementById("admin-question-tags").value.split(",").forEach((value) => {
      const tag = value.trim().slice(0, 40);
      const normalizedTag = tag.toLocaleLowerCase();
      if (tag && !seenTags.has(normalizedTag)) {
        tags.push(tag);
        seenTags.add(normalizedTag);
      }
    });
    const options = document.getElementById("admin-question-options").value.split(/\r?\n/).map((option) => option.trim()).filter(Boolean);
    const correctIndex = document.getElementById("admin-question-answer").value.charCodeAt(0) - 65;
    const explanations = document.getElementById("admin-question-comment").value.split(/\r?\n/).map((comment) => comment.trim());
    if (!prompt || options.length < 2 || options.length !== explanations.length || explanations.some((comment) => !comment) || correctIndex >= options.length) {
      document.getElementById("admin-status").textContent = "Informe pelo menos duas alternativas, um comentário para cada uma e um gabarito existente.";
      return;
    }
    let status;
    if (state.editingQuestionId !== null) {
      const question = state.adminQuestions.find((item) => item.id === state.editingQuestionId);
      if (question) Object.assign(question, { prompt, tags, options, explanations, correctIndex });
      status = "Questão atualizada somente na sessão local.";
    } else {
      state.adminQuestions.push({
        id: String(Date.now()),
        prompt,
        options,
        explanations,
        correctIndex,
        year: "2025",
        course: "Formação Geral",
        component: "Formação geral",
        tags,
        active: true,
        sample: false,
      });
      status = "Questão adicionada somente na sessão local.";
    }
    renderAdminQuestions();
    resetAdminForm();
    document.getElementById("admin-status").textContent = status;
  });
  document.getElementById("admin-cancel").addEventListener("click", resetAdminForm);

  document.getElementById("notification-form").addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("notification-status").textContent = "Preferência demonstrativa atualizada apenas nesta página. Nenhuma notificação foi enviada.";
  });

  const accessModes = {
    login: {
      title: "Bem-vindo de volta",
      description: "Entre para acessar sua área de estudo.",
      submit: "Entrar (demonstração)",
      password: true,
      name: false,
    },
    register: {
      title: "Crie sua conta",
      description: "Cadastro demonstrativo, sem armazenamento ou validação de e-mail.",
      submit: "Criar conta (demonstração)",
      password: true,
      name: true,
    },
    reset: {
      title: "Recuperar acesso",
      description: "A confirmação abaixo não envia um e-mail real.",
      submit: "Solicitar redefinição (demonstração)",
      password: false,
      name: false,
    },
  };

  document.querySelectorAll("[data-access-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      const mode = accessModes[button.dataset.accessMode];
      document.querySelectorAll("[data-access-mode]").forEach((tab) => tab.classList.toggle("active", tab === button));
      document.getElementById("access-title").textContent = mode.title;
      document.getElementById("access-description").textContent = mode.description;
      document.getElementById("access-submit").textContent = mode.submit;
      document.getElementById("access-name").hidden = !mode.name;
      document.getElementById("access-name-label").hidden = !mode.name;
      document.getElementById("access-name").required = mode.name;
      document.getElementById("access-password").hidden = !mode.password;
      document.getElementById("access-password-label").hidden = !mode.password;
      document.getElementById("access-password").required = mode.password;
      document.getElementById("access-password").autocomplete = button.dataset.accessMode === "register" ? "new-password" : "current-password";
      document.getElementById("access-status").textContent = "";
    });
  });

  document.getElementById("access-form").addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("access-status").textContent = "Fluxo demonstrado localmente. Nenhuma autenticação, cadastro ou mensagem foi realizada.";
  });

  applyProfile(document.getElementById("profile-select").value);
  renderModeration();
  renderAdminQuestions();
  applyQuestionFilters();
})();
