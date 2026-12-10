document.head.insertAdjacentHTML('afterbegin',
  '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">');

const containerPai = document.getElementById('content');

const avisos = document.createElement('div');
avisos.className = 'w-100';
containerPai.before(avisos);

const chuteiras = [
    {
        id: 'nike-mercurial-zoom-vapor-16',
        nome: 'Chuteira Nike Mercurial Zoom Vapor 16',
        descricao: 'É o modelo focado em máxima velocidade da Nike, trazendo unidade Air Zoom e cabedal em Flyknit ou NikeSkin.',
        preco: 'R$ 699,90',
        imagem: './assets/zoom16.jpg',
        alt: 'Chuteira Nike Mercurial Zoom Vapor 16 azul',
        estoque: 25
    },
    {
        id: 'puma-future-ultimate',
        nome: 'Chuteira Puma Future Ultimate FG "Eclipse Pack"',
        descricao: 'Cabedal FUZIONFIT360 completamente redesenhado com tecnologia PWRTAPE, que ajuda a criar um ajuste único e bloqueio seguro mesmo em alta velocidade.',
        preco: 'R$ 599,90',
        imagem: './assets/puma2.webp',
        alt: 'Chuteira Puma Future Ultimate FG preta',
        estoque: 60
    },
    {
        id: 'adidas-x-speedflow',
        nome: 'Chuteira Adidas X Speedflow',
        descricao: 'Desenvolvida para jogadores que buscam velocidade e agilidade, a Adidas X Speedflow é a escolha perfeita.',
        preco: 'R$ 499,90',
        imagem: './assets/adildas2.webp',
        alt: 'Chuteira Adidas X Speedflow azul e rosa',
        estoque: 85
    }
];

document.documentElement.setAttribute('data-bs-theme', 'dark');

document.getElementById('menu').insertAdjacentHTML('afterbegin', `
  <div class="dropdown">
    <button class="btn btn-dark dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
      Marcas
    </button>
    <ul class="dropdown-menu">
      <li><a class="dropdown-item" href="#nike-mercurial-zoom-vapor-16">Nike</a></li>
      <li><a class="dropdown-item" href="#puma-future-ultimate">Puma</a></li>
      <li><a class="dropdown-item" href="#adidas-x-speedflow">Adidas</a></li>
      <li><hr class="dropdown-divider"></li>
      <li><a class="dropdown-item" href="#duvidas">Dúvidas frequentes</a></li>
    </ul>
  </div>`);

document.querySelector('main').insertAdjacentHTML('afterbegin', `
  <div class="alert alert-warning alert-dismissible fade show w-100 mb-0" role="alert">
    <strong>Frete grátis</strong> para compras acima de R$ 300 até domingo!
    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Fechar"></button>
  </div>`);

document.getElementById('one').insertAdjacentHTML('afterend', `
  <div id="destaques" class="carousel slide carousel-dark w-100" data-bs-ride="carousel">
    <div class="carousel-indicators">
      <button type="button" data-bs-target="#destaques" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
      <button type="button" data-bs-target="#destaques" data-bs-slide-to="1" aria-label="Slide 2"></button>
      <button type="button" data-bs-target="#destaques" data-bs-slide-to="2" aria-label="Slide 3"></button>
    </div>
    <div class="carousel-inner">
      <div class="carousel-item active">
        <img src="./assets/zoom16.jpg" class="d-block w-100" alt="Chuteira Nike Mercurial Zoom Vapor 16 azul">
        <div class="carousel-caption"><h5>Nike Mercurial Zoom Vapor 16</h5><p>Velocidade máxima em campo.</p></div>
      </div>
      <div class="carousel-item">
        <img src="./assets/puma2.webp" class="d-block w-100" alt="Chuteira Puma Future Ultimate preta">
        <div class="carousel-caption"><h5>Puma Future Ultimate</h5><p>Ajuste firme com PWRTAPE.</p></div>
      </div>
      <div class="carousel-item">
        <img src="./assets/adildas2.webp" class="d-block w-100" alt="Chuteira Adidas X Speedflow azul e rosa">
        <div class="carousel-caption"><h5>Adidas X Speedflow</h5><p>Leveza e agilidade.</p></div>
      </div>
    </div>
    <button class="carousel-control-prev" type="button" data-bs-target="#destaques" data-bs-slide="prev">
      <span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Anterior</span>
    </button>
    <button class="carousel-control-next" type="button" data-bs-target="#destaques" data-bs-slide="next">
      <span class="carousel-control-next-icon" aria-hidden="true"></span><span class="visually-hidden">Próximo</span>
    </button>
  </div>`);


containerPai.insertAdjacentHTML('afterend', `
  <section class="w-100">
    <button class="btn btn-warning fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#tamanhos"
      aria-expanded="false" aria-controls="tamanhos">
      Ver tabela de tamanhos
    </button>
    <div class="collapse mt-3" id="tamanhos">
      <div class="card card-body">
        <table class="table table-sm mb-0">
          <thead><tr><th>BR</th><th>US</th><th>Comprimento do pé</th></tr></thead>
          <tbody>
            <tr><td>38</td><td>7</td><td>24,5 cm</td></tr>
            <tr><td>39</td><td>7,5</td><td>25,5 cm</td></tr>
            <tr><td>40</td><td>8,5</td><td>26 cm</td></tr>
            <tr><td>41</td><td>9</td><td>26,5 cm</td></tr>
            <tr><td>42</td><td>10</td><td>27,5 cm</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section id="duvidas" class="w-100">
    <h2>Dúvidas frequentes</h2>
    <div class="accordion" id="faq">
      <div class="accordion-item">
        <h3 class="accordion-header">
          <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#q1" aria-expanded="true" aria-controls="q1">
            Qual o prazo de entrega?
          </button>
        </h3>
        <div id="q1" class="accordion-collapse collapse show" data-bs-parent="#faq">
          <div class="accordion-body">De 3 a 7 dias úteis, dependendo da sua região.</div>
        </div>
      </div>
      <div class="accordion-item">
        <h3 class="accordion-header">
          <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q2" aria-expanded="false" aria-controls="q2">
            Posso trocar se o tamanho não servir?
          </button>
        </h3>
        <div id="q2" class="accordion-collapse collapse" data-bs-parent="#faq">
          <div class="accordion-body">Sim. A primeira troca é grátis em até 30 dias, com a chuteira sem uso.</div>
        </div>
      </div>
      <div class="accordion-item">
        <h3 class="accordion-header">
          <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q3" aria-expanded="false" aria-controls="q3">
            Quais as formas de pagamento?
          </button>
        </h3>
        <div id="q3" class="accordion-collapse collapse" data-bs-parent="#faq">
          <div class="accordion-body">Cartão em até 10x sem juros, boleto ou Pix com 5% de desconto.</div>
        </div>
      </div>
    </div>
  </section>`);


chuteiras.forEach((item) => {
    const corBarra = item.estoque < 30 ? 'bg-danger' : 'bg-warning';

    containerPai.insertAdjacentHTML('beforeend', `
        <article class="card produto h-100">
            <div class="foto"><img src="${item.imagem}" class="card-img-top" alt="${item.alt}"></div>
            <div class="card-body corpo">
                <h3 class="card-title" id="${item.id}">${item.nome}</h3>
                <p class="card-text descricao">${item.descricao}</p>
                <p class="preco">${item.preco}</p>

                <small>Estoque restante</small>
                <div class="progress" role="progressbar" aria-label="Estoque de ${item.nome}"
                     aria-valuenow="${item.estoque}" aria-valuemin="0" aria-valuemax="100">
                    <div class="progress-bar ${corBarra} text-dark" style="width: ${item.estoque}%">${item.estoque}%</div>
                </div>

                <div class="acoes">
                    <button class="btn btn-warning fw-semibold" data-id="${item.id}"
                        data-bs-toggle="popover" data-bs-trigger="focus" data-bs-title="Formas de pagamento"
                        data-bs-content="Até 10x sem juros no cartão ou 5% de desconto no Pix.">Comprar agora</button>
                    <button class="btn btn-outline-warning fw-semibold btn-carrinho" data-id="${item.id}"
                        data-bs-toggle="tooltip" data-bs-title="Frete grátis acima de R$ 300">Adicionar ao carrinho</button>
                </div>
            </div>
        </article>`);
});


document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => new bootstrap.Tooltip(el));
document.querySelectorAll('[data-bs-toggle="popover"]').forEach((el) => new bootstrap.Popover(el));


document.querySelectorAll('.btn-carrinho').forEach((botao) => {
    botao.addEventListener('click', () => {
        const produto = chuteiras.find((c) => c.id === botao.dataset.id);
        avisos.insertAdjacentHTML('beforeend', `
            <div class="alert alert-success alert-dismissible fade show" role="alert">
                <strong>${produto.nome}</strong> foi adicionada ao carrinho.
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Fechar"></button>
            </div>`);
    });
});