const books = JSON.parse(localStorage.getItem("books") || "[]");
const people = JSON.parse(localStorage.getItem("people") || "[]");
let cards = JSON.parse(localStorage.getItem("cards") || "[]");
let id = cards.length > 0 ? Math.max(...cards.map(c => c.id)) + 1 : 1;








const bookSelect = document.getElementById("bookSelect");
const personSelect = document.getElementById("personSelect");
const dateInput = document.getElementById("dateInput");
const list = document.getElementById("list");
const addBtn = document.getElementById("addBtn");











function fill() {
    bookSelect.innerHTML = "";
    books.forEach(b => {
        const option = document.createElement("option");
        option.value = b.id;
        option.textContent = b.name;
        bookSelect.appendChild(option);
    });







    personSelect.innerHTML = "";
    people.forEach(p => {
        const option = document.createElement("option");
        option.value = p.id;
        option.textContent = p.name;
        personSelect.appendChild(option);
    });
}










addBtn.onclick = () => {
    const bookId = parseInt(bookSelect.value);
    const personId = parseInt(personSelect.value);
    const date = dateInput.value;
    if (!bookId || !personId || !date) return;
    cards.push({ id: id++, bookId, personId, date });
    dateInput.value = "";
    add();
};








function add() {
    list.innerHTML = "";
    cards.forEach(c => {
        const book = books.find(b => b.id === c.bookId);
        const person = people.find(p => p.id === c.personId);
        list.innerHTML += `
            <tr>
                <td>${c.id}</td>
                <td>${book ? book.name : "-"}</td>
                <td>${person ? person.name : "-"}</td>
                <td>${c.date}</td>
            </tr>
        `;
    });
    localStorage.setItem("cards", JSON.stringify(cards));
}











fill();
add();
