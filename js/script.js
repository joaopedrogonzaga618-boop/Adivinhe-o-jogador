// ============================================================
// ACERTE A TOUPEIRA
// Mecânica: A mecanica funciona da seguinte maneira o usuario ira comecar a partida onde ira carregar 
// quadrados exibindo numeros da camisa ficarao mudando de posicao cada erro tem uma diminuiçao
// nos pontos e uma barra temporizada ate comcluir as jogadas e tem dicas para ajudar na selecao 
// da sus resposta cada dica diminua o valor da pontuaçao
// Multiplayer com ranking
// criador: João Pedro
// ============================================================
// Utilizaçao da IA da claud para adicionar o banco de dados dos jogadores resolver bug 
// que estava tendo na tela de login no formato de colocar a senha nao estava rodando,
// bug quando o usuario solicitava uma dica as outras dica apareciam sem ele solicitar e nao
// descontava na pontuaçao, para colocar a barra temporizada e na construçao da mecanica do jogo

// - Senha de acesso -
// Crie a senha para deixar mais "tematico"
// coloquei uma dica simples e compreensivel para adivinhar a senha "maior de Minas".
const SENHA_CORRETA = "cruzeiro";

// - Banco de jogadores do Cruzeiro —  Só jogadores do elenco 2025/2026 -
// Usei o elenco atual da temporada para nao dificultar muito pra tocedor modinha e deixar mais facil 
// para quem acompanha o time em 2025/2026.
const JOGADORES = [
  // GOLEIROS
  {
    nome: "Cássio",
    numero: 1,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇧🇷",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Goleiro" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro (desde 2023)" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Brasil" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 1" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Ídolo do Corinthians por mais de uma década antes do Cruzeiro" },
    ],
  },
  {
    nome: "Matheus Cunha",
    numero: 31,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇧🇷",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Goleiro" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro (desde 2026)" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Brasil" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 31" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Reforço de 2026, se lesionou logo no início da temporada" },
    ],
  },
  // DEFENSORES
  {
    nome: "Fabrício Bruno",
    numero: 15,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇧🇷",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Zagueiro" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro (desde 2024)" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Brasil" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 15" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Veio do Flamengo e é um dos líderes da defesa azul" },
    ],
  },
  {
    nome: "Kaiki",
    numero: 6,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇧🇷",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Lateral-esquerdo" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Brasil" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 6" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Um dos laterais mais regulares do time em 2025/2026" },
    ],
  },
  {
    nome: "William",
    numero: 12,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇧🇷",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Lateral-direito" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Brasil" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 12" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Experiente lateral do elenco celeste em 2025/2026" },
    ],
  },
  {
    nome: "Fagner",
    numero: 23,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇧🇷",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Lateral-direito" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro (desde 2024)" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Brasil" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 23" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Ex-Corinthians, colega de Cássio na lateral direita" },
    ],
  },
  {
    nome: "Lucas Villalba",
    numero: 25,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇦🇷",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Zagueiro / Lateral" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Argentina" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 25" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Argentino versátil na defesa do Cruzeiro" },
    ],
  },
  {
    nome: "João Marcelo",
    numero: 43,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇧🇷",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Zagueiro" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Brasil" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 43" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Zagueiro jovem da base que ganhou espaço no time principal" },
    ],
  },
  // MEIO-CAMPISTAS
  {
    nome: "Matheus Pereira",
    numero: 10,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇧🇷",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Meia-atacante" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro (desde 2023)" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Brasil" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 10" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Dono da camisa 10, artilheiro e assistente mais regular do Cruzeiro" },
    ],
  },
  {
    nome: "Gerson",
    numero: 11,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇧🇷",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Volante / Meia" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro (desde 2026)" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Brasil" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 11" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Contratação mais cara da história do futebol brasileiro — veio do Flamengo" },
    ],
  },
  {
    nome: "Christian",
    numero: 88,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇧🇷",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Meia / Atacante" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro (desde 2024)" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Brasil" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 88" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Maior artilheiro do Cruzeiro na temporada 2025/2026" },
    ],
  },
  {
    nome: "Lucas Romero",
    numero: 29,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇦🇷",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Volante" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro (desde 2019)" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Argentina" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 29" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Volante argentino mais longevo da história recente do Cruzeiro" },
    ],
  },
  {
    nome: "Matheus Henrique",
    numero: 8,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇧🇷",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Volante / Meia" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro (desde 2024)" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Brasil" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 8" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Assumiu a camisa 8 em 2025 após saída de Rafa Silva" },
    ],
  },
  {
    nome: "Lucas Silva",
    numero: 16,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇧🇷",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Volante" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Brasil" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 16" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Ídolo inesperado — 10ª temporada pelo Cruzeiro" },
    ],
  },
  // ATACANTES
  {
    nome: "Kaio Jorge",
    numero: 19,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇧🇷",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Centroavante" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro (desde 2024)" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Brasil" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 19" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Revelado pelo Santos, passou pela Juventus antes de chegar ao Cruzeiro" },
    ],
  },
  {
    nome: "Wanderson",
    numero: 94,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇧🇷",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Atacante / Ponta" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro (desde 2025)" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Brasil" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 94" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Ponta veloz com passagem por clubes europeus antes do Cruzeiro" },
    ],
  },
  {
    nome: "Keny Arroyo",
    numero: 99,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇪🇨",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Atacante / Ponta" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro (desde 2024)" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Equador" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 99" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Jovem equatoriano de 20 anos com boa sequência pela Raposa" },
    ],
  },
  {
    nome: "Néiser Villarreal",
    numero: 22,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇨🇴",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Atacante" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro (desde 2025)" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Colômbia" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 22" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Colombiano contratado em dezembro de 2025, estreou em 2026" },
    ],
  },
  {
    nome: "Marquinhos",
    numero: 7,
    corPrimaria: "#1a3a8f",
    corSecundaria: "#FFFFFF",
    corNumero: "#c9a227",
    bandeira: "🇧🇷",
    dicas: [
      { icone: "📍", label: "POSIÇÃO",     valor: "Atacante / Ponta" },
      { icone: "🏟️", label: "TIME ATUAL",  valor: "Cruzeiro (desde 2024)" },
      { icone: "🌍", label: "SELEÇÃO",     valor: "Brasil" },
      { icone: "👕", label: "CAMISA",      valor: "Nº 7" },
      { icone: "⭐", label: "CURIOSIDADE", valor: "Ficou a temporada 2025/2026 no departamento médico com lesão no joelho" },
    ],
  },
];

// Pontos por dica usada (continua valendo: menos dicas = mais pontos)
const PONTOS_POR_DICA = [500, 400, 300, 200, 100];

//  Configuração da mecânica "Acerte a Toupeira" 
// Optei por uma grade 3x3 (9 buracos)
// caber bem na tela do celular sem precisar rolar.
const TOUPEIRA_LINHAS            = 3;
const TOUPEIRA_COLUNAS           = 3;
const TOUPEIRA_TOTAL_BURACOS     = TOUPEIRA_LINHAS * TOUPEIRA_COLUNAS;
const TOUPEIRA_INTERVALO_SPAWN   = 850;   // ms entre cada toupeira nova aparecendo
const TOUPEIRA_DURACAO_VISIVEL   = 1000;  // ms que cada toupeira fica visível antes de sumir
const TOUPEIRA_TEMPO_RODADA      = 12000; // ms — tempo total da rodada antes de errar por tempo
const TOUPEIRA_PENALIDADE_ERRO   = 50;    // pontos perdidos ao clicar na toupeira errada

// Estado global
const estado = {
  jogadores:       [],   // [{ nome, pontos, acertos, rodadaAtual }]
  jogadorIdx:      0,    // índice de quem está jogando agora
  totalRodadas:    10,
  jogadorAtual:    null, // jogador do banco sendo adivinhado
  dicaAtual:       0,
  respondeu:       false,
  ordemJogadores:  [],   // banco embaralhado compartilhado
  rodadaGlobal:    0,    // rodada no banco de jogadores
  // --- Acerte a Toupeira ---
  buracos:         [],   // [{ elemento, conteudoEl, ocupado, jogador, timeoutSumir }]
  poolRodada:      [],   // candidatos (alvo + distratores) sorteados nesta rodada
  spawnIntervalId: null,
  rodadaTimeoutId: null,
};

let totalRodasConfig = 10;

// ═══════════════════════════════════════
// LOGIN
// ═══════════════════════════════════════

function toggleSenha() {
  const input = document.getElementById("input-senha");
  input.type = input.type === "password" ? "text" : "password";
}

function verificarSenha() {
  const val = document.getElementById("input-senha").value.trim().toLowerCase();
  const erro = document.getElementById("login-erro");

  if (val === SENHA_CORRETA) {
    erro.classList.add("oculto");
    mostrarTela("tela-lobby");
    inicializarLobby();
  } else {
    erro.classList.remove("oculto");
    document.getElementById("input-senha").focus();
  }
}

// Permite Enter no campo de senha
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("input-senha").addEventListener("keydown", e => {
    if (e.key === "Enter") verificarSenha();
  });
});

// ═══════════════════════════════════════
// LOBBY
// ═══════════════════════════════════════

let numSlots = 0;

function inicializarLobby() {
  numSlots = 0;
  document.getElementById("jogadores-slots").innerHTML = "";
  adicionarSlot(); // começa com 1 slot
}

function adicionarSlot() {
  if (numSlots >= 4) return;
  numSlots++;

  const slot  = document.createElement("div");
  slot.classList.add("slot-jogador");
  slot.id = `slot-${numSlots}`;

  const num   = document.createElement("div");
  num.classList.add("slot-num");
  num.textContent = numSlots;

  const input = document.createElement("input");
  input.type        = "text";
  input.classList.add("slot-input");
  input.placeholder = `Nome do Jogador ${numSlots}`;
  input.maxLength   = 20;
  input.id          = `nome-jogador-${numSlots}`;

  const rem   = document.createElement("button");
  rem.classList.add("slot-remover");
  rem.textContent = "✕";
  rem.title = "Remover";
  rem.addEventListener("click", () => removerSlot(slot));

  // Não permite remover o 1º slot
  if (numSlots === 1) rem.style.visibility = "hidden";

  slot.appendChild(num);
  slot.appendChild(input);
  slot.appendChild(rem);

  document.getElementById("jogadores-slots").appendChild(slot);

  // Esconde botão se já tem 4
  document.getElementById("btn-add").disabled = numSlots >= 4;
}

function removerSlot(slot) {
  slot.remove();
  numSlots--;
  // Renumera visualmente
  const slots = document.querySelectorAll(".slot-jogador");
  slots.forEach((s, i) => {
    s.querySelector(".slot-num").textContent = i + 1;
    s.querySelector(".slot-input").placeholder = `Nome do Jogador ${i + 1}`;
    // Reexibe botão remover em todos exceto o primeiro
    s.querySelector(".slot-remover").style.visibility = i === 0 ? "hidden" : "visible";
  });
  document.getElementById("btn-add").disabled = false;
}

function selecionarRodadas(btn) {
  document.querySelectorAll(".config-btn").forEach(b => b.classList.remove("ativo"));
  btn.classList.add("ativo");
  totalRodasConfig = parseInt(btn.dataset.val);
}

function iniciarJogo() {
  // Coleta nomes
  const inputs = document.querySelectorAll(".slot-input");
  const nomes = [];

  inputs.forEach((inp, i) => {
    const n = inp.value.trim() || `Jogador ${i + 1}`;
    nomes.push(n);
  });

  if (nomes.length === 0) return;

  // Monta estado dos jogadores
  estado.jogadores = nomes.map(nome => ({
    nome,
    pontos:     0,
    acertos:    0,
    rodadas:    0,
  }));

  estado.jogadorIdx    = 0;
  estado.totalRodadas  = totalRodasConfig;
  estado.rodadaGlobal  = 0;
  // Embaralha banco uma vez — cada jogador pega sua fatia
  estado.ordemJogadores = embaralhar(JOGADORES);

  mostrarTela("tela-jogo");
  proximaRodada();
}

// ═══════════════════════════════════════
// JOGO
// ═══════════════════════════════════════

function embaralhar(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

function mostrarTela(id) {
  ["tela-login", "tela-lobby", "tela-jogo", "tela-ranking"].forEach(t => {
    document.getElementById(t).classList.toggle("oculto", t !== id);
  });
}

function proximaRodada() {
  const jAtual = estado.jogadores[estado.jogadorIdx];

  // Verificação: todos jogaram as rodadas necessárias?
  const todosTerminaram = estado.jogadores.every(j => j.rodadas >= estado.totalRodadas);
  if (todosTerminaram) {
    mostrarRankingFinal();
    return;
  }

  // Pula jogador que já completou suas rodadas
  if (jAtual.rodadas >= estado.totalRodadas) {
    avancarJogador();
    return;
  }

  // Pega jogador do banco (cíclico)
  const idx = estado.rodadaGlobal % estado.ordemJogadores.length;
  estado.jogadorAtual = estado.ordemJogadores[idx];
  estado.rodadaGlobal++;
  estado.dicaAtual    = 0;
  estado.respondeu    = false;

  limparInterface();
  atualizarHUD();
  atualizarRankingVivo();
  revelarDica();           // revela a 1ª dica automaticamente
  iniciarRodadaToupeira(); // começa a fazer toupeiras aparecerem nos buracos
}

function avancarJogador() {
  estado.jogadorIdx = (estado.jogadorIdx + 1) % estado.jogadores.length;
  proximaRodada();
}

function criarPoolRodada(alvo) {
  const mesmaPosicao = JOGADORES.filter(j =>
    j.nome !== alvo.nome &&
    j.dicas[0].valor === alvo.dicas[0].valor
  );
  const outros = JOGADORES.filter(j =>
    j.nome !== alvo.nome &&
    j.dicas[0].valor !== alvo.dicas[0].valor
  );
  const distratores = embaralhar([...mesmaPosicao, ...embaralhar(outros)]).slice(0, 5);
  return [alvo, ...distratores]; // o alvo entra no mesmo pool sorteado para os buracos
}

function criarGradeBuracos() {
  const grid = document.getElementById("grade-buracos");
  grid.innerHTML = "";
  estado.buracos = [];

  for (let i = 0; i < TOUPEIRA_TOTAL_BURACOS; i++) {
    const buraco = document.createElement("button");
    buraco.classList.add("buraco");
    buraco.type = "button";
    buraco.addEventListener("click", () => clicarBuraco(i));

    const conteudo = document.createElement("span");
    conteudo.classList.add("buraco-numero");
    buraco.appendChild(conteudo);

    grid.appendChild(buraco);
    estado.buracos.push({
      elemento:    buraco,
      conteudoEl:  conteudo,
      ocupado:     false,
      jogador:     null,
      timeoutSumir:null,
    });
  }
}

function iniciarBarraTempo() {
  // Usei transition de width em vez de setinterval só para a barra 
  // assim o navegador anima de forma suave sem eu precisar atualizar
  // a cada frame manualmente.
  const barra = document.getElementById("tempo-barra");
  barra.style.transition = "none";
  barra.style.width = "100%";
  void barra.offsetWidth; // força o navegador a aplicar o width 100% antes da transição
  barra.style.transition = `width ${TOUPEIRA_TEMPO_RODADA}ms linear`;
  barra.style.width = "0%";
}

function iniciarRodadaToupeira() {
  limparTimersToupeira();
  criarGradeBuracos();
  estado.poolRodada = criarPoolRodada(estado.jogadorAtual);
  iniciarBarraTempo();

  estado.spawnIntervalId = setInterval(spawnToupeira, TOUPEIRA_INTERVALO_SPAWN);
  estado.rodadaTimeoutId = setTimeout(() => finalizarRodadaToupeira(false), TOUPEIRA_TEMPO_RODADA);
}

function limparTimersToupeira() {
  if (estado.spawnIntervalId) { clearInterval(estado.spawnIntervalId); estado.spawnIntervalId = null; }
  if (estado.rodadaTimeoutId) { clearTimeout(estado.rodadaTimeoutId); estado.rodadaTimeoutId = null; }
  estado.buracos.forEach(b => {
    if (b.timeoutSumir) clearTimeout(b.timeoutSumir);
  });
}

function mostrarToupeira(buraco, jogador) {
  buraco.ocupado = true;
  buraco.jogador = jogador;
  buraco.conteudoEl.textContent = jogador.numero;
  buraco.elemento.classList.add("ativa");

  // Cada toupeira tem seu tempo se não for clicada a tempo ela
  // some sozinha e o buraco volta a ficar livre.
  buraco.timeoutSumir = setTimeout(() => esconderToupeira(buraco), TOUPEIRA_DURACAO_VISIVEL);
}

function esconderToupeira(buraco) {
  buraco.ocupado = false;
  buraco.jogador = null;
  buraco.timeoutSumir = null;
  buraco.elemento.classList.remove("ativa");
  buraco.conteudoEl.textContent = "";
}

function spawnToupeira() {
  if (estado.respondeu) return;

  const livres = estado.buracos.filter(b => !b.ocupado);
  if (livres.length === 0) return; // todos os buracos ocupados, espera o próximo intervalo

  const buraco  = livres[Math.floor(Math.random() * livres.length)];
  const jogador = estado.poolRodada[Math.floor(Math.random() * estado.poolRodada.length)];
  mostrarToupeira(buraco, jogador);
}

function clicarBuraco(idx) {
  if (estado.respondeu) return;

  const buraco = estado.buracos[idx];
  if (!buraco.ocupado) return; // clicou em buraco vazio não pune

  const acertou = buraco.jogador.nome === estado.jogadorAtual.nome;

  if (acertou) {
    if (buraco.timeoutSumir) clearTimeout(buraco.timeoutSumir);
    buraco.elemento.classList.add("acertou");
    finalizarRodadaToupeira(true);
    return;
  }

  // Marco o quadrado errado sofre penalidade de pontos, mas a
  // rodada continua assim o jogador pode tentar de novo até acertar
  // ou o tempo esgotar.
  const jAtual = estado.jogadores[estado.jogadorIdx];
  jAtual.pontos = Math.max(0, jAtual.pontos - TOUPEIRA_PENALIDADE_ERRO);

  buraco.elemento.classList.add("errou");
  setTimeout(() => buraco.elemento.classList.remove("errou"), 250);

  atualizarHUD();
  atualizarRankingVivo();
  exibirFeedback(`-${TOUPEIRA_PENALIDADE_ERRO} pts — essa era do ${buraco.jogador.nome}`, "feedback-erro");
}

function finalizarRodadaToupeira(acertou) {
  if (estado.respondeu) return;
  estado.respondeu = true;
  limparTimersToupeira();

  const j      = estado.jogadorAtual;
  const jAtual = estado.jogadores[estado.jogadorIdx];

  estado.buracos.forEach(b => { b.elemento.disabled = true; });

  gerarCamisaSVG(j.corPrimaria, j.corSecundaria, "#000");
  const num = document.getElementById("camisa-numero");
  num.textContent = j.numero;
  num.style.color = j.corNumero;

  const nr = document.getElementById("camisa-nome-reveal");
  nr.textContent = j.nome;
  nr.style.color = acertou ? "#86efac" : "#fca5a5";
  nr.classList.add("visivel");

  if (acertou) {
    const pontos = PONTOS_POR_DICA[estado.dicaAtual - 1] || 100;
    jAtual.pontos  += pontos;
    jAtual.acertos += 1;
    exibirFeedback(`✅ ACERTOU! +${pontos} pts`, "feedback-acerto");
  } else {
    exibirFeedback(` TEMPO ESGOTADO! ERA ${j.nome.toUpperCase()}`, "feedback-erro");
  }

  jAtual.rodadas++;
  document.getElementById("btn-dica").disabled = true;
  atualizarHUD();
  atualizarRankingVivo();

  setTimeout(() => avancarJogador(), 2400);
}

function limparInterface() {
  document.getElementById("dicas-lista").innerHTML     = "";
  document.getElementById("feedback-area").textContent = "";
  document.getElementById("feedback-area").className   = "feedback-area";

  const nr = document.getElementById("camisa-nome-reveal");
  nr.textContent = "";
  nr.classList.remove("visivel");

  document.getElementById("camisa-numero").textContent = "?";
  document.getElementById("camisa-numero").style.color = "rgba(255,255,255,0.9)";

  gerarCamisaSVG("#2a2a40", "#3a3a55", "#555577");
  atualizarBotaoDica();
  // A grade de buracos é criada dentro de iniciarRodadaToupeira(),
  // chamada logo depois desta função em proximaRodada().
}

function gerarCamisaSVG(corP, corS, corC) {
  const c   = document.getElementById("camisa-svg");
  c.innerHTML = "";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 100 100");

  const corpo = document.createElementNS("http://www.w3.org/2000/svg", "path");
  corpo.setAttribute("d", "M20 20 L5 40 L18 45 L18 90 L82 90 L82 45 L95 40 L80 20 L70 28 Q50 35 30 28 Z");
  corpo.setAttribute("fill", corP);
  corpo.setAttribute("stroke", corC);
  corpo.setAttribute("stroke-width", "2");

  const mangaE = document.createElementNS("http://www.w3.org/2000/svg", "path");
  mangaE.setAttribute("d", "M20 20 L5 40 L18 45 L30 28 Z");
  mangaE.setAttribute("fill", corS);
  mangaE.setAttribute("stroke", corC);
  mangaE.setAttribute("stroke-width", "1.5");

  const mangaD = document.createElementNS("http://www.w3.org/2000/svg", "path");
  mangaD.setAttribute("d", "M80 20 L95 40 L82 45 L70 28 Z");
  mangaD.setAttribute("fill", corS);
  mangaD.setAttribute("stroke", corC);
  mangaD.setAttribute("stroke-width", "1.5");

  const gola = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
  gola.setAttribute("cx", "50"); gola.setAttribute("cy", "25");
  gola.setAttribute("rx", "12"); gola.setAttribute("ry", "7");
  gola.setAttribute("fill", corS);
  gola.setAttribute("stroke", corC);
  gola.setAttribute("stroke-width", "1.5");

  svg.appendChild(corpo);
  svg.appendChild(mangaE);
  svg.appendChild(mangaD);
  svg.appendChild(gola);
  c.appendChild(svg);
}

function revelarDica() {
  if (estado.dicaAtual >= estado.jogadorAtual.dicas.length || estado.respondeu) return;

  const j    = estado.jogadorAtual;
  const dica = j.dicas[estado.dicaAtual];
  estado.dicaAtual++;

  // Na 4 dica (CAMISA), revela a camisa colorida e o número
  // Mantém cinza antes disso para não entregar a dica cedo
  if (estado.dicaAtual === 4) {
    gerarCamisaSVG(j.corPrimaria, j.corSecundaria, "#000");
    const num = document.getElementById("camisa-numero");
    num.textContent = j.numero;
    num.style.color = j.corNumero;
  }

  const item  = document.createElement("div");
  item.classList.add("dica-item");

  const icone = document.createElement("span");
  icone.classList.add("dica-icone");
  icone.textContent = dica.icone;

  const label = document.createElement("span");
  label.classList.add("dica-label");
  label.textContent = dica.label;

  const valor = document.createElement("span");
  valor.classList.add("dica-valor");
  valor.textContent = dica.valor;

  item.appendChild(icone);
  item.appendChild(label);
  item.appendChild(valor);

  document.getElementById("dicas-lista").appendChild(item);
  atualizarBotaoDica();
}

function atualizarBotaoDica() {
  const btn     = document.getElementById("btn-dica");
  const counter = document.getElementById("dica-contador");
  const total   = estado.jogadorAtual.dicas.length;
  counter.textContent = `Dica ${estado.dicaAtual} de ${total}`;
  btn.disabled = estado.dicaAtual >= total || estado.respondeu;
}

function exibirFeedback(texto, classe) {
  const a = document.getElementById("feedback-area");
  a.textContent = texto;
  a.className   = `feedback-area ${classe}`;
}

function atualizarHUD() {
  const jAtual = estado.jogadores[estado.jogadorIdx];
  document.getElementById("display-rodada").textContent    = `${jAtual.rodadas + 1}/${estado.totalRodadas}`;
  document.getElementById("display-pontos").textContent    = jAtual.pontos;
  document.getElementById("hud-jogador-atual").textContent = jAtual.nome.toUpperCase();
}

function atualizarRankingVivo() {
  const wrap = document.getElementById("ranking-vivo");
  wrap.innerHTML = "";

  // Ordena por pontos para mostrar posição
  const ordenado = [...estado.jogadores]
    .map((j, i) => ({ ...j, idx: i }))
    .sort((a, b) => b.pontos - a.pontos);

  ordenado.forEach((j, pos) => {
    const item = document.createElement("div");
    item.classList.add("rv-item");
    if (j.idx === estado.jogadorIdx) item.classList.add("ativo-rv");

    const posEl = document.createElement("span");
    posEl.classList.add("rv-pos");
    posEl.textContent = `${pos + 1}º`;

    const nomeEl = document.createElement("span");
    nomeEl.textContent = j.nome;

    const ptEl = document.createElement("span");
    ptEl.style.color = "var(--dourado)";
    ptEl.style.fontFamily = "var(--fonte-titulo)";
    ptEl.textContent = ` ${j.pontos}`;

    item.appendChild(posEl);
    item.appendChild(nomeEl);
    item.appendChild(ptEl);
    wrap.appendChild(item);
  });
}

// ═══════════════════════════════════════
// RANKING FINAL
// ═══════════════════════════════════════

function mostrarRankingFinal() {
  const lista = document.getElementById("ranking-lista");
  lista.innerHTML = "";

  const ordenado = [...estado.jogadores]
    .sort((a, b) => b.pontos - a.pontos);

  const medalhas = ["🥇", "🥈", "🥉", "4º"];

  ordenado.forEach((j, i) => {
    const item = document.createElement("div");
    item.classList.add("rank-item");
    item.style.animationDelay = `${i * 0.12}s`;

    const pos = document.createElement("div");
    pos.classList.add("rank-pos");
    pos.textContent = medalhas[i] || `${i + 1}º`;

    const info = document.createElement("div");
    info.classList.add("rank-info");

    const nome = document.createElement("div");
    nome.classList.add("rank-nome");
    nome.textContent = j.nome;

    const detalhe = document.createElement("div");
    detalhe.classList.add("rank-detalhe");
    detalhe.textContent = `${j.acertos}/${estado.totalRodadas} acertos`;

    info.appendChild(nome);
    info.appendChild(detalhe);

    const pts = document.createElement("div");
    pts.classList.add("rank-pts");
    pts.textContent = j.pontos;

    item.appendChild(pos);
    item.appendChild(info);
    item.appendChild(pts);
    lista.appendChild(item);
  });

  mostrarTela("tela-ranking");
}

function voltarLobby() {
  limparTimersToupeira(); // garante que nenhum spawn/timeout da partida anterior continue rodando
  mostrarTela("tela-lobby");
  inicializarLobby();
}
