const projetos = [
  ["voz-ativa", "Voz Ativa (TCC)", "Comunicação entre estudantes e grêmio estudantil, com solicitações e enquetes.", "PHP · MySQL · JavaScript"],
  ["helpdesk-pro", "Helpdesk Pro", "Chamados de suporte com dashboard, protocolo automático e SLA por prioridade.", "JavaScript · HTML · CSS"],
  ["delivery-restaurante", "Delivery Restaurante", "Cardápio, carrinho, cupons, checkout e acompanhamento de pedido.", "JavaScript · HTML · CSS"],
  ["gestao-escolar", "Gestão Escolar", "CRUD de alunos e turmas.", "PHP · MySQL"],
  ["sistema-estoque", "Sistema de Estoque", "Produtos, movimentações e alerta de estoque baixo.", "JavaScript · HTML · CSS"],
  ["controle-financeiro", "Controle Financeiro", "Receitas, despesas, saldo e resumo por categoria.", "JavaScript · HTML · CSS"],
  ["dashboard-vendas", "Dashboard de Vendas", "Indicadores e gráficos de vendas.", "JavaScript · HTML · CSS"],
  ["agendamento-servicos", "Agendamento de Serviços", "Agenda de horários e serviços.", "JavaScript · HTML · CSS"],
  ["automacao-atendimentos", "Automação de Atendimentos", "Chatbot e fila de atendimento (demonstração).", "JavaScript · HTML · CSS"],
  ["sistema-cadastro-web", "Sistema de Cadastro Web", "CRUD com validação e modo demo.", "PHP · MySQL · JavaScript"],
  ["pizzaria-app", "Pizzaria App", "Projeto escolar de Programação Mobile.", "MIT App Inventor · PHP · MySQL"],
  ["loja-sql", "Loja SQL", "Banco de dados normalizado com consultas comentadas.", "SQL · MySQL"],
  ["livraria-sql", "Livraria SQL", "Catálogo de livros com JOIN e controle de estoque.", "SQL · MySQL"],
  ["ladylaura", "LadyLaura", "Observatório sobre jogos, apostas e saúde mental.", "JavaScript · HTML · CSS"],
  ["super-trunfo", "Super Trunfo", "Jogo de cartas de hipercarros contra o computador.", "JavaScript · HTML · CSS"],
  ["serviflix", "Serviflix", "Catálogo estilo streaming com busca.", "JavaScript · HTML · CSS"],
  ["jogo-da-velha", "Jogo da Velha", "Versão web com modo fácil e difícil (minimax).", "JavaScript · HTML · CSS"],
  ["sorteando-nomes", "Sorteando Nomes", "Sorteio de nomes com histórico.", "JavaScript · HTML · CSS"]
];

const grid = document.getElementById("projetos");
for (const [repo, nome, desc, tech] of projetos) {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `<h3><a href="https://github.com/kauaServ1d/${repo}" target="_blank" rel="noopener">${nome}</a></h3><p>${desc}</p><p class="tech">${tech}</p>`;
  grid.appendChild(card);
}
