let currentPage = 1;
const limit = 3;
let totalPages = 1;

document.getElementById("themeToggle").addEventListener("click", () => {
    const body = document.body;
    body.classList.toggle("dark");
    body.classList.toggle("light");

    const btn = document.getElementById("themeToggle");
    btn.innerText = body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
});

const updatePaginationButtons = () => {
    document.getElementById("prevBtn").disabled = currentPage <= 1;
    document.getElementById("nextBtn").disabled = currentPage >= totalPages;
};

const loadBooks = async () => {
    const response = await fetch(`/api/books?page=${currentPage}&limit=${limit}`);
    const data = await response.json();

    const booksList = document.getElementById("booksList");
    booksList.innerHTML = "";

    data.books.forEach(book => {
        const item = document.createElement("div");
        item.className = "list-group-item list-group-item-action";

        item.innerHTML = `
            ${book.title} — ${book.author} (${book.year})
            <span>
                <button class="btn btn-sm btn-warning" onclick="editBook('${book._id}', '${book.title}', '${book.author}', ${book.year})">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteBook('${book._id}')">Delete</button>
            </span>
        `;
        booksList.appendChild(item);
    });

    totalPages = Math.ceil(data.total / data.limit);
    document.getElementById("pageInfo").innerText = `Page ${data.page} of ${totalPages}`;
    updatePaginationButtons();
};

document.getElementById("bookForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const year = document.getElementById("year").value;

    await fetch("/api/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, author, year })
    });

    e.target.reset();
    loadBooks();
});

const deleteBook = async (id) => {
    await fetch(`/api/books/${id}`, { method: "DELETE" });
    if (currentPage > 1 && currentPage === totalPages) currentPage--;
    loadBooks();
};

const editBook = async (id, oldTitle, oldAuthor, oldYear) => {
    const title = prompt("New Title:", oldTitle);
    const author = prompt("New Author:", oldAuthor);
    const year = prompt("New Year:", oldYear);
    if (!title || !author || !year) return;

    await fetch(`/api/books/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, author, year })
    });
    loadBooks();
};

window.nextPage = () => { if (currentPage < totalPages) { currentPage++; loadBooks(); } };
window.prevPage = () => { if (currentPage > 1) { currentPage--; loadBooks(); } };

loadBooks();