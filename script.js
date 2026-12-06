const paginas = [
  {
    src: './imagens/semana-da-loris.png',
    alt: 'Semana da Loris',
    legenda: 'Semana da Loris'
  },
  {
    src: './imagens/agenda-celebracoes.png',
    alt: 'Agenda das celebrações privadas',
    legenda: 'Celebrações privadas'
  },
  {
    src: './imagens/chacara.png',
    alt: 'Informações sobre a chácara',
    legenda: 'Chácara Orla Dourada'
  },
  {
    src: './imagens/celebracoes-oficiais.png',
    alt: 'Agenda das celebrações oficiais',
    legenda: 'Celebrações oficiais'
  }
];

const entrada = document.getElementById('entrada');
const galeria = document.getElementById('galeria');
const imagem = document.getElementById('imagemAtual');
const legenda = document.getElementById('legenda');
const pontos = Array.from(document.querySelectorAll('.ponto'));

let indice = 0;

function mostrarPagina(n) {
  indice = (n + paginas.length) % paginas.length;

  imagem.src = paginas[indice].src;
  imagem.alt = paginas[indice].alt;
  legenda.textContent = paginas[indice].legenda;

  pontos.forEach((ponto, i) => {
    const ativo = i === indice;
    ponto.classList.toggle('ativo', ativo);

    if (ativo) {
      ponto.setAttribute('aria-current', 'true');
    } else {
      ponto.removeAttribute('aria-current');
    }
  });
}

document.getElementById('abrir').addEventListener('click', () => {
  entrada.classList.add('escondida');
  galeria.classList.remove('escondida');
  mostrarPagina(0);
});

document.getElementById('fechar').addEventListener('click', () => {
  galeria.classList.add('escondida');
  entrada.classList.remove('escondida');
});

document.getElementById('anterior').addEventListener('click', () => {
  mostrarPagina(indice - 1);
});

document.getElementById('proxima').addEventListener('click', () => {
  mostrarPagina(indice + 1);
});

pontos.forEach((ponto, i) => {
  ponto.addEventListener('click', () => mostrarPagina(i));
});

document.addEventListener('keydown', (event) => {
  if (galeria.classList.contains('escondida')) return;

  if (event.key === 'ArrowRight') mostrarPagina(indice + 1);
  if (event.key === 'ArrowLeft') mostrarPagina(indice - 1);
  if (event.key === 'Escape') {
    document.getElementById('fechar').click();
  }
});

// Pré-carrega as imagens e avisa no console se algum arquivo estiver faltando.
paginas.forEach((pagina) => {
  const teste = new Image();
  teste.onload = () => console.info('Imagem carregada:', pagina.src);
  teste.onerror = () => console.error('Imagem não encontrada:', pagina.src);
  teste.src = pagina.src;
});
