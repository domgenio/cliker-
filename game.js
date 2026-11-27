// ============================================================
// JOGO: Omelete Inteligente
// Conteúdo: Inteligência Artificial e Qualidade dos Dados
// ============================================================

// Lista das 5 receitas (rodadas) com dificuldade crescente
const RECEITAS = [
  {
    titulo: "Receita 1: Ovo Mexido Simples",
    instrucao: "Clique nos Ovos Frescos e no Sal para iniciar o treino.",
    metaAcertos: 5,
    tempoAparecerMs: 1100,
    duracaoItemMs: 2200,
    itensBons: [
      { emoji: "🥚", nome: "Ovo Fresco", dica: "Dado limpo! O robô aprendeu o ingrediente base." },
      { emoji: "🧂", nome: "Pitada de Sal", dica: "Informação correta adicionada ao banco de dados." }
    ],
    itensRuins: [
      { emoji: "🐚", nome: "Casca de Ovo", dica: "Erro! Casca de ovo é dado sujo e estraga a receita." }
    ]
  },
  {
    titulo: "Receita 2: Omelete com Queijo",
    instrucao: "Agora junte Ovos, Queijo e Tempero Verde sem pegar lixo.",
    metaAcertos: 6,
    tempoAparecerMs: 980,
    duracaoItemMs: 1950,
    itensBons: [
      { emoji: "🥚", nome: "Ovo Fresco", dica: "Ótimo! Exemplo correto de proteína registrado." },
      { emoji: "🧀", nome: "Queijo", dica: "Dado rotulado corretamente: queijo derretido!" },
      { emoji: "🌿", nome: "Cheiro-Verde", dica: "A IA identificou o tempero natural com sucesso." }
    ],
    itensRuins: [
      { emoji: "🐚", nome: "Casca de Ovo", dica: "Dado inválido! Cascas precisam ser filtradas antes do treino." },
      { emoji: "🦠", nome: "Ovo Estragado", dica: "Cuidado! Dados estragados deixam a IA imprecisa." }
    ]
  },
  {
    titulo: "Receita 3: Panqueca Nutritiva",
    instrucao: "Treine o robô com Ovo, Leite e Farinha. Cuidado com itens errados!",
    metaAcertos: 7,
    tempoAparecerMs: 880,
    duracaoItemMs: 1750,
    itensBons: [
      { emoji: "🥚", nome: "Ovo Fresco", dica: "Perfeito! Padrão de receita reconhecido." },
      { emoji: "🥛", nome: "Leite", dica: "Dado líquido confirmado pela rede do robô." },
      { emoji: "🌾", nome: "Farinha", dica: "Boa escolha! Massa equilibrada no treinamento." }
    ],
    itensRuins: [
      { emoji: "🧼", nome: "Sabão", dica: "Erro grave! Misturar dados de outra categoria confunde a IA." },
      { emoji: "🦠", nome: "Item Estragado", dica: "Dado corrompido! O robô perdeu pontos de confiança." }
    ]
  },
  {
    titulo: "Receita 4: Suflê de Legumes",
    instrucao: "Mais rápido! Selecione Ovo, Tomate e Cenoura para o suflê.",
    metaAcertos: 8,
    tempoAparecerMs: 780,
    duracaoItemMs: 1550,
    itensBons: [
      { emoji: "🥚", nome: "Ovo Fresco", dica: "Acertou! Base do suflê salva na memória." },
      { emoji: "🍅", nome: "Tomate", dica: "Dado classificado como vegetal fresco!" },
      { emoji: "🥕", nome: "Cenoura", dica: "Excelente! O modelo está ficando bem treinado." }
    ],
    itensRuins: [
      { emoji: "🐚", nome: "Casca de Ovo", dica: "Ruído nos dados! Lembre-se de filtrar as cascas." },
      { emoji: "🔋", nome: "Pilha Velha", dica: "Isso não é comida! Dados sem relação causam falhas na IA." },
      { emoji: "🦠", nome: "Ovo Estragado", dica: "Dado contaminado! A precisão do robô caiu." }
    ]
  },
  {
    titulo: "Receita 5: Prato do Dia (Omelete Especial do Chef)",
    instrucao: "Desafio final! Combine Ovos, Queijo, Tomate e Ervas em alta velocidade!",
    metaAcertos: 10,
    tempoAparecerMs: 680,
    duracaoItemMs: 1400,
    itensBons: [
      { emoji: "🥚", nome: "Ovo Fresco", dica: "Brilhante! O robô domina o ingrediente principal." },
      { emoji: "🧀", nome: "Queijo", dica: "Perfeito! Sabor registrado com alta precisão." },
      { emoji: "🍅", nome: "Tomate", dica: "Dado fresco validado para o Prato do Dia!" },
      { emoji: "🌿", nome: "Ervas Finas", dica: "Toque final! A IA aprendeu a receita completa." }
    ],
    itensRuins: [
      { emoji: "🐚", nome: "Casca de Ovo", dica: "Ops! Casca no Prato do Dia reduz a nota do modelo." },
      { emoji: "🦠", nome: "Ovo Estragado", dica: "Dado ruim na reta final! Foque apenas nos itens frescos." },
      { emoji: "📎", nome: "Clipe de Papel", dica: "Dado irrelevante! Uma IA precisa só de informações úteis." }
    ]
  }
];

// Estado atual do jogo
let indiceRodada = 0;
let pontos = 0;
let acertosNaRodada = 0;
let totalCliques = 0;
let totalAcertos = 0;
let tempoInicioMs = 0;
let intervaloGerador = null;
let jogoAtivo = false;

// Referências dos elementos da tela
const telaInicio = document.getElementById("tela-inicio");
const telaJogo = document.getElementById("tela-jogo");
const telaFim = document.getElementById("tela-fim");

const textoRodada = document.getElementById("texto-rodada");
const textoPontos = document.getElementById("texto-pontos");
const textoPrecisao = document.getElementById("texto-precisao");

const nomeReceita = document.getElementById("nome-receita");
const instrucaoReceita = document.getElementById("instrucao-receita");
const textoProgresso = document.getElementById("texto-progresso");
const barraProgresso = document.getElementById("barra-progresso");
const barraProgressoContainer = document.getElementById("barra-progresso-container");
const bancada = document.getElementById("bancada");
const feedbackBox = document.getElementById("feedback-box");

const btnIniciar = document.getElementById("btn-iniciar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const btnTema = document.getElementById("btn-tema");

// ============================================================
// CONTRATO DE INTEGRAÇÃO COM O PORTAL (vrgame)
// ============================================================

function enviarMensagemPortal(dados) {
  if (window.parent && window.parent !== window) {
    window.parent.postMessage(dados, "*");
  }
}

function avisarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  enviarMensagemPortal({ type: "vrgame:resize", height: altura });
}

function aplicarTema(tema) {
  const temaValido = tema === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", temaValido);
  avisarAlturaPortal();
}

// Escuta mensagens enviadas pelo portal (tema e tela cheia)
window.addEventListener("message", function (evento) {
  const mensagem = evento.data;
  if (!mensagem || typeof mensagem !== "object") return;

  if (mensagem.type === "vrgame:theme" && mensagem.theme) {
    aplicarTema(mensagem.theme);
  }

  if (mensagem.type === "vrgame:fullscreen") {
    avisarAlturaPortal();
  }
});

// Observa mudanças de tamanho da janela para avisar o portal
window.addEventListener("resize", avisarAlturaPortal);

// ============================================================
// LÓGICA PRINCIPAL DO JOGO
// ============================================================

function mostrarTela(telaEscolhida) {
  [telaInicio, telaJogo, telaFim].forEach(function (tela) {
    tela.classList.remove("ativa");
    tela.hidden = true;
  });

  telaEscolhida.hidden = false;
  telaEscolhida.classList.add("ativa");
  avisarAlturaPortal();
}

function calcularPrecisao() {
  if (totalCliques === 0) return 100;
  return Math.round((totalAcertos / totalCliques) * 100);
}

function atualizarPainel() {
  const receitaAtual = RECEITAS[indiceRodada];
  textoRodada.textContent = (indiceRodada + 1) + " / " + RECEITAS.length;
  textoPontos.textContent = pontos;
  textoPrecisao.textContent = calcularPrecisao() + "%";

  if (receitaAtual) {
    const porcentagem = Math.min(100, Math.round((acertosNaRodada / receitaAtual.metaAcertos) * 100));
    textoProgresso.textContent = acertosNaRodada + " / " + receitaAtual.metaAcertos + " dados bons";
    barraProgresso.style.width = porcentagem + "%";
    barraProgressoContainer.setAttribute("aria-valuenow", porcentagem);
  }
}

function mostrarFeedback(texto, tipo) {
  feedbackBox.textContent = texto;
  feedbackBox.classList.remove("acerto", "erro");
  if (tipo) {
    feedbackBox.classList.add(tipo);
  }
}

function iniciarJogo() {
  indiceRodada = 0;
  pontos = 0;
  acertosNaRodada = 0;
  totalCliques = 0;
  totalAcertos = 0;
  tempoInicioMs = Date.now();
  jogoAtivo = true;

  mostrarTela(telaJogo);
  carregarRodada();
}

function carregarRodada() {
  pararGerador();
  bancada.innerHTML = "";
  acertosNaRodada = 0;

  const receita = RECEITAS[indiceRodada];
  nomeReceita.textContent = receita.titulo;
  instrucaoReceita.textContent = receita.instrucao;

  atualizarPainel();
  mostrarFeedback("Prepare-se! Clique nos ingredientes da receita.", "");

  // Começa a gerar ingredientes na bancada
  criarIngredienteNaBancada();
  intervaloGerador = setInterval(criarIngredienteNaBancada, receita.tempoAparecerMs);
}

function pararGerador() {
  if (intervaloGerador !== null) {
    clearInterval(intervaloGerador);
    intervaloGerador = null;
  }
}

function criarIngredienteNaBancada() {
  if (!jogoAtivo) return;

  const receita = RECEITAS[indiceRodada];
  // 65% de chance de ser um dado bom e 35% de ser um dado ruim
  const ehBom = Math.random() < 0.65;
  const listaOrigem = ehBom ? receita.itensBons : receita.itensRuins;
  const sorteado = listaOrigem[Math.floor(Math.random() * listaOrigem.length)];

  const botaoItem = document.createElement("button");
  botaoItem.type = "button";
  botaoItem.className = "item-ingrediente";
  botaoItem.setAttribute("aria-label", sorteado.nome);

  botaoItem.innerHTML =
    '<span class="emoji" aria-hidden="true">' + sorteado.emoji + '</span>' +
    '<span class="nome-item">' + sorteado.nome + '</span>';

  // Posiciona dentro dos limites da bancada sem cortar nas bordas
  const larguraBancada = bancada.clientWidth || 300;
  const alturaBancada = bancada.clientHeight || 290;
  const maxEsquerda = Math.max(10, larguraBancada - 95);
  const maxTopo = Math.max(10, alturaBancada - 82);

  const posX = Math.floor(Math.random() * maxEsquerda);
  const posY = Math.floor(Math.random() * maxTopo);

  botaoItem.style.left = posX + "px";
  botaoItem.style.top = posY + "px";

  let foiClicado = false;

  botaoItem.addEventListener("click", function () {
    if (foiClicado || !jogoAtivo) return;
    foiClicado = true;
    totalCliques++;

    if (ehBom) {
      totalAcertos++;
      acertosNaRodada++;
      pontos += 10;
      mostrarFeedback("✅ " + sorteado.dica, "acerto");
    } else {
      pontos = Math.max(0, pontos - 5);
      mostrarFeedback("❌ " + sorteado.dica, "erro");
    }

    botaoItem.remove();
    atualizarPainel();

    // Verifica se completou a receita atual
    if (acertosNaRodada >= receita.metaAcertos) {
      avancarRodada();
    }
  });

  bancada.appendChild(botaoItem);

  // Remove o item automaticamente após o tempo limite da rodada
  setTimeout(function () {
    if (!foiClicado && botaoItem.parentNode) {
      botaoItem.remove();
    }
  }, receita.duracaoItemMs);
}

function avancarRodada() {
  pararGerador();
  bancada.innerHTML = "";

  if (indiceRodada + 1 < RECEITAS.length) {
    indiceRodada++;
    mostrarFeedback("🎉 Receita pronta! Preparando a próxima...", "acerto");
    setTimeout(function () {
      if (jogoAtivo) {
        carregarRodada();
      }
    }, 900);
  } else {
    finalizarJogo();
  }
}

function finalizarJogo() {
  jogoAtivo = false;
  pararGerador();
  bancada.innerHTML = "";

  const tempoTotalMs = Date.now() - tempoInicioMs;
  const tempoEmSegundos = Math.max(1, Math.round(tempoTotalMs / 1000));
  const precisaoFinal = calcularPrecisao();

  // Soma total possível de pontos (5 + 6 + 7 + 8 + 10 = 36 acertos * 10 pontos = 360)
  const pontuacaoMaxima = 360;

  document.getElementById("final-pontos").textContent = pontos;
  document.getElementById("final-precisao").textContent = precisaoFinal + "%";
  document.getElementById("final-tempo").textContent = tempoEmSegundos + "s";

  const mensagemFinal = document.getElementById("mensagem-final");
  if (precisaoFinal >= 80) {
    mensagemFinal.textContent = "Incrível! O robô preparou o Prato do Dia com dados super limpos!";
  } else {
    mensagemFinal.textContent = "Prato do Dia entregue! Na próxima, evite ainda mais os dados ruins.";
  }

  mostrarTela(telaFim);

  // Envia resultado final para o portal
  enviarMensagemPortal({
    type: "vrgame:finish",
    score: pontos,
    maxScore: pontuacaoMaxima,
    timeMs: tempoTotalMs,
    detail: { jogo: "omelete-inteligente" }
  });
}

// ============================================================
// EVENTOS DOS BOTÕES E INICIALIZAÇÃO
// ============================================================

btnIniciar.addEventListener("click", iniciarJogo);
btnReiniciar.addEventListener("click", iniciarJogo);

btnTema.addEventListener("click", function () {
  const temaAtual = document.documentElement.getAttribute("data-theme");
  aplicarTema(temaAtual === "dark" ? "light" : "dark");
});

// Detecta preferência inicial de tema do sistema
if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
  aplicarTema("dark");
}

// Avisa o portal que o jogo carregou e está pronto
window.addEventListener("DOMContentLoaded", function () {
  avisarAlturaPortal();
  enviarMensagemPortal({ type: "vrgame:ready" });
});