
// Atualiza o relógio principal e a data local na tela
function atualizarRelogio() {
  const agora = new Date(); // Pega o horário atual

  // Pega horas, minutos e segundos, formatando com dois dígitos
  const h = String(agora.getHours()).padStart(2, '0');
  const m = String(agora.getMinutes()).padStart(2, '0');
  const s = String(agora.getSeconds()).padStart(2, '0');

  // Atualiza o texto do elemento com id 'hora'
  document.getElementById('hora').textContent = `${h}:${m}:${s}`;

  // Formata a data com dia da semana, dia, mês e ano (ex: "segunda-feira, 5 de agosto de 2025")
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('data').textContent = agora.toLocaleDateString('pt-BR', options);

  // Atualiza os fusos horários exibidos na tela
  atualizarFusos();
}

// Função que retorna a hora atual formatada para um fuso horário específico
function horaFuso(timeZone) {
  return new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit',       // horas com dois dígitos
    minute: '2-digit',     // minutos com dois dígitos
    second: '2-digit',     // segundos com dois dígitos
    hour12: false,         // formato 24h
    timeZone               // fuso horário passado como argumento
  }).format(new Date());
}

// Atualiza os horários dos fusos horários na tela
function atualizarFusos() {
  document.getElementById('ny').textContent = horaFuso('America/New_York');
  document.getElementById('tokyo').textContent = horaFuso('Asia/Tokyo');
  document.getElementById('london').textContent = horaFuso('Europe/London');
}

// Inicializa o relógio imediatamente ao carregar a página
atualizarRelogio();

// Atualiza o relógio a cada segundo
setInterval(atualizarRelogio, 1000);

// Seleciona o botão para alternar o tema e o corpo do documento
const botaoTema = document.getElementById('toggle-tema');
const corpo = document.body;

// Atualiza o ícone do botão dependendo do tema atual
function atualizarTextoBotao() {
  botaoTema.textContent = corpo.classList.contains('modo-claro') ? '☀️' : '🌙';
}

// Verifica se existe preferência de tema salva no localStorage
if (localStorage.getItem('tema') === 'claro') {
  corpo.classList.add('modo-claro');
}
// Atualiza o texto do botão para refletir o tema atual
atualizarTextoBotao();

// Adiciona o evento de clique para alternar entre modo claro e escuro
botaoTema.addEventListener('click', () => {
  corpo.classList.toggle('modo-claro'); // Alterna a classe no body
  // Salva a preferência no localStorage
  localStorage.setItem('tema', corpo.classList.contains('modo-claro') ? 'claro' : 'escuro');
  atualizarTextoBotao(); // Atualiza o ícone do botão
});





