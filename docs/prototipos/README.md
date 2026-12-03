# Wireframes e protótipo — ENADE+

## Escopo

O diretório contém um protótipo web navegável em `index.html`, com CSS e JavaScript locais e sem dependências externas. Ele foi criado como artefato acadêmico para demonstrar os fluxos definidos no [SRS](../SRS/SRS.md); não é uma aplicação de produção e não possui backend.

Abra `index.html` diretamente em um navegador moderno ou sirva a pasta com um servidor HTTP local. Não são necessários `npm install`, credenciais, banco de dados ou conexão com APIs.

**Dados de demonstração:** nomes, indicadores, questões e discussões são fictícios. As questões ilustrativas foram redigidas para o protótipo e não são questões oficiais do ENADE. Formulários não enviam dados para servidores; seus estados ficam apenas na página aberta.

## Telas e wireframes

Os esquemas detalhados de baixa fidelidade estão em [wireframes.md](./wireframes.md).

| Código | Tela | Estrutura de baixa fidelidade | Casos de uso |
| --- | --- | --- | --- |
| T01 | Acesso | `Marca / ENADE+` → `E-mail + senha` → `Entrar` / `Criar conta` / `Esqueci a senha` | UC01, UC09 |
| T02 | Questões | `Filtros: ano + curso + componente` → `Lista de questões` → `Abrir questão` | UC02 |
| T03 | Questão | `Breadcrumb` → `Enunciado` → `Alternativas` → `Responder` → `Gabarito e comentários (após envio)` → `Favoritar` | UC02 |
| T04 | Simulado | `Título + tempo restante` → `Progresso` → `Questão e alternativas` → `Anterior / Próxima / Encerrar` → `Resultado` | UC03 |
| T05 | Desempenho | `Resumo` → `Acertos por área` → `Evolução` → `Histórico de tentativas` | UC04 |
| T06 | Fórum | `Questão de referência` → `Discussão aprovada` → `Comentar / responder` → `Estado pendente para o autor` | UC06 |
| T07 | Moderação | `Fila pendente` → `Conteúdo e contexto` → `Aprovar / rejeitar` | UC07 |
| T08 | Gestão de questões | `Lista ativa/inativa` → `Cadastrar/editar` → `Enunciado + alternativas + gabarito + comentários` → `Salvar/inativar` | UC05 |
| T09 | Relatório agregado | `Curso/período` → `Indicadores agregados` → `Desempenho por área` | UC08 |
| T10 | Notificações | `Eventos demonstrativos` → `Canal e estado simulado` | UC10 |

No protótipo, a navegação lateral dá acesso a T02–T10. A tela T01 é acessada pelo item “Acesso”. A navegação serve à demonstração; não representa autorização real por perfil.

## Fluxos interativos demonstrados

1. **Questão e gabarito:** selecionar uma alternativa e enviar; a explicação aparece somente depois do envio. É possível marcar/desmarcar e filtrar questões favoritas.
2. **Simulado:** escolher uma duração demonstrativa (1, 5 ou 15 minutos), iniciar o cronômetro, responder, avançar/retornar e encerrar; o resultado usa somente as respostas preenchidas.
3. **Tentativas repetidas:** cada simulado encerrado gera uma linha própria no histórico local do dashboard.
4. **Fórum:** enviar comentário ou resposta, observar o estado pendente e, no perfil Professor, aprovar ou rejeitar localmente. O professor também pode apagar uma discussão publicada.
5. **Gestão de questões:** no perfil Professor, adicionar, editar, inativar/ativar ou remover questão fictícia e selecionar uma ou mais tags por checkbox; a questão inicial deixa de aparecer na busca quando inativada.
6. **Acesso e notificações:** formulários exibem confirmações demonstrativas sem autenticar ou enviar e-mail/push.

## Identidade visual

O P1 não define identidade visual além do nome ENADE+. Para tornar as telas consistentes, este protótipo propõe uma paleta azul e verde, tipografia de sistema, cartões simples, rótulos textuais e adaptação a celular. Trata-se de uma proposta para validação, não de uma identidade visual previamente aprovada.

O logotipo da Universidade de Fortaleza exibido junto ao nome ENADE+ foi obtido do site oficial da [Unifor](https://unifor.br/o/unifor-theme/images/unifor-logo-vertical-negative.svg).

## Execução e validação

- Abrir `index.html` no navegador; os arquivos relacionados devem permanecer juntos.
- Use os controles de navegação e os fluxos interativos descritos acima.
- O estado demonstrativo é mantido somente durante a sessão da página e não deve conter dados pessoais reais.
- Não há arquivo Figma nem alegação de integração com Figma.
- A pasta `prints/` é reservada a capturas futuras; nenhuma imagem de evidência foi fabricada.
