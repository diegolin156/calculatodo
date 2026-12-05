(function () {
  'use strict';
  const C = window.CALCULATODO_CORE;
  const catalog = window.CALCULATODO_TOOLS || [];
  const lang = document.documentElement.lang === 'en' ? 'en' : 'es';
  const id = document.body.dataset.tool;
  const tool = catalog.find(item => item.id === id);
  const copy = {
    es: {
      calculate: 'Calcular', reset: 'Reiniciar', result: 'Resultado', error: 'Revisá los datos',
      how: 'Cómo funciona', formula: 'Fórmula', example: 'Ejemplo', faq: 'Preguntas frecuentes',
      more: 'Más herramientas', all: 'Ver todas las herramientas', share: 'Compartir herramienta', free: 'Herramienta gratuita',
      percentageMode: 'Tipo de cálculo', part: 'Calcular un porcentaje de una cantidad', what: 'Qué porcentaje representa una parte', change: 'Variación entre dos valores',
      total: 'Cantidad total', rate: 'Porcentaje (%)', amountPart: 'Parte', previous: 'Valor anterior', current: 'Valor nuevo',
      principal: 'Capital inicial', periodRate: 'Tasa por período (%)', periods: 'Cantidad de períodos',
      category: 'Categoría', value: 'Valor', from: 'De', to: 'A',
      length: 'Longitud', mass: 'Masa', volume: 'Volumen', temperature: 'Temperatura', area: 'Área', speed: 'Velocidad',
      originalAmount: 'Valor original', cumulativeRate: 'Inflación acumulada (%)',
      vatMode: 'Tipo de importe', exclusive: 'Precio sin IVA', inclusive: 'Precio final con IVA incluido', taxRate: 'Alícuota (%)',
      originalServings: 'Porciones originales', targetServings: 'Porciones deseadas',
      grade: n => `Nota ${n}${n > 1 ? ' (opcional)' : ''}`,
      start: 'Fecha inicial', end: 'Fecha final', ingredient: n => `Ingrediente ${n} (kcal)`, servings: 'Cantidad de porciones',
      net: 'Precio sin IVA', tax: 'IVA', totalPrice: 'Precio final', future: 'Valor futuro', interest: 'Intereses acumulados',
      totalCalories: 'Calorías totales', perServing: 'Calorías por porción', days: 'días', earlier: 'La fecha final es anterior a la inicial.',
      incompatible: 'Las unidades elegidas no son compatibles.'
    },
    en: {
      calculate: 'Calculate', reset: 'Reset', result: 'Result', error: 'Check your values',
      how: 'How it works', formula: 'Formula', example: 'Example', faq: 'Frequently asked questions',
      more: 'More tools', all: 'Browse all tools', share: 'Share this tool', free: 'Free tool',
      percentageMode: 'Calculation type', part: 'Calculate a percentage of an amount', what: 'Find what percentage a part represents', change: 'Change between two values',
      total: 'Total amount', rate: 'Percentage (%)', amountPart: 'Part', previous: 'Previous value', current: 'New value',
      principal: 'Initial principal', periodRate: 'Rate per period (%)', periods: 'Number of periods',
      category: 'Category', value: 'Value', from: 'From', to: 'To',
      length: 'Length', mass: 'Mass', volume: 'Volume', temperature: 'Temperature', area: 'Area', speed: 'Speed',
      originalAmount: 'Original amount', cumulativeRate: 'Cumulative inflation (%)',
      vatMode: 'Amount type', exclusive: 'Price before VAT', inclusive: 'Final price including VAT', taxRate: 'Tax rate (%)',
      originalServings: 'Original servings', targetServings: 'Target servings',
      grade: n => `Grade ${n}${n > 1 ? ' (optional)' : ''}`,
      start: 'Start date', end: 'End date', ingredient: n => `Ingredient ${n} (kcal)`, servings: 'Number of servings',
      net: 'Net price', tax: 'VAT', totalPrice: 'Final price', future: 'Future value', interest: 'Accumulated interest',
      totalCalories: 'Total calories', perServing: 'Calories per serving', days: 'days', earlier: 'The end date is earlier than the start date.',
      incompatible: 'The selected units are not compatible.'
    }
  }[lang];
  const units = {
    length: ['mm','cm','m','km','in','ft','yd','mi'],
    mass: ['mg','g','kg','t','oz','lb'],
    volume: ['ml','l','m3','tsp','tbsp','cup','gal'],
    temperature: ['c','f','k'],
    area: ['cm2','m2','km2','ha','acre','ft2'],
    speed: ['m/s','km/h','mph','knot']
  };
  const unitNames = {
    mm:'mm', cm:'cm', m:'m', km:'km', in:'in', ft:'ft', yd:'yd', mi:'mi', mg:'mg', g:'g', kg:'kg', t:'t', oz:'oz', lb:'lb',
    ml:'ml', l:'L', m3:'m³', tsp:'tsp', tbsp:'tbsp', cup:'cup', gal:'gal', c:'°C', f:'°F', k:'K', cm2:'cm²', m2:'m²', km2:'km²', ha:'ha', acre:'acre', ft2:'ft²', 'm/s':'m/s', 'km/h':'km/h', mph:'mph', knot:'kn'
  };
  const fields = document.getElementById('fields');
  const result = document.getElementById('result');
  const toolCopy = tool && tool[lang];
  if (!tool || !fields || !C) return;

  function localDate(offset = 0) {
    const date = new Date(); date.setDate(date.getDate() + offset);
    return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
  }
  function fmt(value) {
    if (!Number.isFinite(value)) return '—';
    return new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'es-AR', { maximumFractionDigits: 4 }).format(value);
  }
  function field(key, label, type = 'number', value = '', optional = false, extra = '') {
    const required = optional ? '' : 'required';
    const hasStep = /\bstep=/.test(extra);
    const attrs = type === 'number' ? `inputmode="decimal" ${hasStep ? '' : 'step="any"'}` : '';
    return `<div class="field"><label for="${key}">${label}</label><input id="${key}" name="${key}" type="${type}" value="${value}" ${attrs} ${required} ${extra}></div>`;
  }
  function select(key, label, choices) {
    return `<div class="field"><label for="${key}">${label}</label><select id="${key}" name="${key}">${choices.map(([value, text]) => `<option value="${value}">${text}</option>`).join('')}</select></div>`;
  }
  function options(values) { return values.map(value => [value, unitNames[value] || value]); }
  function renderFields() {
    let html = '';
    switch (id) {
      case 'porcentajes':
        html += select('mode', copy.percentageMode, [['part',copy.part],['what',copy.what],['change',copy.change]]);
        html += field('x', copy.total, 'number', '100');
        html += field('y', copy.rate, 'number', '15');
        break;
      case 'regla-de-tres':
        html += field('a', 'A', 'number', '2'); html += field('b', 'B', 'number', '10'); html += field('c', 'C', 'number', '5');
        break;
      case 'interes-compuesto':
        html += field('principal', copy.principal, 'number', '100000'); html += field('rate', copy.periodRate, 'number', '5'); html += field('periods', copy.periods, 'number', '12', false, 'step="1" min="0"');
        break;
      case 'unidades':
        html += select('category', copy.category, Object.keys(units).map(key => [key,copy[key]]));
        html += field('value', copy.value, 'number', '1');
        html += `<div class="field"><label for="from">${copy.from}</label><select id="from"></select></div><div class="field"><label for="to">${copy.to}</label><select id="to"></select></div>`;
        break;
      case 'inflacion':
        html += field('amount', copy.originalAmount, 'number', '10000'); html += field('rate', copy.cumulativeRate, 'number', '25');
        break;
      case 'iva':
        html += select('mode', copy.vatMode, [['exclusive',copy.exclusive],['inclusive',copy.inclusive]]);
        html += field('amount', copy.originalAmount, 'number', '10000'); html += field('rate', copy.taxRate, 'number', '21');
        break;
      case 'recetas':
        html += field('amount', copy.originalAmount, 'number', '250'); html += field('original', copy.originalServings, 'number', '4', false, 'min="0.000001"'); html += field('target', copy.targetServings, 'number', '6', false, 'min="0.000001"');
        break;
      case 'promedio':
        for (let i=1;i<=5;i++) html += field(`grade${i}`, copy.grade(i), 'number', i===1?'8':i===2?'7':'', i>1, 'step="any"');
        break;
      case 'fechas':
        html += field('start', copy.start, 'date', localDate()); html += field('end', copy.end, 'date', localDate(30));
        break;
      case 'calorias':
        for (let i=1;i<=5;i++) html += field(`food${i}`, copy.ingredient(i), 'number', '', true, 'min="0"');
        html += field('servings', copy.servings, 'number', '2', false, 'min="0.000001"');
        break;
    }
    fields.innerHTML = html;
    if (id === 'unidades') updateUnitChoices();
    if (id === 'porcentajes') document.getElementById('mode').addEventListener('change', updatePercentageLabels);
  }
  function updatePercentageLabels() {
    const mode = document.getElementById('mode').value;
    const x = document.querySelector('label[for="x"]'), y = document.querySelector('label[for="y"]');
    x.textContent = mode === 'part' ? copy.total : mode === 'what' ? copy.amountPart : copy.previous;
    y.textContent = mode === 'part' ? copy.rate : mode === 'what' ? copy.total : copy.current;
  }
  function updateUnitChoices() {
    const category = document.getElementById('category').value;
    const values = units[category];
    const defaults = { length:['km','mi'], mass:['kg','lb'], volume:['l','gal'], temperature:['c','f'], area:['m2','ft2'], speed:['km/h','mph'] }[category];
    const from = document.getElementById('from'), to = document.getElementById('to');
    from.innerHTML = options(values).map(([v,t])=>`<option value="${v}" ${v===defaults[0]?'selected':''}>${t}</option>`).join('');
    to.innerHTML = options(values).map(([v,t])=>`<option value="${v}" ${v===defaults[1]?'selected':''}>${t}</option>`).join('');
  }
  function readNumber(id, optional = false) {
    const el = document.getElementById(id), raw = el.value.trim();
    if (!raw && optional) return null;
    if (!raw) throw new Error(lang === 'en' ? 'Complete all required fields.' : 'Completá todos los campos obligatorios.');
    const normalized = raw.replace(',', '.');
    const value = Number(normalized);
    if (!Number.isFinite(value)) throw new Error(lang === 'en' ? 'Enter valid numbers.' : 'Ingresá números válidos.');
    return value;
  }
  function run() {
    try {
      let value, note;
      if (id === 'porcentajes') {
        const mode = document.getElementById('mode').value, x=readNumber('x'), y=readNumber('y');
        if (mode === 'part') { value= C.percentageOf(x,y); note = `${fmt(y)}% ${lang==='en'?'of':'de'} ${fmt(x)}`; }
        else if (mode === 'what') { value=C.whatPercent(x,y); note=`${fmt(x)} / ${fmt(y)} × 100`; }
        else { value=C.percentageChange(x,y); note=value>0?(lang==='en'?'Increase':'Aumento'):value<0?(lang==='en'?'Decrease':'Disminución'):(lang==='en'?'No change':'Sin variación'); }
        value = `${fmt(value)}${mode==='what'||mode==='change'?'%':''}`;
      } else if (id === 'regla-de-tres') {
        const a=readNumber('a'), b=readNumber('b'), c=readNumber('c'); value=fmt(C.ruleOfThree(a,b,c)); note=`(${fmt(b)} × ${fmt(c)}) / ${fmt(a)}`;
      } else if (id === 'interes-compuesto') {
        const r=C.compoundInterest(readNumber('principal'),readNumber('rate'),readNumber('periods'));
        value=fmt(r.future); note=`${copy.interest}: ${fmt(r.interest)}`;
      } else if (id === 'unidades') {
        const category=document.getElementById('category').value, from=document.getElementById('from').value, to=document.getElementById('to').value, input=readNumber('value');
        value=fmt(C.convert(input,category,from,to)); note=`${fmt(input)} ${unitNames[from]} = ${fmt(C.convert(input,category,from,to))} ${unitNames[to]}`;
      } else if (id === 'inflacion') {
        const r=C.inflation(readNumber('amount'),readNumber('rate')); value=fmt(r.updated); note=`${lang==='en'?'Nominal change':'Aumento nominal'}: ${fmt(r.change)}`;
      } else if (id === 'iva') {
        const r=C.vat(readNumber('amount'),readNumber('rate'),document.getElementById('mode').value);
        value=fmt(r.total); note=`${copy.net}: ${fmt(r.net)} · ${copy.tax}: ${fmt(r.tax)} · ${copy.totalPrice}: ${fmt(r.total)}`;
      } else if (id === 'recetas') {
        value=fmt(C.scaleRecipe(readNumber('amount'),readNumber('original'),readNumber('target'))); note=`${copy.targetServings}: ${fmt(readNumber('target'))}`;
      } else if (id === 'promedio') {
        const vals=[]; for(let i=1;i<=5;i++) vals.push(readNumber(`grade${i}`,i>1));
        const r=C.average(vals); value=fmt(r.average); note=`${r.count} ${lang==='en'?'grades included':'notas consideradas'}`;
      } else if (id === 'fechas') {
        const r=C.dateDifference(document.getElementById('start').value,document.getElementById('end').value); value=`${fmt(r.days)} ${copy.days}`; note=r.reversed?copy.earlier:'';
      } else if (id === 'calorias') {
        const vals=[]; for(let i=1;i<=5;i++) vals.push(readNumber(`food${i}`,true));
        const r=C.calories(vals,readNumber('servings')); value=`${fmt(r.perServing)} kcal`; note=`${copy.totalCalories}: ${fmt(r.total)} kcal · ${copy.perServing}: ${fmt(r.perServing)} kcal`;
      }
      showResult(value,note);
    } catch (error) { showResult(copy.error,error.message,true); }
  }
  function showResult(value,note,isError=false) {
    result.classList.add('show'); result.classList.toggle('error',isError);
    result.querySelector('small').textContent=copy.result;
    result.querySelector('strong').textContent=value;
    result.querySelector('p').textContent=note || '';
  }
  function reset() {
    fields.querySelectorAll('input').forEach((input,index) => {
      if (id === 'fechas') input.value = index === 0 ? localDate() : localDate(30);
      else if (id === 'promedio') input.value = index === 0 ? '8' : index === 1 ? '7' : '';
      else if (id === 'calorias') input.value = '';
      else if (id === 'unidades') input.value = '1';
      else input.value = input.defaultValue;
    });
    fields.querySelectorAll('select').forEach(select=>select.selectedIndex=0);
    if(id==='unidades') updateUnitChoices();
    if(id==='porcentajes') updatePercentageLabels();
    result.classList.remove('show','error');
  }
  document.title = `${toolCopy.title} | CalculaTodo`;
  document.getElementById('toolTitle').textContent = toolCopy.title;
  document.getElementById('toolDescription').textContent = toolCopy.description;
  document.getElementById('crumb').textContent = toolCopy.title;
  document.getElementById('toolIntro').textContent = toolCopy.intro;
  document.getElementById('toolHow').textContent = toolCopy.how;
  document.getElementById('toolFormula').textContent = toolCopy.formula;
  document.getElementById('toolExample').textContent = toolCopy.example;
  document.getElementById('toolFaq').innerHTML = toolCopy.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
  document.getElementById('calculate').textContent=copy.calculate;
  document.getElementById('reset').textContent=copy.reset;
  document.getElementById('resultLabel').textContent=copy.result;
  document.getElementById('howTitle').textContent=copy.how;
  document.getElementById('formulaTitle').textContent=copy.formula;
  document.getElementById('exampleTitle').textContent=copy.example;
  document.getElementById('faqTitle').textContent=copy.faq;
  document.getElementById('relatedTitle').textContent=copy.more;
  document.getElementById('allTools').textContent=copy.all;
  document.getElementById('allTools').href=lang==='en'?'/en/':'/';
  const shareButton = document.getElementById('shareTool');
  shareButton.textContent = copy.share;
  shareButton.addEventListener('click', async () => {
    const shareData = { title: toolCopy.title, text: toolCopy.description, url: window.location.href.split('?')[0] };
    const status = document.getElementById('shareStatus');
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(shareData.url); status.textContent = lang==='en'?'Link copied.':'Enlace copiado.'; }
      else { status.textContent = lang==='en'?'Copy the page URL from your browser.':'Copiá la dirección desde tu navegador.'; }
    } catch (error) { if (error.name !== 'AbortError') status.textContent = lang==='en'?'Sharing is unavailable in this browser.':'No se pudo compartir desde este navegador.'; }
  });
  document.getElementById('calculate').addEventListener('click',run);
  document.getElementById('reset').addEventListener('click',reset);
  fields.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();run();}});
  if(id==='unidades') document.addEventListener('change',e=>{if(e.target.id==='category')updateUnitChoices();});
  renderFields();
  updatePercentageLabels();
})();
