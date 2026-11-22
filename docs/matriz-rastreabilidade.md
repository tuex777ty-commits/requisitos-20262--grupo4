# Matriz de rastreabilidade — ENADE+

Esta matriz relaciona os identificadores do [SRS](./SRS/SRS.md) aos casos de uso, diagramas conceituais e telas do [protótipo navegável](./prototipos/README.md). As telas são demonstrações de interação; sua existência não significa que a funcionalidade tenha backend.

## Identificadores dos diagramas

| Código | Arquivo | Escopo |
| --- | --- | --- |
| DUC | [casos-de-uso.puml](./UML/casos-de-uso.puml) | Atores e funções visíveis ao usuário. |
| DCO | [componentes.puml](./UML/componentes.puml) | Componentes lógicos propostos, sem afirmar implementação. |
| DIM | [implantacao.puml](./UML/implantacao.puml) | Implantação conceitual; tecnologias e ambientes permanecem TBD. |

## Requisitos funcionais

| Requisito | Caso de uso | Diagrama | Tela/funcionalidade do protótipo |
| --- | --- | --- | --- |
| RF01 | UC01 | DUC, DCO | T01 — Acesso |
| RF02 | UC02 | DUC, DCO | T02 — Questões |
| RF03 | UC02 | DUC, DCO | T03 — Responder e ver comentário |
| RF04 | UC03 | DUC, DCO | T04 — Simulado |
| RF05 | UC02, UC03, UC04 | DUC, DCO | T03, T04, T05 — Respostas, resultado e desempenho |
| RF06 | UC04 | DUC, DCO | T05 — Desempenho |
| RF07 | UC06 | DUC, DCO | T06 — Fórum |
| RF08 | UC05 | DUC, DCO | T08 — Gestão de questões |
| RF09 | UC02 | DUC, DCO | T03 — Favoritar questão |
| RF10 | UC08 | DUC, DCO | T09 — Relatório agregado |
| RF11 | UC10 | DUC, DCO, DIM | T10 — Notificações (simulação local) |
| RF12 | UC09 | DUC, DCO, DIM | T01 — Redefinição de senha (simulação local) |
| RF13 | UC07 | DUC, DCO | T07 — Moderação |

## Requisitos não funcionais

| Requisito | Caso de uso relacionado | Diagrama | Tela/funcionalidade do protótipo |
| --- | --- | --- | --- |
| RNF01 | UC02 | DCO, DIM | T02/T03 — Questões; validação real requer backend |
| RNF02 | Transversal ao sistema | DCO, DIM | Não demonstrável em protótipo estático |
| RNF03 | UC01–UC10 | DCO, DIM | Todas as telas T01–T10 |
| RNF04 | UC01, UC09 | DCO, DIM | T01 — Representação visual; sem autenticação real |
| RNF05 | UC03, UC04, UC08 | DCO, DIM | T04/T05/T09 — Não demonstrável sem ambiente de carga |
| RNF06 | UC03 | DUC | T04 — Início do simulado |
| RNF07 | Transversal ao sistema | DCO | Não aplicável ao protótipo estático |
| RNF08 | UC01–UC10 | DUC, DCO | Todas as telas T01–T10 |

## Regras de negócio

| Requisito | Caso de uso | Diagrama | Tela/funcionalidade do protótipo |
| --- | --- | --- | --- |
| RN01 | UC02 | DUC | T03 — Feedback oculto antes do envio |
| RN02 | UC03 | DUC | T04 — Cronômetro e encerramento |
| RN03 | UC03 | DUC, DCO | T04/T05 — Tentativas independentes demonstrativas |
| RN04 | UC02, UC05 | DUC, DCO | T02/T08 — Questões inativas não entram em novas listas |
| RN05 | UC08 | DUC, DCO | T09 — Apenas indicadores agregados fictícios |
| RN06 | UC06, UC07 | DUC, DCO | T06/T07 — Fila pendente e aprovação/rejeição local |
| RN07 | UC02, UC03, UC04 | DUC, DCO | T04/T05 — Percentual com base nas respostas dadas |
| RN08 | UC01 | DUC, DCO | T01 — Cadastro demonstrativo; validação real não implementada |

## Requisitos de interface

| Requisito | Caso de uso | Diagrama | Tela/funcionalidade do protótipo |
| --- | --- | --- | --- |
| RI01 | UC01–UC10 | DUC, DIM | T01–T10 — Navegação responsiva |
| RI02 | UC02 | DUC | T03 — Enunciado, alternativas e feedback |
| RI03 | UC03 | DUC | T04 — Cronômetro, progresso e encerramento |
| RI04 | UC04, UC08 | DUC | T05/T09 — Rótulos e estado sem dados |
| RI05 | UC06, UC07 | DUC | T06/T07 — Estado de moderação |
| RI06 | UC01–UC10 | DUC | T01–T10 — Rótulos, foco e controles operáveis |

## Cobertura e limites

- Todos os requisitos registrados no SRS têm ao menos uma relação com caso de uso, diagrama e tela ou uma indicação explícita de que a validação não cabe ao protótipo.
- DUC cobre interações funcionais; RNFs de desempenho, disponibilidade, capacidade e segurança necessitam de implementação e ambiente de teste.
- DCO e DIM são representações conceituais e não confirmam arquitetura, infraestrutura, tecnologia ou integrações.
- Os dados do protótipo são fictícios. Eles não comprovam a pesquisa de elicitação citada no P1.
