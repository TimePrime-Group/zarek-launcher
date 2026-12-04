const theme=document.querySelector('#theme'),system=matchMedia('(prefers-color-scheme: light)');
try{theme.value=localStorage.getItem('zarek-theme')||'auto'}catch{}
function apply(){document.documentElement.dataset.theme=theme.value==='auto'?(system.matches?'light':'dark'):theme.value}
theme.onchange=()=>{apply();try{localStorage.setItem('zarek-theme',theme.value)}catch{}};system.addEventListener('change',apply);apply();
fetch('https://api.github.com/repos/TimePrime-Group/zarek-launcher/releases/latest').then(r=>r.ok?r.json():Promise.reject()).then(r=>{document.querySelector('#release').textContent='Version stable '+r.tag_name+' · '+new Date(r.published_at).toLocaleDateString('fr-FR')}).catch(()=>{});
fetch('CHANGELOG.md').then(r=>r.ok?r.text():Promise.reject()).then(md=>{let items=md.split(/\r?\n/).filter(s=>s.startsWith('- '));document.querySelector('#notes').replaceChildren(...items.map(s=>Object.assign(document.createElement('span'),{textContent:s.slice(2),className:'note'})))}).catch(()=>{});
