/* Via Future · o menu do site
   Este arquivo é o menu inteiro: a barra do alto, o menu lateral e a aparência dos dois.
   Toda página carrega este mesmo arquivo, logo depois de <body>:
       <script src="menu.js"></script>          na página inicial
       <script src="../menu.js"></script>       numa página dentro de uma pasta
   Para mudar o menu do site todo, mude só aqui.

   Abrir um corredor novo: na lista CORREDORES, escreva o endereço da página dele em "url".
   Ele sai sozinho da linha "Em breve" e ganha a linha dele, em todas as páginas. */
(() => {
  const CORREDORES = [
    { nome: 'WhatsApp', url: 'servicos/' },
    { nome: 'Instagram' },
    { nome: 'Facebook' },
    { nome: 'Google' },
    { nome: 'Site' },
    { nome: 'Marca' },
    { nome: 'Vídeo e posts' },
    { nome: 'Sistemas e IA' },
    { nome: 'Papelada' },
    { nome: 'Emprego' },
  ];
  /* Lugares que a página de serviços tem. Se a página aberta tiver um elemento com este id,
     o menu fica nela; se não tiver, leva para a página do primeiro corredor aberto. */
  const LUGARES = [
    { nome: 'Como eu atendo', id: 'atendo' },
    { nome: 'Como pedir', id: 'pedir' },
    { nome: 'Dúvidas', id: 'duvidas' },
  ];

  /* ---------- endereços: valem na raiz, dentro de pasta e em prévia ---------- */
  const eu = document.currentScript || document.querySelector('script[src$="menu.js"]');
  const raiz = new URL('.', eu.src);
  /* Onde a pasta não abre sozinha a página (prévia, arquivo solto), o link leva o index.html escrito */
  const indice = eu.dataset.index != null || /\/index\.html?$/.test(location.pathname) ? 'index.html' : '';
  const url = p => new URL(p, raiz).href + (p === '' || p.endsWith('/') ? indice : '');
  const semIndice = p => p.replace(/index\.html?$/, '');
  const aqui = u => { const a = new URL(u); return a.origin === location.origin && semIndice(a.pathname) === semIndice(location.pathname); };
  const inicio = url(''), noInicio = aqui(inicio);
  const abertos = CORREDORES.filter(c => c.url), breve = CORREDORES.filter(c => !c.url).map(c => c.nome);
  const casa = abertos.length ? url(abertos[0].url) : inicio;
  const emBreve = !breve.length ? '' : 'Em breve: ' + (breve.length > 3 ? breve.slice(0, 3).join(', ') + ' e mais' : breve.join(', ').replace(/, ([^,]*)$/, ' e $1'));

  const I_SETA = '<svg class="vfm-seta" viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  /* o robô da marca, em SVG: o desenho oficial. Só os braços mudam de pose e de comprimento. */
  const CABECA = '<path d="M93.16 57.97V37.72L109.87 21.01" stroke="#F4F7FB" stroke-width="10.63" stroke-linejoin="round"/><path fill="#F4F7FB" fill-rule="evenodd" d="M64.56 56.96H121.77A29.11 29.11 0 0 1 150.89 86.08V127.85A29.11 29.11 0 0 1 121.77 156.96H64.56A29.11 29.11 0 0 1 35.44 127.85V86.08A29.11 29.11 0 0 1 64.56 56.96ZM69.87 77.97H116.46A17.22 17.22 0 0 1 133.67 95.19V118.73A17.22 17.22 0 0 1 116.46 135.95H69.87A17.22 17.22 0 0 1 52.66 118.73V95.19A17.22 17.22 0 0 1 69.87 77.97Z"/><g stroke="#5B93FF"><circle cx="116.96" cy="13.67" r="9.62" stroke-width="8.1"/><g class="vfm-olhos"><circle cx="77.72" cy="106.84" r="10.82" stroke-width="8.23"/><circle cx="108.61" cy="106.84" r="10.82" stroke-width="8.23"/></g></g>';
  const MAO = (x, y = 106.84) => `<circle cx="${x}" cy="${y}" r="8.23" stroke="#5B93FF" stroke-width="6.84" fill="#0B1F33"/>`;
  /* no botão: o braço direito sai da cabeça, sobe em diagonal de 45 graus (como a antena) e segura a palavra Menu pelo meio */
  const ROBO_BOTAO = `<svg class="vfm-robo" viewBox="0 0 197 160" aria-hidden="true" fill="none"><path d="M35.95 106.84H21.77M148 106.84H158.4L185.24 80" stroke="#F4F7FB" stroke-width="9.62" stroke-linejoin="round"/>${CABECA}${MAO(11.65)}<circle class="vfm-onda" cx="185.24" cy="80" r="12" stroke="#5B93FF" stroke-width="7"/><g class="vfm-mao">${MAO(185.24, 80)}</g></svg>`;
  /* na gaveta: o braço esquerdo vira o trilho que desce pela lista */
  const ROBO_GAVETA = `<svg class="vfm-robo" viewBox="0 0 186 160" aria-hidden="true" fill="none"><path d="M35.95 106.84H21.77M150.4 106.84H164.6" stroke="#F4F7FB" stroke-width="9.62"/>${CABECA}<path d="M11.65 119V190" stroke="#5B93FF" stroke-width="7.5"/>${MAO(11.65)}${MAO(174.72)}</svg>`;
  /* cada destino é um nó do trilho (classe vfm-no); o nó da página aberta é o cheio (vfm-aqui) */
  const item = (nome, href, extra = '') => {
    const atual = aqui(href) && !href.includes('#');
    return `<li class="vfm-no${atual ? ' vfm-aqui' : ''}"><a class="vfm-item" href="${href}"${atual ? ' aria-current="page"' : ''}${extra}>${nome}</a></li>`;
  };

  /* ---------- aparência: as cores e a letra do site ---------- */
  const css = `
:target,a,button,input,select,textarea,summary,[tabindex]{scroll-margin-top:65px}
.vfm-topo a,.vfm-topo button,.vfm-menu a,.vfm-menu button,dialog a,dialog button,dialog [tabindex]{scroll-margin-top:0}
@media(hover:none){html.vfm-trava{overflow:hidden}}
.vfm-topo{position:sticky;top:0;z-index:20;background:#0B1F33;color:#fff;font-family:Sora,"Avenir Next",system-ui,sans-serif}
.vfm-topo.vfm-rolou{box-shadow:0 1px 0 #1C3550}
.vfm-topo>div{display:flex;align-items:center;gap:8px;max-width:1160px;margin-left:auto;margin-right:auto;padding:5px 12px 5px 8px}
.vfm-botao{flex:none;display:inline-flex;align-items:center;gap:4px;min-height:46px;margin:0;padding:0 14px 0 4px;border-radius:14px;border:2px solid #2C4A68;background:#12304D;color:#fff;font:700 17px/1 Sora,"Avenir Next",system-ui,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s}
.vfm-botao:active{transform:scale(.97)}
.vfm-botao:focus-visible{outline-offset:1px;border-radius:14px}
.vfm-botao .vfm-robo{flex:none;overflow:visible;width:49.25px;height:40px}
.vfm-botao .vfm-olhos{transform:translateX(6px)}
.vfm-mao{transition:transform .12s}
.vfm-botao:active .vfm-mao{transform:translate(-8px,8px)}
.vfm-onda{opacity:0;transform-box:fill-box;transform-origin:center}
.vfm-vaga{display:flex;align-items:center;justify-content:flex-end;gap:8px;margin-left:auto}
.vfm-extra{flex:none;display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:6px 12px;border-radius:13px;border:2px solid #2C4A68;background:transparent;color:#fff;font:600 15px/1 Sora,"Avenir Next",system-ui,sans-serif;text-decoration:none;cursor:pointer}
.vfm-menu{--rx:10px;position:fixed;z-index:40;top:0;bottom:0;left:0;width:min(90vw,360px);display:flex;flex-direction:column;gap:14px;padding:12px 14px calc(18px + env(safe-area-inset-bottom,0px));background:#0B1F33;color:#fff;font-family:Sora,"Avenir Next",system-ui,sans-serif;overflow:hidden;transform:translateX(-102%);visibility:hidden;transition:transform .25s,visibility 0s .25s}
.vfm-menu.vfm-aberto{transform:none;visibility:visible;box-shadow:0 0 40px rgba(0,0,0,.5);transition:transform .25s,visibility 0s}
.vfm-cab{flex:none;display:flex;align-items:center;gap:8px}
.vfm-cab .vfm-robo{flex:none;margin-left:.84px;width:74.4px;height:64px;overflow:visible}
.vfm-cab .vfm-olhos{transition:transform .2s .15s}
.vfm-aberto .vfm-cab .vfm-olhos{transform:translate(-4px,5px)}
.vfm-quem{flex:1 1 auto;margin:0;font-size:17px;font-weight:600;line-height:1.25}
.vfm-fechar{-webkit-tap-highlight-color:transparent;flex:none;width:44px;height:44px;margin:0;padding:0;border-radius:13px;border:2px solid #2C4A68;background:transparent;color:#fff;font:400 22px/1 Sora,"Avenir Next",system-ui,sans-serif;cursor:pointer}
.vfm-lista,.vfm-lista ul{list-style:none;display:grid;gap:2px;margin:0;padding:0}
.vfm-lista{flex:0 1 auto;min-height:0;align-content:start;margin:-6px;padding:6px 6px 6px 24px;overflow-y:auto;overscroll-behavior:contain;
 background:linear-gradient(#5B93FF,#5B93FF) var(--rx) 0/3px calc(100% - 30px) no-repeat local}
.vfm-lista li.vfm-no{position:relative}
.vfm-lista li.vfm-no::before{content:"";box-sizing:border-box;position:absolute;left:calc(var(--rx) - 28.5px);top:calc(50% - 6px);width:12px;height:12px;border-radius:50%;border:3px solid #5B93FF;background:#0B1F33;transform:scale(0)}
.vfm-servicos li.vfm-no::before{left:calc(var(--rx) - 32.5px)}
.vfm-lista li.vfm-aqui::before{background:#5B93FF}
.vfm-aberto .vfm-lista li.vfm-no::before{transform:none;transition:transform .18s .17s}
.vfm-aberto .vfm-lista>li:nth-child(1)::before{transition-delay:.12s}
.vfm-aberto .vfm-lista>li:nth-child(4)::before{transition-delay:.22s}
.vfm-aberto .vfm-lista>li:nth-child(5)::before{transition-delay:.27s}
.vfm-aberto .vfm-lista>li:nth-child(6)::before{transition-delay:.32s}
.vfm-menu p{margin:0}
.vfm-item{display:flex;align-items:center;gap:10px;min-height:48px;padding:8px 10px;border-radius:12px;color:#fff;font-size:16px;font-weight:600;line-height:1.25;text-decoration:none}
.vfm-item[aria-current]{background:#12304D}
@media(hover:hover){.vfm-item:hover{background:#12304D}}
.vfm-fechar:focus-visible{outline-offset:1px;border-radius:13px}
.vfm-item:focus-visible{outline-offset:-3px;border-radius:12px}
.vfm-titulo{padding:12px 10px 2px;font-size:13px;font-weight:700;line-height:1.3;letter-spacing:.02em;color:#5B93FF}
.vfm-breve{padding:2px 0 8px 8px;font-size:13px;font-weight:500;line-height:1.4;letter-spacing:-.5px;color:#9DB0C5}
.vfm-servicos{margin:8px 0;padding:4px 3px 6px;border:1px solid #1C3550;border-radius:16px}
.vfm-servicos .vfm-titulo{padding-top:10px}
.vfm-ponto{flex:none;width:10px;height:10px;border-radius:50%;background:#5B93FF}
.vfm-ponto.vfm-verde{background:#25D366}
.vfm-seta{flex:none;width:12px;height:12px;margin-left:auto;color:#9DB0C5}
.vfm-sep{height:1px;margin:6px 0;background:#1C3550}
.vfm-fundo{position:fixed;z-index:30;top:0;right:0;bottom:0;left:0;background:rgba(7,22,38,.6);touch-action:none;visibility:hidden;opacity:0;transition:opacity .25s,visibility 0s .25s}
.vfm-fundo.vfm-sim{visibility:visible;opacity:1;transition:opacity .25s,visibility 0s}
@media(min-width:860px){.vfm-topo>div{padding:5px 20px}}
@media(max-width:379px){.vfm-breve{font-size:12px}}
@media(max-width:389px){.vfm-quem{font-size:16px}}
@media(max-height:480px){
 .vfm-menu{--rx:8px;gap:8px}
 .vfm-cab .vfm-robo{width:55.8px;height:48px;margin-left:0}
}
@media(prefers-reduced-motion:no-preference){
 .vfm-oi .vfm-onda{animation:vfm-onda 1.1s 1.2s ease-out}
 @keyframes vfm-onda{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(2.6)}}
}
@media(prefers-reduced-motion:reduce){.vfm-menu,.vfm-menu.vfm-aberto,.vfm-fundo,.vfm-fundo.vfm-sim,.vfm-botao,.vfm-mao,.vfm-lista li::before,.vfm-olhos{transition:none!important}}
@media print{.vfm-topo,.vfm-menu,.vfm-fundo{display:none!important}}
@media(forced-colors:active){.vfm-topo,.vfm-menu,.vfm-fundo{forced-color-adjust:none}}`;

  /* ---------- a barra do alto e o menu lateral ---------- */
  const botao = `<button type="button" class="vfm-botao" id="vfm-botao" aria-expanded="false" aria-controls="vfm-menu">${ROBO_BOTAO}Menu</button>`;
  const corredores = abertos.map(c => item(`<span class="vfm-ponto${c.nome === 'WhatsApp' ? ' vfm-verde' : ''}"></span>${c.nome}${I_SETA}`, url(c.url))).join('');
  const html = `
<div class="vfm-topo"><div>${botao}<div class="vfm-vaga" id="vfm-vaga"></div></div></div>
<nav class="vfm-menu" id="vfm-menu" aria-label="Menu do site">
 <div class="vfm-cab">${ROBO_GAVETA}<p class="vfm-quem">O que você procura?</p><button type="button" class="vfm-fechar" id="vfm-fechar" aria-label="Fechar o menu">×</button></div>
 <ul class="vfm-lista">
  ${item('Início', inicio, ' data-inicio')}
  <li class="vfm-servicos"><p class="vfm-titulo" id="vfm-servicos">Serviços</p><ul aria-labelledby="vfm-servicos">${corredores}</ul>${emBreve ? `<p class="vfm-breve">${emBreve}</p>` : ''}</li>
  <li class="vfm-sep" aria-hidden="true"></li>
  ${LUGARES.map(l => item(l.nome, casa + '#' + l.id, ` data-lugar="${l.id}"`)).join('')}
 </ul>
</nav>
<div class="vfm-fundo" id="vfm-fundo"></div>`;

  document.head.insertAdjacentHTML('beforeend', '<style>' + css + '</style>');
  eu.insertAdjacentHTML('afterend', html);

  /* ---------- ganchos de aparência: a linha da barra ao rolar e o aviso do robô (não mexem na lógica) ---------- */
  const topo = document.querySelector('.vfm-topo'), robo = document.getElementById('vfm-botao');
  const rolou = () => topo.classList.toggle('vfm-rolou', scrollY > 4);
  addEventListener('scroll', rolou, { passive: true }); rolou();
  /* o aviso: uma vez por visita ao site, não a cada página */
  try { if (!sessionStorage.vfmOi) { sessionStorage.vfmOi = 1; robo.classList.add('vfm-oi'); setTimeout(() => robo.classList.remove('vfm-oi'), 2600); } } catch (e) {}

  /* ---------- abrir e fechar ---------- */
  const $ = id => document.getElementById(id);
  const menu = $('vfm-menu'), bm = $('vfm-botao'), fundo = $('vfm-fundo');
  function abre(sim, foco = true) {
    menu.classList.toggle('vfm-aberto', sim);
    fundo.classList.toggle('vfm-sim', sim);
    bm.setAttribute('aria-expanded', sim);
    document.documentElement.classList.toggle('vfm-trava', sim);
    /* com o menu aberto, o resto da página fica fora do alcance do teclado e do leitor de tela */
    for (const e of document.body.children) if (e !== menu && e !== fundo) e.inert = sim;
    if (foco) (sim ? $('vfm-fechar') : bm).focus({ preventScroll: true });
  }
  /* Toque duplo: o menu abre ou fecha no primeiro toque, e o segundo cai no mesmo ponto da tela, já em cima
     de outra coisa (o × do menu recém-aberto, o botão Menu de novo, um link da página que estava embaixo).
     Por meio segundo, esse segundo toque no mesmo ponto não conta. */
  let toque = null;
  const marcaToque = e => { toque = e.detail ? { x: e.clientX, y: e.clientY, t: e.timeStamp } : null; };
  addEventListener('click', e => {
    if (toque && e.detail && e.timeStamp - toque.t < 500
      && Math.abs(e.clientX - toque.x) < 24 && Math.abs(e.clientY - toque.y) < 24) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  /* uma tecla no meio (Esc, por exemplo) mostra que não era toque duplo */
  addEventListener('keydown', () => { toque = null; }, true);
  bm.onclick = e => { marcaToque(e); abre(true); };
  $('vfm-fechar').onclick = fundo.onclick = e => { marcaToque(e); abre(false); };
  /* Enquanto só um corredor está aberto, tocar no título "Serviços" vale como tocar na linha dele */
  if (abertos.length === 1) { const t = $('vfm-servicos'); t.style.cursor = 'pointer'; t.onclick = e => { menu.querySelector('.vfm-servicos a').click(); marcaToque(e); }; }
  document.addEventListener('keydown', e => {
    if (!menu.classList.contains('vfm-aberto')) return;
    if (e.key === 'Escape') return abre(false);
    if (e.key === 'Tab') {
      const f = [...menu.querySelectorAll('a[href],button')], a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  /* No computador, a roda do mouse em cima do menu aberto não rola a página que ficou atrás.
     Só a lista do menu rola, quando ela não cabe na tela. */
  for (const el of [menu, fundo]) el.addEventListener('wheel', e => {
    const l = e.target.closest('.vfm-lista');
    if (!e.ctrlKey && !(l && l.scrollHeight > l.clientHeight)) e.preventDefault();
  }, { passive: false });
  /* voltar pelo navegador para uma página que ficou com o menu aberto: ele volta fechado */
  addEventListener('pageshow', e => { if (e.persisted) abre(false, false); });

  /* ---------- os links ---------- */
  /* Lugar que existe na página aberta: o link fica nela */
  const ficaAqui = () => menu.querySelectorAll('[data-lugar]').forEach(a => { if ($(a.dataset.lugar)) a.setAttribute('href', '#' + a.dataset.lugar); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ficaAqui); else ficaAqui();

  document.addEventListener('click', e => {
    const a = e.target.closest('.vfm-menu a, .vfm-topo a');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (menu.contains(a)) { marcaToque(e); abre(false); }
    const mesma = aqui(a.href);
    /* já está nesta página: sobe para o começo, sem carregar de novo */
    if (mesma && !a.hash) { e.preventDefault(); scrollTo(0, 0); }
    /* um lugar desta página: a página pode cuidar dele sozinha (abrir uma janela, por exemplo); aí o link não anda */
    else if (mesma && a.dataset.lugar && !document.dispatchEvent(new CustomEvent('vfm-lugar', { detail: a.dataset.lugar, cancelable: true }))) e.preventDefault();
  });
})();
