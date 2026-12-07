# Metalúrgica Digital

Aplicação web de monitoramento industrial, detalhes de ativos, ordens de serviço e comunicados da planta.

## Arquitetura

- `index.html`: estrutura HTML5 semântica, landmarks, navegação por abas e formulários.
- `metalurgica.css`: organização visual por seções, componentes responsivos e estados de foco.
- `script.js`: dados dos ativos, filtros, troca de telas, validações, persistência e geração dinâmica.
- Armazenamento local: `localStorage` para ordens de serviço, rascunhos e comunicados.

## Execução

1. Baixe ou clone o repositório.
2. Abra `index.html` diretamente no navegador ou execute um servidor estático.
3. Para usar um servidor local no VS Code, utilize Live Preview ou Live Server.

Não são necessárias instalação de dependências, compilação ou banco de dados.

## Funcionalidades

- Monitoramento da linha por ativos, setores e estados.
- Detalhes técnicos e histórico de alertas.
- Criação e acompanhamento de ordens de serviço.
- Rascunho de OS persistido no navegador.
- Publicação e persistência de comunicados.
- Layout para celular, tablet e desktop.

## Responsividade

- Desktop: grades completas e duas colunas.
- Tablet: até 800 px, grades e controles adaptados.
- Smartphone: até 550 px, conteúdo em coluna única e navegação rolável.

## Acessibilidade — WCAG 2.1

- HTML5 semântico com `header`, `nav`, `main`, `section`, `article` e hierarquia de títulos.
- Idioma do documento definido como `pt-BR`.
- Link de acesso direto para o conteúdo principal.
- Navegação por teclado com indicador `:focus-visible` visível.
- Estados ativos identificados por `aria-selected` e `aria-pressed`.
- Elementos decorativos com `aria-hidden="true"`.
- Campos associados a rótulos, campos obrigatórios e validação nativa HTML.
- Estados visuais também expressos por textos, não apenas por cor.
- Preferência de movimento reduzido considerada por `prefers-reduced-motion`.
- Compatibilidade com zoom do navegador e tabela com rolagem horizontal quando necessária.

## Tecnologias

HTML5, CSS3 e JavaScript puro.
