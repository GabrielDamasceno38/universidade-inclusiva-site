(() => {
  const data = window.SITE_DATA;
  const categories = data.categories;
  const all = categories.flatMap(category => category.faqs.map(faq => ({ ...faq, category })));
  let selectedCategory = 'all';
  let query = '';

  const sidebarGroups = [
    { label: 'Primeiros passos', ids: ['conhecendo-ufpr', 'restaurante-universitario', 'celin', 'bibliotecas'] },
    { label: 'Vida acadêmica', ids: ['mobilidade-academica', 'trancamento', 'troca-de-curso'] },
    { label: 'Formação e pesquisa', ids: ['iniciacao-cientifica', 'siepe', 'curriculo-lattes'] },
    { label: 'Apoio e carreira', ids: ['permanencia-estudantil', 'estagios'] },
  ];

  const icon = (name) => ({
    university: '⌂', utensils: '🍴', plane: '✦', flask: '⚗', languages: '文', pause: 'Ⅱ', shuffle: '⇄', presentation: '▣', heart: '♡', briefcase: '▤', file: '▧', book: '▥'
  }[name] || '•');

  const norm = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const topicGrid = document.getElementById('topic-grid');
  const sidebar = document.getElementById('category-sidebar');
  const faqList = document.getElementById('faq-list');
  const title = document.getElementById('faq-title');
  const summary = document.getElementById('result-summary');
  const mainSearch = document.getElementById('main-search');
  const compactSearch = document.getElementById('compact-search');

  function chooseCategory(id) {
    selectedCategory = id;
    query = '';
    mainSearch.value = '';
    compactSearch.value = '';
    renderAll();
    document.getElementById('duvidas').scrollIntoView({ behavior: 'smooth' });
  }

  function setQuery(value) {
    query = value;
    mainSearch.value = value;
    compactSearch.value = value;
    renderFaqs();
  }

  function renderTopics() {
    topicGrid.innerHTML = categories.map((category, index) => `
      <button class="topic-card accent-${category.accent}" style="--delay:${index * 35}ms" data-category="${category.id}">
        <span class="topic-icon"><span class="preview-icon">${icon(category.icon)}</span></span>
        <span class="topic-content"><strong>${category.name}</strong><small>${category.shortDescription}</small></span>
        <span class="topic-count">${category.faqs.length}</span><span class="preview-icon">→</span>
      </button>`).join('');
    topicGrid.querySelectorAll('[data-category]').forEach(button => button.addEventListener('click', () => chooseCategory(button.dataset.category)));
  }

  function renderFeatured() {
    const ids = ['valores-ru', 'quem-nao-paga-ru', 'como-solicitar-trancamento', 'como-entrar-ic', 'documentos-permanencia', 'onde-encontrar-estagio'];
    const featured = ids.map(id => all.find(item => item.id === id)).filter(Boolean);
    document.getElementById('featured-grid').innerHTML = featured.map(item => `
      <button class="featured-card accent-${item.category.accent}" data-featured="${item.id}">
        <span class="featured-category"><span class="preview-icon">${icon(item.category.icon)}</span> ${item.category.name}</span>
        <strong>${item.question}</strong><span class="read-more">Ver resposta →</span>
      </button>`).join('');
    document.querySelectorAll('[data-featured]').forEach(button => button.addEventListener('click', () => {
      const item = all.find(entry => entry.id === button.dataset.featured);
      selectedCategory = item.category.id;
      setQuery(item.question);
      document.getElementById('duvidas').scrollIntoView({ behavior: 'smooth' });
    }));
  }

  function categoryButton(category) {
    return `<button class="sidebar-option ${selectedCategory === category.id ? 'active' : ''}" data-sidebar="${category.id}">
      <span class="sidebar-icon accent-${category.accent}"><span class="preview-icon">${icon(category.icon)}</span></span>
      <span class="sidebar-label">${category.name}</span>
      <span class="sidebar-count">${category.faqs.length}</span>
    </button>`;
  }

  function renderSidebar() {
    const activeCategory = categories.find(category => category.id === selectedCategory);
    const resultText = query
      ? `<span class="sidebar-result-count">${filtered().length} ${filtered().length === 1 ? 'resultado' : 'resultados'}</span>`
      : '';

    const groupedButtons = sidebarGroups.map(group => {
      const groupCategories = group.ids.map(id => categories.find(category => category.id === id)).filter(Boolean);
      return `<div class="sidebar-group">
        <span class="sidebar-group-title">${group.label}</span>
        <div class="sidebar-group-list">${groupCategories.map(categoryButton).join('')}</div>
      </div>`;
    }).join('');

    sidebar.innerHTML = `
      <div class="mobile-topic-filter">
        <label for="mobile-category-select">Filtrar por tema</label>
        <div class="mobile-select-wrap">
          <select id="mobile-category-select" aria-label="Filtrar dúvidas por tema">
            <option value="all" ${selectedCategory === 'all' ? 'selected' : ''}>Todos os temas (${all.length})</option>
            ${categories.map(category => `<option value="${category.id}" ${selectedCategory === category.id ? 'selected' : ''}>${category.name} (${category.faqs.length})</option>`).join('')}
          </select>
          <span aria-hidden="true">⌄</span>
        </div>
        ${query ? `<small>${filtered().length} ${filtered().length === 1 ? 'resultado encontrado' : 'resultados encontrados'}</small>` : ''}
      </div>
      <div class="desktop-topic-filter">
        <div class="sidebar-title"><strong>Filtrar por tema</strong>${resultText}</div>
        <button class="sidebar-option sidebar-all ${selectedCategory === 'all' ? 'active' : ''}" data-sidebar="all">
          <span class="sidebar-icon"><span class="preview-icon">⌕</span></span>
          <span class="sidebar-label">Todos os temas</span>
          <span class="sidebar-count">${all.length}</span>
        </button>
        ${groupedButtons}
      </div>`;

    sidebar.querySelectorAll('[data-sidebar]').forEach(button => button.addEventListener('click', () => {
      selectedCategory = button.dataset.sidebar;
      renderAll();
    }));

    const mobileSelect = document.getElementById('mobile-category-select');
    mobileSelect?.addEventListener('change', event => {
      selectedCategory = event.target.value;
      renderAll();
    });

    sidebar.setAttribute('aria-label', activeCategory ? `Tema selecionado: ${activeCategory.name}` : 'Filtrar por tema');
  }

  function filtered() {
    const normalizedQuery = norm(query);
    return all.filter(item => {
      if (selectedCategory !== 'all' && item.category.id !== selectedCategory) return false;
      if (!normalizedQuery) return true;
      const haystack = norm([
        item.question,
        item.answer,
        item.attention || '',
        (item.steps || []).join(' '),
        item.keywords.join(' '),
        item.category.name,
      ].join(' '));
      return haystack.includes(normalizedQuery);
    });
  }

  function faqMarkup(item) {
    const steps = item.steps ? `<div class="steps-block"><strong>Como fazer</strong><ol>${item.steps.map((step, index) => `<li><span>${index + 1}</span>${step}</li>`).join('')}</ol></div>` : '';
    const attention = item.attention ? `<div class="attention-box"><span class="preview-icon">ⓘ</span><div><strong>Atenção</strong><p>${item.attention}</p></div></div>` : '';
    return `<article class="faq-item" id="${item.id}">
      <summary tabindex="0"><span class="faq-category-icon accent-${item.category.accent}"><span class="preview-icon">${icon(item.category.icon)}</span></span><span class="summary-copy"><small>${item.category.name}</small><strong>${item.question}</strong></span><span class="chevron"></span></summary>
      <div class="faq-answer"><p>${item.answer}</p>${steps}${attention}<div class="answer-footer"><div class="feedback-box"><span>Isso ajudou?</span><button data-feedback="yes">Sim</button><button data-feedback="no">Não</button></div></div></div>
    </article>`;
  }

  function renderFaqs() {
    const items = filtered();
    const category = categories.find(item => item.id === selectedCategory);
    title.textContent = selectedCategory === 'all' ? 'Todas as respostas' : category.name;
    summary.innerHTML = query
      ? `${items.length} ${items.length === 1 ? 'resultado' : 'resultados'} para <strong>“${query}”</strong>`
      : 'Pesquise ou abra uma pergunta abaixo.';

    if (!items.length) {
      faqList.innerHTML = `<div class="empty-state"><span><span class="preview-icon">⌕</span></span><h3>Nenhuma resposta encontrada</h3><p>Tente pesquisar com menos palavras ou selecione outro tema.</p><button id="reset-filters">Limpar filtros</button></div>`;
      document.getElementById('reset-filters').addEventListener('click', () => {
        selectedCategory = 'all';
        setQuery('');
        renderAll();
      });
      renderSidebar();
      return;
    }

    faqList.innerHTML = items.map(faqMarkup).join('');
    faqList.querySelectorAll('.faq-item summary').forEach(summaryElement => {
      const toggle = () => summaryElement.parentElement.classList.toggle('open');
      summaryElement.addEventListener('click', toggle);
      summaryElement.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggle();
        }
      });
    });
    faqList.querySelectorAll('[data-feedback]').forEach(button => button.addEventListener('click', () => {
      button.parentElement.innerHTML = '<span class="feedback-thanks">✓ Obrigado pela avaliação!</span>';
    }));
    renderSidebar();
  }

  function renderAll() {
    renderSidebar();
    renderFaqs();
  }

  document.getElementById('search-form').addEventListener('submit', event => {
    event.preventDefault();
    setQuery(mainSearch.value);
    document.getElementById('duvidas').scrollIntoView({ behavior: 'smooth' });
  });
  mainSearch.addEventListener('input', event => {
    query = event.target.value;
    compactSearch.value = query;
  });
  compactSearch.addEventListener('input', event => setQuery(event.target.value));
  document.getElementById('clear-search').addEventListener('click', () => setQuery(''));
  document.querySelectorAll('[data-query]').forEach(button => button.addEventListener('click', () => {
    selectedCategory = 'all';
    setQuery(button.dataset.query);
    document.getElementById('duvidas').scrollIntoView({ behavior: 'smooth' });
  }));

  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      mainSearch.focus();
    }
  });

  const accessPanel = document.getElementById('accessibility-panel');
  document.getElementById('accessibility-trigger').addEventListener('click', () => {
    accessPanel.hidden = !accessPanel.hidden;
  });
  document.querySelectorAll('[data-scale]').forEach(button => button.addEventListener('click', () => {
    document.documentElement.dataset.fontScale = button.dataset.scale;
  }));
  document.getElementById('contrast').addEventListener('change', event => document.documentElement.classList.toggle('high-contrast', event.target.checked));
  document.getElementById('restore').addEventListener('click', () => {
    document.documentElement.dataset.fontScale = 'normal';
    document.documentElement.classList.remove('high-contrast');
    document.getElementById('contrast').checked = false;
  });
  document.getElementById('menu-trigger').addEventListener('click', () => document.getElementById('main-nav').classList.toggle('is-open'));

  document.getElementById('stat-categories').textContent = categories.length;
  document.getElementById('stat-faqs').textContent = all.length;

  renderTopics();
  renderFeatured();
  renderAll();
})();
