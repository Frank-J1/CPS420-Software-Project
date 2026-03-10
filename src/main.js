stuff = [
    {name: "new", tickets: ["ticket", "ticket", "ticket", "ticket"]},
    {name: "In Progress", tickets: ["ticket"]},
    {name: "Another one", tickets: ["ticket", "ticket", "ticket"]},
    {name: "Done", tickets: ["ticket", "ticket", "ticket"]},
]

function ticket(ticket) {
    const t = document.createElement('div');
    t.className = 'ticket';
    t.innerHTML = ticket;
    return t;
}

function category(category) {
    const c = document.createElement('div');
    c.className = 'category-container';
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