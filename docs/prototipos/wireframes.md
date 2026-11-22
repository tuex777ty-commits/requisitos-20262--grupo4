# Wireframes de baixa fidelidade — ENADE+

Os esboços abaixo representam a hierarquia e a disposição funcional das telas. A navegação e a identidade visual final proposta estão demonstradas em `index.html`; estes wireframes não são telas de produção.

## Estrutura compartilhada

```text
+-------------------+----------------------------------------------------------+
| ENADE+            | Título da tela             Perfil demonstrativo   Acesso |
| Navegação         +----------------------------------------------------------+
| Visão geral       | Aviso: protótipo / dados fictícios                         |
| Questões          |                                                          |
| Simulado          | Conteúdo da tela                                           |
| Fórum             |                                                          |
| Notificações      |                                                          |
| Moderação         |                                                          |
| Gestão de questões|                                                          |
| Relatório do curso|                                                          |
+-------------------+----------------------------------------------------------+
```

Em telas estreitas, a navegação lateral passa para uma faixa horizontal rolável; o conteúdo principal é disposto em coluna.

## T01 — Acesso, cadastro e redefinição

```text
+----------------------------------------------------+
| ENADE+                                             |
| [Entrar] [Criar conta] [Redefinir senha]           |
|                                                    |
| E-mail        [________________________________]   |
| Senha         [________________________________]   |
|                                                    |
| [Entrar / criar / solicitar redefinição]            |
| Mensagem de estado do fluxo                        |
| Aviso: demonstração local, sem envio de dados      |
+----------------------------------------------------+
```

## T02 — Filtro e lista de questões

```text
+----------------------------------------------------+
| Banco de questões                                  |
| Ano [v]  Curso/área [v]  Componente [v] [Aplicar] |
| [Mostrar favoritas]                N resultados    |
|----------------------------------------------------|
| Área / ano                                         |
| Enunciado resumido                                 |
| [Abrir questão]                                    |
+----------------------------------------------------+
```

## T03 — Responder questão e consultar comentário

```text
+----------------------------------------------------+
| Voltar às questões        Componente / ano         |
| Enunciado                                          |
| ( ) A — alternativa                                |
| ( ) B — alternativa                                |
| ( ) C — alternativa                                |
| ( ) D — alternativa                                |
| [Enviar resposta] [Favoritar]                      |
|----------------------------------------------------|
| Após o envio: resultado + explicação de cada opção |
+----------------------------------------------------+
```

## T04 — Simulado

```text
+----------------------------------------------------+
| Simulado                 Tempo restante  15:00     |
| Questão 1 de N           Progresso [======----]    |
| Enunciado                                          |
| ( ) Alternativa A     ( ) Alternativa B             |
| ( ) Alternativa C     ( ) Alternativa D             |
| [Anterior]                         [Próxima]        |
| [Encerrar simulado]                                |
+----------------------------------------------------+
| Encerramento: resultado calculado + resumo         |
+----------------------------------------------------+
```

## T05 — Desempenho individual

```text
+----------------------------------------------------+
| Resumo: precisão | questões | simulados            |
| Acertos por área: barras com rótulos               |
| Evolução temporal: tentativas ordenadas             |
| Histórico: tentativa | data | questões | resultado |
+----------------------------------------------------+
```

## T06 — Fórum por questão

```text
+----------------------------------------------------+
| Questão de referência                              |
| Discussões aprovadas                               |
| Comentário / resposta [v]                          |
| [Texto da contribuição_________________________]   |
| [Enviar para moderação]                            |
| Estado ao autor: aguardando revisão                |
+----------------------------------------------------+
```

## T07 — Moderação

```text
+----------------------------------------------------+
| Fila de conteúdo pendente                          |
| Questão + tipo de contribuição + texto             |
| [Aprovar] [Rejeitar]                               |
| Estado da fila                                     |
+----------------------------------------------------+
```

## T08 — Gestão de questões

```text
+----------------------------------------------------+
| Enunciado                                          |
| Alternativas, uma por linha                        |
| Gabarito [v]                                       |
| Comentários, um por alternativa                    |
| [Salvar] [Cancelar edição]                         |
|----------------------------------------------------|
| Questões ativas/inativas: [Editar] [Ativar] [Remover]|
+----------------------------------------------------+
```

## T09 — Relatório agregado do curso

```text
+----------------------------------------------------+
| Curso / período                                    |
| Participantes agregados | precisão média           |
| Desempenho por área: barras com rótulos            |
| Sem nomes, e-mails ou resultados individuais       |
+----------------------------------------------------+
```

## T10 — Notificações

```text
+----------------------------------------------------+
| Evento demonstrativo                               |
| Canal [e-mail] [push]                              |
| [Salvar preferência local]                         |
| Confirmação: nenhum envio real                     |
+----------------------------------------------------+
```
