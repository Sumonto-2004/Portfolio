/* ===== EDIT HERE: add one block per MATLAB project ===== */
const matlabProjects=[
  {title:"Project Title 1",course:"MME 208 · Computer Applications",
   desc:"One or two lines: the problem, the method (e.g. finite difference, curve fitting) and the result.",
   tags:["MATLAB","Numerical Methods","Plotting"],
   image:"images/matlab/project-1.png",
   code:"https://github.com/Sumonto-2004/YOUR-REPO/blob/main/matlab/project1.m",
   download:"matlab/project1.m"},
  {title:"Project Title 2",course:"Personal project",
   desc:"Short description of what the script simulates or analyses.",
   tags:["MATLAB","Simulation"],
   image:"images/matlab/project-2.png",
   code:"https://github.com/Sumonto-2004/YOUR-REPO/blob/main/matlab/project2.m",
   download:"matlab/project2.m"}
];
function renderMatlab(){
  const g=document.getElementById('matlab-grid');if(!g)return;
  g.innerHTML=matlabProjects.map(p=>`<article class="m-card">
    <img src="${p.image}" alt="${p.title} output" width="800" height="500" loading="lazy">
    <div class="m-body"><span class="m-meta">${p.course}</span><h3>${p.title}</h3><p>${p.desc}</p>
    <div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div>
    <div class="m-links"><a class="btn sm" href="${p.code}" target="_blank" rel="noopener">View code</a>
    <a class="btn sm ghost" href="${p.download}" download>Download .m</a></div></div></article>`).join('');
}
document.addEventListener('DOMContentLoaded',()=>{
  renderMatlab();
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(s=>io.observe(s));
  const nav=document.getElementById('nav');
  document.getElementById('menu-btn').onclick=()=>nav.classList.toggle('open');
  nav.querySelectorAll('a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
  const links=[...nav.querySelectorAll('a')];
  const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
  document.querySelectorAll('main section[id]').forEach(s=>spy.observe(s));
  const root=document.documentElement,btn=document.getElementById('theme-btn');
  let t=null;try{t=localStorage.getItem('theme')}catch(e){}
  if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
  root.dataset.theme=t;
  btn.onclick=()=>{t=t==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}};
});
