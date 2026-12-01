// Lista das 6 rodadas (pedidos mágicos de Ciências, ficando mais desafiadores aos poucos)
const pedidosDasFadas = [
  {
    fada: "Fada Amora",
    emoji: "🧚‍♀️",
    tema: "Estados Físicos da Matéria",
    pedido: "Olá! Quero um sorvete encantado bem gelado, mas deixei o gelo fora da geladeira e ele virou água.",
    pergunta: "Como se chama a mudança do estado sólido (gelo) para o líquido (água)?",
    opcoes: [
      "Fusão",
      "Solidificação",
      "Evaporação"
    ],
    correta: 0,
    explicacao: "A fusão acontece quando um material sólido esquenta e derrete, passando para o estado líquido."
  },
  {
    fada: "Fada Mel",
    emoji: "🧚",
    tema: "Misturas Homogêneas",
    pedido: "Preciso de um leite morno com açúcar mágico totalmente dissolvido para fazer um pudim lisinho.",
    pergunta: "Quando misturamos água ou leite com açúcar e tudo fica com uma única aparência, temos uma mistura:",
    opcoes: [
      "Heterogênea, porque vemos dois pedaços separados",
      "Homogênea, porque apresenta apenas uma fase visual",
      "Sólida, porque o açúcar endurece o líquido"
    ],
    correta: 1,
    explicacao: "Na mistura homogênea, os ingredientes se dissolvem tão bem que não conseguimos ver as partes separadas."
  },
  {
    fada: "Fada Hortelã",
    emoji: "🧝‍♀️",
    tema: "Misturas Heterogêneas",
    pedido: "Estou preparando uma calda brilhante de frutas com água e gotinhas de óleo dourado que flutuam por cima!",
    pergunta: "Por que a mistura de água e óleo é chamada de heterogênea?",
    opcoes: [
      "Porque eles mudam de cor juntos",
      "Porque o óleo evapora na hora",
      "Porque eles não se misturam e formam duas fases visíveis"
    ],
    correta: 2,
    explicacao: "A água e o óleo não se dissolvem um no outro, formando camadas separadas que podemos enxergar facilmente."
  },
  {
    fada: "Fada Cereja",
    emoji: "🧚‍♀️",
    tema: "Nutrientes dos Alimentos",
    pedido: "Vou voar o dia inteiro entregando cartas na vila e preciso de um bolinho que me dê bastante energia rápida!",
    pergunta: "Qual nutriente presente nas frutas, no mel e na farinha é a principal fonte de energia rápida para o corpo?",
    opcoes: [
      "Carboidratos",
      "Água pura",
      "Sais minerais"
    ],
    correta: 0,
    explicacao: "Os carboidratos (como os açúcares e farinhas) funcionam como o combustível principal de energia rápida para nossas atividades."
  },
  {
    fada: "Fada Baunilha",
    emoji: "🧝",
    tema: "Transformações Físicas",
    pedido: "Quero enfeitar meu cupcake com raspas de chocolate branco. Só ralei a barra sem levar ao fogo.",
    pergunta: "Ralar ou quebrar uma barra de chocolate em pedacinhos menores é uma transformação física porque:",
    opcoes: [
      "O chocolate virou uma substância totalmente nova",
      "Mudou apenas o tamanho e a forma, mas continua sendo chocolate",
      "O chocolate soltou fumaça e virou gás"
    ],
    correta: 1,
    explicacao: "Na transformação física, a aparência ou o tamanho mudam, mas o material continua sendo exatamente o mesmo."
  },
  {
    fada: "Rainha Morango",
    emoji: "👸",
    tema: "Transformações Químicas",
    pedido: "Para o grande baile da vila, assei a massa do bolo no forno mágico. Ela cresceu, mudou de cor e ganhou cheiro de bolo pronto!",
    pergunta: "Assar um bolo no forno é uma transformação química porque:",
    opcoes: [
      "A massa pode voltar a ser farinha e ovo cru depois de esfriar",
      "O calor apenas molhou os ingredientes",
      "Formaram-se novas substâncias com cor, cheiro e textura diferentes"
    ],
    correta: 2,
    explicacao: "Na transformação química, os ingredientes se transformam em algo novo e não dá mais para voltar ao que eram antes."
  }
];

// Títulos de nível RPG conforme o jogador acerta os pedidos
const niveisRpg = [
  "1 - Aprendiz",
  "2 - Ajudante Doce",
  "3 - Confeiteira",
  "4 - Mestre Fada",
  "5 - Chef Encantada",
  "6 - Lenda da Vila"
];

// Variáveis de controle do jogo
let rodadaAtual = 0;
let acertos = 0;
let erros = 0;
let vidas = 3;
let pontosXp = 0;
let tempoInicio = 0;
let respondeuRodada = false;

// Pegando os elementos da tela (HTML)
const telaInicio = document.getElementById("tela-inicio");
const telaJogo = document.getElementById("tela-jogo");
const telaFim = document.getElementById("tela-fim");

const vidasValor = document.getElementById("vidas-valor");
const nivelValor = document.getElementById("nivel-valor");
const rodadaValor = document.getElementById("rodada-valor");

const clienteEmoji = document.getElementById("cliente-emoji");
const clienteNome = document.getElementById("cliente-nome");
const pedidoDescricao = document.getElementById("pedido-descricao");
const temaCiencia = document.getElementById("tema-ciencia");
const perguntaTexto = document.getElementById("pergunta-texto");
const listaOpcoes = document.getElementById("lista-opcoes");

const caixaFeedback = document.getElementById("caixa-feedback");
const feedbackTitulo = document.getElementById("feedback-titulo");
const feedbackExplicacao = document.getElementById("feedback-explicacao");
const botaoProximo = document.getElementById("botao-proximo");

const botaoComecar = document.getElementById("botao-comecar");
const botaoReiniciar = document.getElementById("botao-reiniciar");
const botaoTema = document.getElementById("botao-tema");

// Função para avisar o portal sobre a altura da tela
function avisarAlturaPortal() {
  const alturaDocumento = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: alturaDocumento }, "*");
}

// Função para alternar tema claro e escuro
function aplicarTema(tema) {
  const temaFinal = tema === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", temaFinal);
  botaoTema.textContent = temaFinal === "dark" ? "☀️" : "🌙";
  avisarAlturaPortal();
}

botaoTema.addEventListener("click", () => {
  const temaAtual = document.documentElement.getAttribute("data-theme");
  aplicarTema(temaAtual === "dark" ? "light" : "dark");
});

// Atualiza a barra superior de status do RPG
function atualizarStatus() {
  vidasValor.textContent = vidas > 0 ? "❤️".repeat(vidas) : "💔";
  const indiceNivel = Math.min(acertos, niveisRpg.length - 1);
  nivelValor.textContent = niveisRpg[indiceNivel];
  rodadaValor.textContent = `${Math.min(rodadaAtual + 1, pedidosDasFadas.length)} / ${pedidosDasFadas.length}`;
}

// Inicia ou reinicia uma partida
function iniciarJogo() {
  rodadaAtual = 0;
  acertos = 0;
  erros = 0;
  vidas = 3;
  pontosXp = 0;
  tempoInicio = Date.now();

  telaInicio.hidden = true;
  telaFim.hidden = true;
  telaJogo.hidden = false;

  atualizarStatus();
  carregarRodada();
}

// Mostra o pedido da fada atual na tela
function carregarRodada() {
  respondeuRodada = false;
  caixaFeedback.hidden = true;
  caixaFeedback.className = "caixa-feedback";

  const pedido = pedidosDasFadas[rodadaAtual];
  clienteEmoji.textContent = pedido.emoji;
  clienteNome.textContent = pedido.fada;
  pedidoDescricao.textContent = `"${pedido.pedido}"`;
  temaCiencia.textContent = pedido.tema;
  perguntaTexto.textContent = pedido.pergunta;

  // Limpa opções anteriores e cria os novos botões
  listaOpcoes.innerHTML = "";
  pedido.opcoes.forEach((textoOpcao, indice) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "botao-opcao";
    botao.textContent = textoOpcao;
    botao.addEventListener("click", () => verificarResposta(indice, botao));
    listaOpcoes.appendChild(botao);
  });

  atualizarStatus();
  avisarAlturaPortal();
}

// Verifica se o jogador acertou ou errou a opção escolhida
function verificarResposta(indiceEscolhido, botaoClicado) {
  if (respondeuRodada) return;
  respondeuRodada = true;

  const pedido = pedidosDasFadas[rodadaAtual];
  const todosBotoes = listaOpcoes.querySelectorAll(".botao-opcao");

  // Trava todos os botões depois da escolha
  todosBotoes.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === pedido.correta) {
      btn.classList.add("correta");
    }
  });

  if (indiceEscolhido === pedido.correta) {
    acertos++;
    pontosXp += 100;
    caixaFeedback.classList.add("acerto");
    feedbackTitulo.textContent = "✨ Receita Perfeita! +100 XP";
  } else {
    erros++;
    vidas--;
    botaoClicado.classList.add("errada");
    caixaFeedback.classList.add("erro");
    feedbackTitulo.textContent = "💥 Ops! O doce desandou (-1 vida)";
  }

  feedbackExplicacao.textContent = pedido.explicacao;
  caixaFeedback.hidden = false;

  // Define o texto do botão de continuar
  if (vidas <= 0 || rodadaAtual + 1 >= pedidosDasFadas.length) {
    botaoProximo.textContent = "Ver Resultado Final 🏆";
  } else {
    botaoProximo.textContent = "Próximo Pedido ➡️";
  }

  atualizarStatus();
  avisarAlturaPortal();
}

// Avança para o próximo pedido ou encerra o turno
botaoProximo.addEventListener("click", () => {
  if (vidas <= 0 || rodadaAtual + 1 >= pedidosDasFadas.length) {
    finalizarJogo();
  } else {
    rodadaAtual++;
    carregarRodada();
  }
});

// Tela final e envio da pontuação ao portal
function finalizarJogo() {
  telaJogo.hidden = true;
  telaFim.hidden = false;

  const venceu = acertos >= 5 && vidas > 0;
  const fimEmoji = document.getElementById("fim-emoji");
  const fimTitulo = document.getElementById("fim-titulo");
  const fimMensagem = document.getElementById("fim-mensagem");

  if (venceu) {
    fimEmoji.textContent = "👑🧁✨";
    fimTitulo.textContent = "Vitória na Confeitaria das Fadas!";
    fimMensagem.textContent = "Parabéns! Você dominou a ciência dos doces, deixou toda a vila encantada feliz e se tornou uma grande Chef Fada!";
  } else if (vidas <= 0) {
    fimEmoji.textContent = "💔🍪✨";
    fimTitulo.textContent = "O forno apagou!";
    fimMensagem.textContent = "Você errou 3 pedidos desta vez, mas aprendeu bastante sobre Ciências na cozinha. Que tal tentar de novo?";
  } else {
    fimEmoji.textContent = "🌸🍰✨";
    fimTitulo.textContent = "Quase lá, Aprendiz!";
    fimMensagem.textContent = `Você acertou ${acertos} de 6 pedidos. Precisa de pelo menos 5 acertos para ganhar o título da confeitaria!`;
  }

  const indiceNivel = Math.min(acertos, niveisRpg.length - 1);
  document.getElementById("fim-acertos").textContent = `${acertos} / ${pedidosDasFadas.length}`;
  document.getElementById("fim-nivel").textContent = niveisRpg[indiceNivel];
  document.getElementById("fim-pontos").textContent = `${pontosXp} XP`;

  const tempoTotalMs = Date.now() - tempoInicio;
  const maximoPontos = pedidosDasFadas.length * 100;

  // Envia resultado final para o portal
  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: pontosXp,
      maxScore: maximoPontos,
      timeMs: tempoTotalMs,
      detail: { jogo: "doces-e-magias" }
    },
    "*"
  );

  avisarAlturaPortal();
}

botaoComecar.addEventListener("click", iniciarJogo);
botaoReiniciar.addEventListener("click", iniciarJogo);

// Escuta mensagens enviadas pelo portal (tema e tela cheia)
window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme" && dados.theme) {
    aplicarTema(dados.theme);
  }

  if (dados.type === "vrgame:fullscreen") {
    avisarAlturaPortal();
  }
});

// Avisa o portal quando a janela mudar de tamanho ou terminar de carregar
window.addEventListener("resize", avisarAlturaPortal);
window.addEventListener("load", () => {
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
  avisarAlturaPortal();
});