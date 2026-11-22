# Especificação de Requisitos de Software (SRS)

## Sistema de Apoio ao ENADE — ENADE+

| Controle | Valor |
| --- | --- |
| Versão | 1.0 — P2 |
| Situação | Especificação acadêmica baseada nos artefatos do P1 |
| Data | 22/11/2026 |
| Projeto | Requisitos e Modelagem de Sistemas — UNIFOR |

> Este documento organiza os requisitos do P1 em uma estrutura inspirada na IEEE 830. Ele descreve o comportamento esperado, não comprova que o produto esteja implementado. Itens sem evidência suficiente estão registrados em **Pontos a confirmar**, sem serem tratados como fatos.

## 1. Introdução

### 1.1 Propósito

Esta especificação registra o escopo, os requisitos, as regras de negócio e os casos de uso do ENADE+. Serve de referência para a revisão de consistência dos diagramas e para o protótipo navegável da P2. Os critérios de aceitação permitem avaliar os requisitos sem pressupor uma implementação de backend.

### 1.2 Escopo do sistema

O ENADE+ é proposto como uma plataforma web responsiva, com possibilidade de instalação como PWA, para apoiar a preparação de estudantes de graduação para o ENADE. O escopo documentado inclui consulta e resposta a questões, comentários explicativos, simulados cronometrados, registro e visualização de desempenho, favoritos, fórum moderado, administração de questões, relatórios agregados de curso, notificações e redefinição de senha.

O escopo não inclui aplicativo nativo para iOS ou Android, integração com sistemas acadêmicos institucionais, geração de questões por IA ou gamificação avançada. A obtenção e a eventual publicação de questões oficiais dependem de curadoria e de confirmação das condições de uso aplicáveis.

### 1.3 Definições, siglas e abreviações

| Termo | Definição |
| --- | --- |
| ENADE | Exame Nacional de Desempenho dos Estudantes. |
| ENADE+ | Nome proposto para o sistema descrito neste documento. |
| Formação geral | Componente de questões de formação geral, conforme a organização adotada para o exame. |
| Conhecimento específico | Componente associado à área ou ao curso do estudante. |
| PWA | Progressive Web App: aplicação web que pode oferecer recursos de instalação no dispositivo, sem ser um aplicativo nativo. |
| RF | Requisito funcional. |
| RNF | Requisito não funcional. |
| RI | Requisito de interface. |
| RN | Regra de negócio. |
| SRS | Software Requirements Specification (Especificação de Requisitos de Software). |
| Stakeholder | Pessoa ou organização que influencia ou é afetada pelo sistema. |
| TBD | Informação a confirmar antes da implementação ou validação final. |

### 1.4 Referências

1. Repositório do projeto, README do P1: `README.md`, Sistema de Apoio ao ENADE, versão consultada em 22/11/2026.
2. Descrição da Atividade 2 — Trabalho P2 fornecida pelo solicitante nesta conversa.
3. IEEE Std 830-1998, *IEEE Recommended Practice for Software Requirements Specifications* — referência de organização de seções; este documento não declara certificação nem conformidade formal integral.
4. Instituto Nacional de Estudos e Pesquisas Educacionais Anísio Teixeira (Inep), materiais oficiais do ENADE — fonte indicada no P1; forma de consulta e condições de uso devem ser confirmadas antes da integração ou publicação de conteúdo.

### 1.5 Visão geral do documento

A seção 2 apresenta contexto, usuários, restrições e dependências. A seção 3 especifica RFs, RNFs, regras de negócio e requisitos de interface. A seção 4 detalha os casos de uso. A seção 5 registra decisões pendentes que afetam a validação do produto.

## 2. Descrição geral

### 2.1 Perspectiva do produto

O ENADE+ é um produto web proposto. O repositório analisado contém documentação do P1, mas não contém código de aplicação, frontend, backend, banco de dados ou integrações. Portanto, as tecnologias citadas no README do P1 são sugestões arquiteturais, não decisões adotadas.

O sistema depende de uma base de questões revisada e organizada. O P1 identifica o Inep como fonte, mas não comprova a existência de uma API pública apropriada nem define um processo de ingestão. A curadoria e a autorização de uso são dependências externas.

### 2.2 Funções do produto

1. Permitir cadastro e autenticação de estudantes.
2. Localizar questões por ano, curso/área e componente.
3. Registrar respostas e apresentar comentários após o envio.
4. Conduzir simulados cronometrados e registrar tentativas.
5. Apresentar indicadores de desempenho individual e agregado, conforme o perfil autorizado.
6. Permitir favoritos e discussões moderadas por questão.
7. Permitir a administração do banco de questões.
8. Enviar lembretes e avisos por e-mail ou push.
9. Permitir a redefinição de senha por e-mail.

### 2.3 Características dos usuários

| Perfil | Necessidade e experiência esperada | Acesso documentado |
| --- | --- | --- |
| Estudante | Preparar-se para o exame em celular ou computador; precisa de navegação simples, filtros claros e feedback compreensível. | Cadastro, questões, simulados, desempenho individual, favoritos, fórum e preferências/notificações conforme os RFs. |
| Administrador | Manter questões e conteúdo da plataforma. | Gestão de questões; moderação conforme UC11 do P1 e RF13 derivado da regra RN06. |
| Coordenador de curso | Acompanhar indicadores do curso para apoiar ações pedagógicas. | Relatório agregado, sem identificação individual de estudantes. |
| Professor | Stakeholder citado no P1. | Permissões e telas não estão especificadas; não se presume acesso a dados individuais ou relatórios. |
| Inep / MEC | Fonte externa indicada para materiais do exame. | Não é usuário autenticado nem integração técnica confirmada. |

### 2.4 Restrições

- O produto deve ser web responsivo; a experiência deve funcionar a partir de 360 px de largura.
- O P1 exclui aplicativo nativo e integração com sistemas acadêmicos.
- Senhas devem ser armazenadas com hash bcrypt e a comunicação deve usar HTTPS com TLS 1.2 ou superior.
- A estimativa de disponibilidade, desempenho, concorrência e cobertura de testes ainda não foi validada em uma implementação.
- Os relatórios de coordenação devem apresentar dados agregados, sem identificar individualmente estudantes.
- Conteúdo do fórum só pode ser exibido a outros usuários após moderação.
- O protótipo é demonstrativo: não realiza autenticação real, envio de e-mail, persistência de dados nem integração com serviço externo.

### 2.5 Premissas e dependências

- A instituição/equipe definirá quais cursos, áreas, anos e componentes serão suportados.
- Uma pessoa responsável revisará enunciados, alternativas, gabaritos e comentários antes de publicação.
- A publicação de questões oficiais depende de verificação de fonte, direitos e condições de uso.
- O envio de mensagens depende de um provedor de e-mail ou de uma solução de push, ainda não escolhidos.
- Perfis administrativos, de coordenação e eventual moderação precisam ser provisionados por processo a definir.
- Os dados apresentados no protótipo são fictícios e não representam resultados de pesquisa ou desempenho real.

## 3. Requisitos específicos

### 3.1 Convenções e prioridades

Os identificadores do P1 foram mantidos quando possível. `RF13` formaliza a capacidade mínima de moderação já representada no diagrama de casos de uso do P1 e necessária para cumprir `RN06`. `RI` identifica restrições de interface derivadas dos RNFs e dos fluxos existentes. As prioridades do backlog do P1 são: Must, Should e Could; não substituem os critérios de aceitação.

### 3.2 Requisitos funcionais

| ID / nome | Descrição | Justificativa | Critérios de aceitação |
| --- | --- | --- | --- |
| **RF01 — Cadastro e autenticação** | O sistema deve permitir que estudantes se cadastrem e se autentiquem com e-mail e senha. Perfis administrativos e de coordenação só podem acessar funções autorizadas; seu provisionamento permanece a confirmar. | Controlar o acesso às funcionalidades associadas à conta e ao perfil. | Dado um e-mail ainda não cadastrado, o estudante pode enviar o cadastro; dado um cadastro válido, pode iniciar sessão; dados inválidos não autenticam. Nenhuma permissão não definida é concedida por padrão. |
| **RF02 — Filtro de questões** | O sistema deve permitir filtrar questões por ano de prova, curso/área e componente (formação geral ou conhecimento específico). | Facilitar o estudo direcionado ao exame do estudante. | O usuário consegue combinar os filtros disponíveis; a lista apresentada corresponde aos critérios escolhidos; ao limpar os filtros, a lista retorna à seleção padrão disponível. |
| **RF03 — Gabarito comentado** | Após o estudante enviar uma resposta, o sistema deve apresentar o gabarito e o comentário de cada alternativa. | Explicar acertos e erros e apoiar o aprendizado. | Antes do envio, o gabarito e os comentários não são apresentados; após o envio, a resposta correta e os comentários disponíveis ficam visíveis. |
| **RF04 — Simulado cronometrado** | O sistema deve oferecer simulados cronometrados, com tempo configurável, que reproduzam condições semelhantes às do exame. | Permitir prática com limite de tempo. | Ao iniciar, a tentativa e o cronômetro são apresentados; o usuário pode enviar manualmente; ao chegar a zero, a tentativa é encerrada automaticamente e o resultado é calculado. O significado de “condições semelhantes” e quem configura o tempo devem ser confirmados. |
| **RF05 — Registro e cálculo de desempenho** | O sistema deve registrar as respostas e calcular o desempenho por área de conhecimento. | Criar histórico útil para o acompanhamento individual. | Após concluir uma atividade, as respostas e o resultado da tentativa são registrados; o cálculo de acertos usa somente questões respondidas, conforme RN07; os resultados podem ser agrupados por área quando a questão tiver essa classificação. |
| **RF06 — Dashboard individual** | O sistema deve exibir histórico de simulados, percentual de acertos por área e evolução ao longo do tempo. | Ajudar o estudante a reconhecer progresso e áreas que exigem atenção. | Com tentativas registradas, o dashboard apresenta o histórico, os percentuais por área e a evolução temporal; sem tentativas, informa que ainda não há dados. |
| **RF07 — Fórum por questão** | O sistema deve permitir comentários e respostas de usuários em uma discussão associada a uma questão. | Apoiar o esclarecimento colaborativo de dúvidas. | Um usuário autenticado consegue redigir comentário ou resposta associado à questão; o conteúdo enviado permanece pendente e não fica visível a outros usuários até a moderação exigida por RN06. |
| **RF08 — Gestão de questões** | O administrador deve poder cadastrar, editar e remover questões, incluindo enunciado, alternativas, gabarito e comentário. | Manter o banco de questões atualizado e revisável. | Um administrador autorizado consegue salvar uma questão com esses campos; consegue editar e remover/desativar uma questão; questões inativas não aparecem para estudo ou em novos simulados (RN04). A política de remoção física ou inativação deve ser definida na implementação. |
| **RF09 — Questões favoritas** | O sistema deve permitir que o estudante marque questões como favoritas para revisão posterior. | Facilitar o retorno a conteúdos selecionados. | O estudante consegue marcar e desmarcar uma questão; consegue consultar a lista de favoritas; a ação não altera respostas ou gabaritos. |
| **RF10 — Relatório agregado do curso** | O sistema deve permitir que a coordenação visualize relatórios de desempenho agregados dos estudantes do seu curso. | Apoiar a análise pedagógica sem expor o desempenho individual. | Um coordenador autorizado consulta somente dados agregados do curso autorizado; o relatório não apresenta nome, e-mail ou identificador individual, conforme RN05. |
| **RF11 — Notificações** | O sistema deve enviar notificações por e-mail ou push com lembretes de estudo e avisos de novas questões disponíveis. | Apoiar a continuidade dos estudos e informar atualizações. | Para um evento configurado, o sistema envia uma notificação pelo canal habilitado; o protótipo apenas simula a ação, sem envio real. Preferências, consentimento e frequência ainda devem ser definidos. |
| **RF12 — Redefinição de senha** | O sistema deve permitir que o estudante solicite a redefinição de senha por e-mail. | Recuperar acesso sem intervenção manual da equipe. | Uma solicitação para uma conta elegível gera orientação de redefinição pelo canal de e-mail; o sistema não revela se um endereço está cadastrado. A política do link e de expiração deve ser definida antes da implementação. |
| **RF13 — Moderação de conteúdo** | Um administrador ou moderador autorizado deve revisar conteúdo enviado ao fórum antes de torná-lo visível a outros usuários. | Cumprir a regra RN06 e tornar o fluxo de fórum executável. Esta capacidade já aparecia como “Moderar Fórum” no diagrama do P1. | Conteúdo novo fica pendente e invisível a outros usuários; o moderador autorizado consegue aprovar para publicação ou rejeitar; a decisão altera a visibilidade do conteúdo. O perfil exato de moderador deve ser confirmado. |

### 3.3 Requisitos não funcionais

| ID / nome | Descrição | Justificativa | Critérios de aceitação |
| --- | --- | --- | --- |
| **RNF01 — Desempenho** | O carregamento de uma questão não deve exceder 2 segundos em conexão 4G. | Manter a navegação utilizável em rede móvel. | Em uma versão implementada, medir o intervalo entre solicitar e apresentar a questão em ambiente de teste 4G controlado; o resultado deve ser de até 2 s. O protocolo de medição ainda deve ser definido. |
| **RNF02 — Disponibilidade** | O sistema deve ter disponibilidade de 99,5% do tempo. | Reduzir interrupções durante o período de estudo. | Em produção, a medição de disponibilidade no período acordado deve ser igual ou superior a 99,5%; ficam fora do escopo de prova do protótipo. |
| **RNF03 — Responsividade** | A interface deve ser funcional em telas a partir de 360 px e em desktops. | Atender ao uso em celular e computador citado na elicitação. | Nas larguras de 360 px e desktop, conteúdo e controles permanecem acessíveis, sem rolagem horizontal da página para tarefas principais. |
| **RNF04 — Proteção de credenciais e transporte** | Senhas devem ser armazenadas com bcrypt; comunicação deve usar HTTPS com TLS 1.2 ou superior. | Proteger credenciais em trânsito e em repouso. | Em uma implementação, inspeção da configuração comprova HTTPS/TLS 1.2+; armazenamento de senha utiliza bcrypt e nunca persiste senha em texto puro. No protótipo não há credenciais ou backend. |
| **RNF05 — Capacidade** | O sistema deve suportar ao menos 500 usuários simultâneos sem degradação perceptível. | Preparar o serviço para uso concorrente. | Em uma versão implementada, teste de carga com 500 sessões simultâneas deve concluir sem falhas funcionais; “degradação perceptível” requer limites de latência a definir. |
| **RNF06 — Usabilidade** | Um novo usuário deve conseguir iniciar o primeiro simulado em no máximo três cliques a partir do login. | Reduzir o esforço para começar a estudar. | Em teste de usabilidade, contar cliques desde o login concluído até o início do simulado; o fluxo principal deve exigir no máximo três. Campos de formulário não são contados como cliques. |
| **RNF07 — Manutenibilidade e testes** | O código deve seguir padrões de documentação e alcançar cobertura mínima de 70% nos testes unitários. | Favorecer manutenção e reduzir regressões. | Em uma versão implementada, documentação dos módulos e relatório da ferramenta de cobertura demonstram pelo menos 70% de cobertura unitária. Não é critério aplicável ao protótipo estático. |
| **RNF08 — Acessibilidade** | A interface deve seguir WCAG 2.1 nível AA. | Tornar as tarefas acessíveis a pessoas com diferentes necessidades. | Auditoria das telas implementadas verifica critérios WCAG 2.1 AA pertinentes, incluindo navegação por teclado, identificação de controles e contraste. A aprovação requer avaliação manual além de ferramentas automáticas. |

### 3.4 Regras de negócio

| ID / nome | Descrição | Justificativa | Critérios de aceitação |
| --- | --- | --- | --- |
| **RN01 — Momento do gabarito** | O gabarito comentado só pode ser apresentado depois que o estudante enviar a resposta. | Evitar revelar a resposta antes da tentativa. | Ao abrir uma questão não respondida, não se vê gabarito nem comentário; após enviar, eles são apresentados. |
| **RN02 — Encerramento do simulado** | Um simulado iniciado não pode ser pausado; só termina por tempo esgotado ou envio manual, e seu resultado é computado ao encerrar. | Preservar a condição de simulação definida no P1. | Não existe ação de pausa no fluxo; envio manual ou cronômetro zerado encerra a tentativa e aciona cálculo de resultado. |
| **RN03 — Tentativas independentes** | O estudante pode realizar o mesmo simulado mais de uma vez; cada execução é registrada separadamente. | Permitir repetição sem sobrescrever o histórico. | Duas execuções do mesmo simulado geram duas tentativas distintas no histórico. |
| **RN04 — Questões inativas** | Questões inativadas pelo administrador não aparecem nos filtros de estudo nem em novos simulados. | Evitar uso de conteúdo retirado do banco ativo. | Depois da inativação, a questão não aparece em nova busca nem na seleção de novos simulados; tentativas antigas permanecem no histórico. |
| **RN05 — Privacidade dos relatórios** | Relatórios da coordenação exibem somente dados agregados, sem identificar individualmente estudantes. | Reduzir exposição de dados pessoais, conforme o compromisso do P1 com a LGPD. | Nenhum identificador individual aparece no relatório; filtros não permitem visualizar uma resposta por estudante. Regras de tamanho mínimo do grupo ainda precisam ser definidas. |
| **RN06 — Moderação do fórum** | Todo conteúdo publicado no fórum deve passar por moderação antes de ficar visível a outros usuários. | Manter o fórum moderado, conforme definido no P1. | Conteúdo pendente é visível apenas ao autor e ao perfil autorizado para moderação; só conteúdo aprovado aparece para outros usuários. |
| **RN07 — Percentual de acertos** | O percentual considera somente questões efetivamente respondidas; questões em branco não contam no denominador. | Padronizar o cálculo de desempenho expresso no P1. | Percentual = respostas corretas ÷ respostas efetivamente respondidas × 100. Com zero questões respondidas, o sistema indica “sem dados”, sem divisão por zero. |
| **RN08 — Unicidade da conta** | Um estudante só pode ter uma conta ativa por e-mail institucional. | Evitar duplicidade de identidade estudantil. | Um segundo cadastro com o mesmo e-mail institucional ativo é recusado ou encaminhado ao fluxo de acesso existente; regras de validação do domínio institucional devem ser definidas. |

### 3.5 Requisitos de interface

| ID / nome | Descrição | Justificativa | Critérios de aceitação |
| --- | --- | --- | --- |
| **RI01 — Navegação responsiva** | A interface deve organizar as áreas de questões, simulados, desempenho, fórum e acesso de acordo com o perfil, em celular e desktop. | Traduzir as funções e a responsividade requeridas em uma navegação compreensível. | Os caminhos principais estão identificados; em 360 px a navegação continua operável por controles visíveis, sem depender de hover. |
| **RI02 — Resposta e comentário** | A tela de questão deve separar enunciado, alternativas, ação de envio e feedback posterior. | Tornar observável a regra RN01. | Antes do envio só aparecem enunciado e alternativas; após envio há estado de feedback com gabarito e comentários. |
| **RI03 — Estado do simulado** | A tela do simulado deve apresentar cronômetro, progresso, respostas e ação de encerramento. | Permitir acompanhamento da tentativa cronometrada. | Durante a tentativa, cronômetro e progresso são perceptíveis; ao enviar ou esgotar o tempo, o estado muda para resultado. |
| **RI04 — Indicadores compreensíveis** | Dashboards devem identificar período, área e significado dos indicadores apresentados. | Evitar interpretações ambíguas do desempenho. | Cada indicador ou visualização tem rótulo textual; ausência de dados é comunicada claramente. |
| **RI05 — Estado de moderação** | A interface do fórum deve indicar ao autor quando um conteúdo aguarda moderação e não deve apresentá-lo como publicado antes da aprovação. | Alinhar interface a RF13/RN06. | O autor recebe confirmação de envio pendente; outros perfis não visualizam o conteúdo até aprovação. |
| **RI06 — Controles acessíveis** | Campos, botões e mensagens devem ser identificados textualmente e utilizáveis por teclado. | Apoiar RNF08 e as tarefas por formulário. | Controles têm rótulos associados, ordem de foco coerente e estados/mensagens não dependem somente de cor. |

### 3.6 Interfaces de software e segurança

Não há contrato de API, banco de dados ou serviço externo implantado no repositório. A arquitetura sugerida no P1 não é normativa. A integração com e-mail, notificações push e conteúdo do Inep precisa ser especificada quando houver escolha de tecnologia e validação de disponibilidade e condições de uso.

Os requisitos de segurança explicitamente definidos no P1 são `RNF04`, `RF01`, `RF12`, `RN05` e `RN08`. A autenticação e autorização por perfil são necessárias às funções descritas, mas política de sessão, recuperação de conta, retenção de dados, consentimento para notificações e acesso de professores não estão definidos. Não se presume que o protótipo implemente qualquer controle real de segurança.

## 4. Casos de uso

### UC01 — Cadastrar-se e autenticar-se

- **Atores principais:** Estudante; usuários com perfil administrativo ou de coordenação já provisionado.
- **Objetivo:** permitir acesso às funções habilitadas para cada perfil.
- **Pré-condições:** sistema disponível; para cadastro, estudante ainda não possui conta ativa com o mesmo e-mail institucional.
- **Fluxo principal:** 1. Usuário abre a tela de acesso. 2. Informa os dados solicitados. 3. O sistema valida o cadastro ou as credenciais. 4. Para autenticação válida, o sistema apresenta a área autorizada ao perfil.
- **Fluxos alternativos:** cadastro com e-mail já ativo é recusado; credenciais inválidas geram mensagem sem revelar informações sensíveis; usuário seleciona redefinição de senha e segue UC09.
- **Pós-condições:** estudante fica autenticado ou recebe resultado explícito da solicitação; tentativa inválida não cria sessão.
- **Requisitos:** RF01, RN08, RI01, RI06.

### UC02 — Localizar e responder questão

- **Ator principal:** Estudante.
- **Objetivo:** selecionar uma questão, enviar uma resposta e consultar sua explicação.
- **Pré-condições:** estudante autenticado; existe questão ativa disponível.
- **Fluxo principal:** 1. Estudante informa filtros de ano, curso/área e componente. 2. Sistema apresenta resultados compatíveis. 3. Estudante abre uma questão e seleciona uma alternativa. 4. Envia a resposta. 5. Sistema registra a resposta e exibe gabarito comentado.
- **Fluxos alternativos:** nenhum resultado corresponde aos filtros; estudante limpa ou altera filtros. Se a questão ficar inativa antes de ser aberta em nova seleção, ela não é listada. Estudante pode marcar/desmarcar favorito durante a consulta.
- **Pós-condições:** resposta registrada; comentário visível somente após envio; estado de favorito atualizado se solicitado.
- **Requisitos:** RF02, RF03, RF05, RF09, RN01, RN04, RN07, RI02.

### UC03 — Realizar simulado cronometrado

- **Ator principal:** Estudante.
- **Objetivo:** responder a uma tentativa cronometrada e obter o resultado.
- **Pré-condições:** estudante autenticado; há simulado disponível com questões ativas e tempo definido.
- **Fluxo principal:** 1. Estudante escolhe iniciar. 2. Sistema cria uma nova tentativa, apresenta cronômetro e progresso. 3. Estudante responde questões. 4. Estudante envia a tentativa ou o tempo se esgota. 5. Sistema encerra, registra respostas e calcula resultado. 6. Sistema apresenta o resultado.
- **Fluxos alternativos:** estudante envia antes do fim; tentativa é encerrada imediatamente. O tempo chega a zero; sistema encerra sem exigir ação. Questões em branco não entram no denominador do percentual.
- **Pós-condições:** tentativa individual registrada no histórico; simulado encerrado sem opção de pausa.
- **Requisitos:** RF04, RF05, RF06, RN02, RN03, RN07, RI03.

### UC04 — Consultar desempenho individual

- **Ator principal:** Estudante.
- **Objetivo:** consultar tentativas, desempenho por área e evolução.
- **Pré-condições:** estudante autenticado.
- **Fluxo principal:** 1. Estudante abre o dashboard. 2. Sistema apresenta histórico e indicadores disponíveis. 3. Estudante consulta a evolução por período/área quando houver dados.
- **Fluxos alternativos:** sem tentativas, o sistema informa que ainda não há dados.
- **Pós-condições:** nenhuma alteração em respostas ou tentativas.
- **Requisitos:** RF05, RF06, RI04.

### UC05 — Gerenciar questões

- **Ator principal:** Administrador.
- **Objetivo:** manter questões do banco.
- **Pré-condições:** usuário autenticado e autorizado como administrador.
- **Fluxo principal:** 1. Administrador abre a gestão de questões. 2. Escolhe cadastrar ou editar. 3. Informa enunciado, alternativas, gabarito e comentário. 4. Sistema valida os campos e salva a questão.
- **Fluxos alternativos:** dados incompletos não são salvos e são indicados; administrador remove ou inativa uma questão; questão inativa deixa de ser selecionada para novas consultas e simulados.
- **Pós-condições:** questão criada/atualizada ou removida da seleção ativa.
- **Requisitos:** RF08, RN04.

### UC06 — Participar do fórum da questão

- **Ator principal:** Estudante autenticado.
- **Objetivo:** enviar comentário ou resposta associado a uma questão.
- **Pré-condições:** estudante autenticado; questão identificada.
- **Fluxo principal:** 1. Estudante abre a discussão. 2. Escreve comentário ou resposta. 3. Envia conteúdo. 4. Sistema registra o conteúdo como pendente e confirma o estado ao autor.
- **Fluxos alternativos:** mensagem vazia não é enviada; conteúdo ainda pendente não é apresentado a outros usuários.
- **Pós-condições:** conteúdo aguarda decisão de moderação.
- **Requisitos:** RF07, RF13, RN06, RI05.

### UC07 — Moderar conteúdo do fórum

- **Ator principal:** Administrador ou moderador autorizado (perfil de moderação a confirmar).
- **Objetivo:** decidir se conteúdo pendente pode ficar visível no fórum.
- **Pré-condições:** usuário autenticado e autorizado; existe conteúdo pendente.
- **Fluxo principal:** 1. Moderador consulta itens pendentes. 2. Analisa o conteúdo e o contexto. 3. Aprova ou rejeita o item. 4. Sistema atualiza a visibilidade e o estado.
- **Fluxos alternativos:** se não houver itens, a fila é apresentada vazia; usuário sem permissão não acessa a ação de moderação.
- **Pós-condições:** conteúdo aprovado fica disponível aos demais usuários; conteúdo rejeitado permanece indisponível.
- **Requisitos:** RF13, RN06, RI05.

### UC08 — Consultar relatório agregado do curso

- **Ator principal:** Coordenador de curso.
- **Objetivo:** visualizar o desempenho agregado dos estudantes do curso autorizado.
- **Pré-condições:** coordenador autenticado; dados agregáveis disponíveis; vínculo de curso autorizado.
- **Fluxo principal:** 1. Coordenador abre relatórios. 2. Sistema valida perfil e curso. 3. Sistema apresenta indicadores agregados e rótulos de interpretação.
- **Fluxos alternativos:** sem dados, sistema informa indisponibilidade de resultados; sem autorização para o curso, a consulta é negada.
- **Pós-condições:** relatório consultado sem exposição de identidade individual.
- **Requisitos:** RF10, RN05, RI04.

### UC09 — Redefinir senha

- **Ator principal:** Estudante.
- **Objetivo:** solicitar orientação para recuperar acesso à conta.
- **Pré-condições:** usuário pode acessar o e-mail informado; serviço de e-mail disponível na implementação.
- **Fluxo principal:** 1. Usuário solicita redefinição. 2. Informa o e-mail. 3. Sistema apresenta confirmação neutra e encaminha a solicitação pelo mecanismo configurado.
- **Fluxos alternativos:** endereço inválido ou serviço indisponível; sistema informa que não foi possível concluir sem confirmar a existência da conta.
- **Pós-condições:** solicitação processada ou falha comunicada; a política de token e expiração permanece a definir.
- **Requisitos:** RF12, RF01, RNF04.

### UC10 — Receber notificações

- **Atores principais:** Estudante e serviço de notificação/e-mail.
- **Objetivo:** receber lembrete de estudo ou aviso de novas questões.
- **Pré-condições:** evento de notificação configurado; canal disponível e habilitado segundo a política a definir.
- **Fluxo principal:** 1. Ocorre evento de lembrete ou publicação de novas questões. 2. Sistema identifica destinatários elegíveis. 3. Sistema envia pelo canal habilitado.
- **Fluxos alternativos:** canal indisponível; envio falha e não é apresentado como concluído. A estratégia de retentativa é TBD.
- **Pós-condições:** notificação enviada ou falha registrada.
- **Requisitos:** RF11.

## 5. Pontos a confirmar

1. **Elicitação:** o README relata cinco entrevistas e 30 respostas ao formulário, mas não inclui instrumento, resultados brutos ou base dos percentuais; há divergência entre 80% e 100% quanto à importância de comentários. Os números não devem ser usados como evidência consolidada até validação pela equipe.
2. **Perfis e permissões:** confirmar se professores terão acesso ao produto e, em caso afirmativo, quais dados e telas poderão consultar. Confirmar também quem modera o fórum e como perfis administrativos/coordenadores são provisionados.
3. **Simulados:** definir quem configura duração e o que significa reproduzir condições semelhantes às do exame.
4. **Relatórios e privacidade:** definir limites mínimos para agregação que reduzam risco de identificação em grupos pequenos e validar a política institucional aplicável.
5. **Notificações:** definir consentimento/preferências, frequência, canal inicial e evento exato de “nova questão disponível”.
6. **Questões:** confirmar fonte, autorização de uso, processo de revisão e política de exclusão/inativação.
7. **Validação não funcional:** definir ambiente/protocolo de medição para RNF01, período de disponibilidade de RNF02 e limites objetivos de latência para RNF05.
8. **Atividade acadêmica:** o SRS foi elaborado a partir do README do P1 e da descrição da P2 fornecida nesta conversa; nenhum PDF ou enunciado externo adicional foi encontrado no repositório.
