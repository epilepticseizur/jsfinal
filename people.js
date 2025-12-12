let people = JSON.parse(localStorage.getItem("people") || "[]");
let id = people.length > 0 ? Math.max(...people.map(b => b.id)) + 1 : 1;

const name = document.getElementById("name");
const number = document.getElementById("number");
const list = document.getElementById("list");
add()

document.getElementById("addBtn").onclick = () => {
    if (!name.value || !number.value) return;

    people.push({
        id: id++,
        name: name.value,
        number: number.value,
    });

    name.value = "";
    number.value = "";

    add();
};

function add() {
    const search = document.getElementById("search").value;
    const sort = document.getElementById("sort").value;

    let filtered = people.filter(b =>
        b.name.includes(search) ||
        b.number.includes(search)
    );

    filtered.sort((a, b) =>
    sort === "po"
        ? (a.name > b.name ? 1 : -1)
        : (a.name < b.name ? 1 : -1)
);

    list.innerHTML = "";

    filtered.forEach(b => {
        list.innerHTML += `
            <tr>
                <td>${b.id}</td>
                <td>${b.name}</td>
                <td>${b.number}</td>
                <td>
                    <button class="edit" onclick="edit(${b.id})">Редагувати</button>
                    <button class="delete" onclick="deletePeople(${b.id})">Видалити</button>
                </td>
            </tr>
        `;
    });
    localStorage.setItem("people", JSON.stringify(people));
}

function deletePeople(Id) {
    people = people.filter(b => b.id !== Id);
    add();
    localStorage.setItem("people", JSON.stringify(people));
}

function edit(Id) {
    const p = people.find(x => x.id === Id);
    const newName = prompt("Нова назва", p.name);
    const newNumber = prompt("Новий аномер", p.number);
    if (newName) p.name = newName;
    if (newNumber) p.number = newNumber;
    add();
    localStorage.setItem("people", JSON.stringify(people));
}

document.getElementById("search").oninput = add;
document.getElementById("sort").onchange = add;
