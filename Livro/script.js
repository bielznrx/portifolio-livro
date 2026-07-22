  const curiosidades = [
    { tag:'Curiosidade 01', title:'70 vozes cabendo em 128 páginas', text:'A antologia é panorâmica: reúne mais de 70 poetas de 18 a 70 (ou 73, conforme a fonte) anos, de todas as regiões do país, em um único volume enxuto de 128 páginas.' },
    { tag:'Curiosidade 02', title:'Ia ter contos — quase não teve', text:'A chamada pública de 2019 pedia contos e poemas. Chegaram só dois contos entre centenas de poemas, e Jarid Arraes mudou o projeto para uma antologia inteiramente de poesia.' },
    { tag:'Curiosidade 03', title:'Quem abre o livro é Conceição Evaristo', text:'A obra começa com um poema de Conceição Evaristo, uma das escritoras negras mais importantes do Brasil — uma espécie de passagem de bastão simbólica para as autoras mais novas.' },
    { tag:'Curiosidade 04', title:'Sangue de cordelista', text:'A organizadora vem de uma família de cordelistas e xilogravadores do Cariri cearense: o avô Abraão Batista e o pai Hamurabi Batista. Ela mesma soma mais de 70 títulos publicados em cordel.' },
    { tag:'Curiosidade 05', title:'O último livro de um selo que fechou', text:'Este foi o último título lançado pelo selo Ferina, criado e curado por Jarid Arraes. Depois do lançamento, o selo encerrou as atividades e deu lugar a um novo projeto editorial, o Górgona.' },
    { tag:'Curiosidade 06', title:'A orelha é acadêmica', text:'O texto de orelha (a resenha na aba da capa) foi assinado por Aza Njeri, professora doutora pela UFRJ, que descreve a obra como um cruzamento de "metáforas dissonantes, plasticidades e sonoridades".' },
    { tag:'Curiosidade 07', title:'Mapa afetivo do Brasil', text:'Embora haja autoras de todas as regiões, boa parte vem do Sudeste e do Centro do país — mas o Nordeste também tem presença forte, ecoando as próprias origens cearenses de Jarid Arraes.' },
    { tag:'Curiosidade 08', title:'O corpo negro como protagonista', text:'Um dos temas mais recorrentes é o corpo da mulher negra tratado como digno de respeito e admiração — o oposto da forma estereotipada com que costuma ser retratado fora da antologia.' },
  ];

  const poetas = [
    'Conceição Evaristo','Cristiane Sobral','Esmeralda Ribeiro','Mel Duarte','Lubi Prates',
    'Tatiana Nascimento','Jarid Arraes','Débora Gil Pantaleão','Dandara Kuntê','Bianca Chioma',
    'Camila Santana','Fernanda Rodrigues','Georgia Ianka','Ivy de Lima','Juliana Berlim',
    'Karla Alves','Andrea Cristina Garcia','Andrezza Xavier','Cecília Floresta','Jovina Souza',
    'Bruna Barros','Carina Castro','Isabela Alves','Hilda França'
  ];
  const destaque = new Set(['Conceição Evaristo','Cristiane Sobral','Esmeralda Ribeiro','Mel Duarte','Lubi Prates','Tatiana Nascimento','Jarid Arraes']);

  const fontes = [
    { titulo:'Geledés — "Organizada por Jarid Arraes, antologia mergulha na pluriversalidade poética de mulheres negras"', url:'https://www.geledes.org.br/organizada-por-jarid-arraes-antologia-mergulha-na-pluriversalidade-poetica-de-mulheres-negras/' },
    { titulo:'LiterAfro/UFMG — Resenha de "Poetas negras brasileiras: uma antologia"', url:'http://www.letras.ufmg.br/literafro/resenhas/poesia/1638-jarid-arraes-org-poetas-negras-brasileiras-uma-antologia' },
    { titulo:'Letras Negras (IFPB) — perfil de Jarid Arraes', url:'https://sites.google.com/academico.ifpb.edu.br/letrasnegras/antologia/brasil/jarid-arraes' },
    { titulo:'Revista Rascunho — "Antologia reúne 70 poetas negras contemporâneas"', url:'https://rascunho.com.br/noticias/antologia-reune-70-poetas-negras-contemporaneas/' },
    { titulo:'Revista Rascunho — Paiol Literário: entrevista com Jarid Arraes', url:'https://rascunho.com.br/paiol-literario/jarid-arraes/' },
    { titulo:'LiteraturaBR — "Antologia poética de mulheres negras"', url:'https://www.literaturabr.com/2021/08/04/antologia-poetica-de-mulheres-negras/' },
    { titulo:'Revista Continente — "Poetas negras brasileiras"', url:'https://revistacontinente.com.br/secoes/curtas/poetas-negras-brasileiras' },
    { titulo:'Mirada Janela — "Poetas Negras Brasileiras — uma antologia"', url:'https://www.miradajanela.com/2021/09/poetas-negras-brasileiras-uma-antologia.html' },
    { titulo:'Site oficial de Jarid Arraes — Biografia', url:'http://jaridarraes.com/biografia/' },
    { titulo:'Movimento Literário — ficha da obra', url:'https://www.movimentoliterario.com.br/poetas-negras-brasileiras-uma-antologia-9786557480045-9800472554' },
    { titulo:'Wikipédia (inglês) — Jarid Arraes', url:'https://en.wikipedia.org/wiki/Jarid_Arraes' },
    { titulo:'AzMina — "Jarid Arraes: cordel que empodera mulheres"', url:'https://azmina.com.br/colunas/jarid-arraes-cordel-que-empodera-mulheres/' },
  ];

  const varalEl = document.getElementById('varal');
  curiosidades.forEach((c, i) => {
    const card = document.createElement('div');
    card.className = 'card-flip';
    card.innerHTML = `
      <div class="clip"></div>
      <div class="flip-inner">
        <div class="flip-face flip-front">
          <span class="tag">${c.tag}</span>
          <h4>${c.title}</h4>
          <span class="flip-hint">clique para ler →</span>
        </div>
        <div class="flip-face flip-back">
          <span class="tag">detalhe</span>
          <p>${c.text}</p>
          <span class="flip-hint">clique para fechar</span>
        </div>
      </div>`;
    card.addEventListener('click', () => card.classList.toggle('flipped'));
    varalEl.appendChild(card);
  });

  const chipCloud = document.getElementById('chipCloud');
  poetas.forEach(name => {
    const chip = document.createElement('span');
    chip.className = 'chip' + (destaque.has(name) ? ' hl' : '');
    chip.textContent = name;
    chipCloud.appendChild(chip);
  });

  const sourcesList = document.getElementById('sourcesList');
  fontes.forEach((f, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="num">${String(i+1).padStart(2,'0')}</span><span>${f.titulo} — <a href="${f.url}" target="_blank" rel="noopener">${f.url}</a></span>`;
    sourcesList.appendChild(li);
  });

  const revealEls = document.querySelectorAll('[data-reveal]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));

  const btnTop = document.getElementById('btnTop');
  window.addEventListener('scroll', () => {
    btnTop.classList.toggle('show', window.scrollY > 600);
  });
  btnTop.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));
