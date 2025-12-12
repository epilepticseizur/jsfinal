const books = JSON.parse(localStorage.getItem("books") || "[]");
const people = JSON.parse(localStorage.getItem("people") || "[]");

const booklist = document.getElementById("booklist");
const peoplelist = document.getElementById("peoplelist");

function add() {
    booklist.innerHTML = "";
    books.forEach(b => {
        booklist.innerHTML += `
            <tr>
                <td>${b.id}</td>
                <td>${b.name}</td>
                <td>${b.author}</td>
                <td>${b.publisher}</td>
                <td>${b.quantity}</td>
            </tr>
        `;
    });

    peoplelist.innerHTML = "";
    people.forEach(p => {
        peoplelist.innerHTML += `
            <tr>
                <td>${p.id}</td>
                <td>${p.name}</td>
                <td>${p.number}</td>
            </tr>
        `;
    });
}

add();
