const container=document.querySelector('#counts');container.replaceChildren();
for(const repo of ['zarek-launcher','zarek-client']){
 const card=document.createElement('article');container.append(card);card.textContent=repo+'…';
 (async()=>{const rows=[];for(let page=1;;page++){const r=await fetch('https://api.github.com/repos/TimePrime-Group/'+repo+'/releases?per_page=100&page='+page);if(!r.ok)throw Error();const releases=await r.json();rows.push(...releases.map(x=>[x.tag_name,x.assets.reduce((n,a)=>n+a.download_count,0)]));if(releases.length<100)break;}
 card.replaceChildren();let h=document.createElement('h3');h.textContent=repo+' · '+rows.reduce((n,x)=>n+x[1],0).toLocaleString('fr-FR');card.append(h);
 const max=Math.max(1,...rows.map(x=>x[1]));for(const [version,total] of rows){let line=document.createElement('p'),bar=document.createElement('meter');bar.max=max;bar.value=total;line.append(version+' ',bar,' '+total);card.append(line);}
 })().catch(()=>{card.textContent=repo+' : statistiques momentanément indisponibles.'});
}
