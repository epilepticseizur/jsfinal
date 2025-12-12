let books = JSON.parse(localStorage.getItem("books") || "[]");
let id = books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1;

const name = document.getElementById("name");
const author = document.getElementById("author");
const publisher = document.getElementById("publisher");
const quantity = document.getElementById("quantity");
const list = document.getElementById("list");
add()

document.getElementById("addBtn").onclick = () => {
    if (!name.value) {
        alert("заповніть назву книги");
        return;
    }
    if (!author.value) {
        alert("заповніть автора");
        return;
    }
    if (!publisher.value) {
        alert("заповніть видавництво");
        return;
    }
    if (!quantity.value) {
        alert("заповніть кількість екземплярів");
        return;
    }

    books.push({
        id: id++,
        name: name.value,
        author: author.value,
        publisher: publisher.value,
        quantity: quantity.value
    });

    name.value = "";
    author.value = "";
    publisher.value = "";
    quantity.value = "";

    add();
};

function add() {
    const search = document.getElementById("search").value;
    const sort = document.getElementById("sort").value;

    let filtered = books.filter(b =>
        b.name.includes(search) ||
        b.author.includes(search) ||
        b.publisher.includes(search)
    );

        filtered.sort((a, b) => {
        if(sort === "po") return a.name > b.name ? 1 : -1;
        if(sort === "nepo") return a.name < b.name ? 1 : -1;
        if(sort === "quantity") return Number(b.quantity) - Number(a.quantity);
        if(sort === "nequantity") return Number(a.quantity) - Number(b.quantity);
    });

    list.innerHTML = "";

    filtered.forEach(b => {
        list.innerHTML += `
            <tr>
                <td>${b.id}</td>
                <td>${b.name}</td>
                <td>${b.author}</td>
                <td>${b.publisher}</td>
                <td>${b.quantity}</td>
                <td>
                    <button class="edit" onclick="edit(${b.id})">Редагувати</button>
                    <button class="delete" onclick="deleteBook(${b.id})">Видалити</button>
                </td>
            </tr>
        `;
    });
    localStorage.setItem("books", JSON.stringify(books));
}

function deleteBook(Id) {
    books = books.filter(b => b.id !== Id);
    add();
    localStorage.setItem("books", JSON.stringify(books));
}

function edit(Id) {
    const b = books.find(x => x.id === Id);
    const newName = prompt("Нова назва", b.name);
    const newAuthor = prompt("Новий автор", b.author);
    const newPublisher = prompt("Нове видавництво", b.publisher);
    const newQuantity = prompt("Нова кількість", b.quantity);
    if (newName) b.name = newName;
    if (newAuthor) b.author = newAuthor;
    if (newPublisher) b.publisher = newPublisher;
    if (newQuantity) b.quantity = newQuantity;
    add();
    localStorage.setItem("books", JSON.stringify(books));
}

document.getElementById("search").oninput = add;
document.getElementById("sort").onchange = add;
