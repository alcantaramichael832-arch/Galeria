const grid= document.getElementById('grid');
fetch('https://hp-api.onrender.com/api/characters')
.then(r=>r.json())
.then(d => {
document.getElementById("loading").remove();
d.filter (p => p.image).forEach(p=> {
    const card=document.createElement('div')
    card.className = 'card'
    card.innerHTML =`
    <div class="portraint"><img src="${p.image}"> alt="${p.name}"></div>
    <div class="name">${p.name}</div>
    <div class="name">${p.house || "sin casa"}</div>
    <div class="name">${p.actor}</div>
     <div class="name">${p.alive}</div>`;
     grid.append(card);
})
})
