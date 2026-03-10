stuff = [
    {name: "New", c:"#7CFF8D", tickets: ["Bug", "Bug", "Bug", "Bug"]},
    {name: "In Progress", c:"#FFE67C", tickets: ["Bug"]},
    {name: "Another one", c:"#FF7CEE", tickets: ["Bug", "Bug", "Bug"]},
    {name: "Done", c:"#7CE1FF", tickets: ["Bug", "Bug", "Bug"]},
]

function ticket(ticket) {
    const t = document.createElement('div');
    t.className = 'ticket';
    t.innerHTML = ticket;
    return t;
}

function category(category) {
    const c = document.createElement('div');
    const he = document.createElement('div');
    const h = document.createElement('p');
    const n = document.createElement('p');
    c.className = 'category-container';
    h.innerHTML = category.name;
    n.innerHTML = category.tickets.length;
    n.className = 'tc';
    he.className = 'category-head';
    he.style.backgroundColor = category.c;
    he.appendChild(h); he.appendChild(n); c.appendChild(he);
    for(const tick of category.tickets) {
        c.appendChild(ticket(tick));
    }
    return c;
}

function gen(data) {
    const con = document.querySelector('.full-container');
    con.innerHTML = '';
    for(const categ of data) {
        con.appendChild(category(categ));
    }
}
gen(stuff);