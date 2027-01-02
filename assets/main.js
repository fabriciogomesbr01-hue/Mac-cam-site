
// Número comercial a confirmar pela empresa (formato: 55 + DDD + número)
const WHATSAPP = "5527997029114";
document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
const menuBtn=document.querySelector('.menu-btn'),mainNav=document.querySelector('nav.main');
if(menuBtn){menuBtn.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',open);menuBtn.textContent=open?'✕':'☰';});
mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mainNav.classList.remove('open');menuBtn.textContent='☰';}));}
document.querySelectorAll('.tab').forEach(tab=>{tab.addEventListener('click',()=>{
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.seg-panel').forEach(p=>p.classList.remove('active'));
  tab.classList.add('active');document.getElementById('seg-'+tab.dataset.seg).classList.add('active');});});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);
  const end=+e.target.dataset.count;let n=0;
  const tick=()=>{n+=Math.max(1,Math.round(end/28));if(n>=end)n=end;e.target.textContent=n;if(n<end)requestAnimationFrame(tick)};tick();}),{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));
const tipoPorPagina={'manutencao-predial.html':'Manutenção predial programada','construcao-comercial.html':'Construção comercial nova','reforma-comercial.html':'Reforma / retrofit comercial'};
const tipoSel=document.getElementById('f-tipo');
if(tipoSel){const padrao=tipoPorPagina[location.pathname.split('/').pop()];if(padrao)tipoSel.value=padrao;}
const form=document.getElementById('quote-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();
  const v=id=>document.getElementById(id).value.trim();
  const linhas=['Olá, MAC CAM! Quero um orçamento.','Nome: '+v('f-nome'),
    v('f-empresa')?'Empresa/condomínio: '+v('f-empresa'):'','Tipo de obra: '+v('f-tipo'),
    'Cidade: '+v('f-cidade'),v('f-metragem')?'Metragem aproximada: '+v('f-metragem'):'',
    'Prazo: '+v('f-prazo'),v('f-msg')?'Detalhes: '+v('f-msg'):''].filter(Boolean).join('\n');
  window.open((WHATSAPP?'https://wa.me/'+WHATSAPP:'https://wa.me/')+'?text='+encodeURIComponent(linhas),'_blank');});}
