(function () {
  'use strict';
  const lang = document.documentElement.lang === 'en' ? 'en' : 'es';
  const data = window.CALCULATODO_TOOLS || [];
  const text = {
    es: { all:'Todas', math:'Matemática', finance:'Finanzas', daily:'Vida diaria', study:'Estudio', count:'herramientas', empty:'No encontramos herramientas con esa búsqueda.', search:'Buscar una herramienta...', searchLabel:'Buscar herramientas', shortcut:'Atajo: Ctrl o ⌘ + K', tools:'Herramientas', about:'Acerca de', category:'Categoría',
      eyebrow:'HERRAMIENTAS GRATUITAS · RESULTADOS INSTANTÁNEOS', title:'Resolver tus cuentas,', sub:'sin complicaciones.', desc:'Calculadoras simples y precisas para estudiar, trabajar y organizar tu día.', note:'Gratis, sin registro y funciona en tu dispositivo.', directory:'DIRECTORIO', directoryTitle:'Todas las herramientas', why:'POR QUÉ CALCULATODO', aboutTitle:'Menos vueltas. Más claridad.', aboutText:'Herramientas directas, gratuitas y fáciles de usar. Tus cálculos se procesan localmente en el navegador.', privacy:'Privacidad', contact:'Contacto', footer:'Hecho para resolver. © 2026 CalculaTodo.',
      categories:{math:'Matemática',finance:'Finanzas',daily:'Vida diaria',study:'Estudio'} },
    en: { all:'All', math:'Math', finance:'Finance', daily:'Everyday', study:'Study', count:'tools', empty:'No tools matched your search.', search:'Search for a tool...', searchLabel:'Search tools', shortcut:'Shortcut: Ctrl or ⌘ + K', tools:'Tools', about:'About', category:'Category',
      eyebrow:'FREE TOOLS · INSTANT RESULTS', title:'Get your calculations done,', sub:'without the hassle.', desc:'Simple, accurate calculators to study, work and organize your day.', note:'Free, no sign-up and runs on your device.', directory:'DIRECTORY', directoryTitle:'All tools', why:'WHY CALCULATODO', aboutTitle:'Less hassle. More clarity.', aboutText:'Straightforward, free and easy-to-use tools. Your calculations run locally in your browser.', privacy:'Privacy', contact:'Contact', footer:'Made to solve. © 2026 CalculaTodo.',
      categories:{math:'Math',finance:'Finance',daily:'Everyday',study:'Study'} }
  }[lang];
  const grid=document.getElementById('toolGrid');
  if(!grid)return;
  let category='all', query='';
  const search=document.getElementById('search');
  const count=document.getElementById('toolCount');
  const empty=document.getElementById('emptyState');
  const filters=document.getElementById('filters');
  document.getElementById('langToggle').textContent=lang==='es'?'EN':'ES';
  document.getElementById('langToggle').href=lang==='es'?'/en/':'/';
  document.getElementById('searchLabel').textContent=text.searchLabel;
  search.placeholder=text.search;
  document.getElementById('searchShortcut').textContent=text.shortcut;
  document.getElementById('allFilter').textContent=text.all;
  document.querySelectorAll('[data-category]').forEach(button=>{const key=button.dataset.category;if(key!=='all')button.textContent=text.categories[key];});
  function render(){
    const filtered=data.filter(t=>(category==='all'||t.category===category)&&`${t[lang].title} ${t[lang].short} ${t.id}`.toLocaleLowerCase().includes(query));
    grid.innerHTML=filtered.map(t=>`<a class="tool-card" href="${lang==='en'?`/en/tools/${t.id}.html`:`/herramientas/${t.id}.html`}"><div class="tool-top"><span class="tool-icon" aria-hidden="true">${t.icon}</span><span class="arrow" aria-hidden="true">↗</span></div><h3>${t[lang].title}</h3><p>${t[lang].short}</p><span class="tag">${text.categories[t.category]}</span></a>`).join('');
    empty.hidden=filtered.length>0;empty.textContent=text.empty;count.textContent=`${filtered.length} ${text.count}`;
  }
  search.addEventListener('input',()=>{query=search.value.trim().toLocaleLowerCase();render();});
  filters.addEventListener('click',event=>{const button=event.target.closest('[data-category]');if(!button)return;category=button.dataset.category;filters.querySelectorAll('.filter').forEach(item=>{item.classList.toggle('active',item===button);item.setAttribute('aria-pressed',item===button?'true':'false');});render();});
  document.addEventListener('keydown',event=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();search.focus();search.select();}if(event.key==='Escape'&&document.activeElement===search){search.value='';query='';render();search.blur();}});
  render();
})();
