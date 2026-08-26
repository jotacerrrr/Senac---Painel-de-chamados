Painel de Chamados

Objetivo
Permitir o cadastro, acompanhamento, edição, exclusão e filtragem de solicitações de suporte interno.

Funcionalidades
Cadastro de chamados informando título, categoria (Hardware, Software, Acesso, Rede), prioridade (Baixa, Média, Alta) e descrição;

Validação de campos obrigatórios (título e descrição);

Edição de dados de chamados existentes;

Exclusão de chamados com confirmação;

Alteração progressiva de status (Aberto -> Em andamento -> Concluído);

Filtro de chamados por status e por busca textual (título ou descrição);

Exibição de estatísticas com total geral de chamados e total de chamados em aberto;

Persistência dos dados no localStorage.

Como executar
Abra o arquivo index.html diretamente em qualquer navegador web atualizado.

Estrutura
index.html: Define a estrutura visual da página, formulários, filtros e contadores.

style.css: Aplica os estilos visuais, layout em grid e regras de responsividade da interface.

app.js: Gerencia a lógica do sistema, manipulação do DOM, filtragem, eventos e a persistência no localStorage.