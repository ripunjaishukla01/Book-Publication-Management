const AUTH_URL = "http://localhost:8081/api/auth";
const BOOK_URL = "http://localhost:8081/api/books";

/* =========================
   AUTH
========================= */

function registerUser() {
    const registerMsg = document.getElementById("registerMsg");

    const data = {
        fullName: document.getElementById("regName")?.value.trim(),
        email: document.getElementById("regEmail")?.value.trim(),
        password: document.getElementById("regPassword")?.value.trim(),
        role: document.getElementById("regRole")?.value
    };

    if (!data.fullName || !data.email || !data.password) {
        if (registerMsg) registerMsg.innerText = "Please fill all fields";
        return;
    }

    fetch(`${AUTH_URL}/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(async (res) => {
        const text = await res.text();
        if (!res.ok) {
            throw new Error(text || "Registration failed");
        }
        return text;
    })
    .then((msg) => {
        if (registerMsg) registerMsg.innerText = msg;

        if (msg.toLowerCase().includes("successful")) {
            setTimeout(() => {
                window.location.href = "login.html";
            }, 1000);
        }
    })
    .catch((err) => {
        if (registerMsg) registerMsg.innerText = err.message;
        console.error("Register error:", err);
    });
}

function login() {
    const loginMsg = document.getElementById("loginMsg");

    const data = {
        email: document.getElementById("loginEmail")?.value.trim(),
        password: document.getElementById("loginPassword")?.value.trim()
    };

    if (!data.email || !data.password) {
        if (loginMsg) loginMsg.innerText = "Please enter email and password";
        return;
    }

    fetch(`${AUTH_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(async (res) => {
        if (!res.ok) {
            const txt = await res.text();
            throw new Error(txt || "Login failed");
        }
        return res.json();
    })
    .then((data) => {
        localStorage.setItem("token", data.token || "");
        localStorage.setItem("role", data.role || "");
        localStorage.setItem("fullName", data.fullName || "");

        if (loginMsg) loginMsg.innerText = "Login successful";

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 800);
    })
    .catch((err) => {
        if (loginMsg) loginMsg.innerText = err.message;
        console.error("Login error:", err);
    });
}

function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}

/* =========================
   DASHBOARD SECTION
========================= */

function showSection(sectionId) {
    const addBookSection = document.getElementById("addBookSection");
    const bookListSection = document.getElementById("bookListSection");

    if (addBookSection) addBookSection.style.display = "none";
    if (bookListSection) bookListSection.style.display = "none";

    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.style.display = "block";
    }
}

/* =========================
   BOOK FUNCTIONS
========================= */

function addBook() {
    const bookMsg = document.getElementById("bookMsg");

    const book = {
        bookName: document.getElementById("bookName")?.value.trim(),
        className: document.getElementById("className")?.value.trim(),
        subjectName: document.getElementById("subjectName")?.value.trim(),
        authorName: document.getElementById("authorName")?.value.trim(),
        publicationName: document.getElementById("publicationName")?.value.trim(),
        price: parseFloat(document.getElementById("price")?.value),
        edition: document.getElementById("edition")?.value.trim(),
        language: document.getElementById("language")?.value.trim(),
        isbnCode: document.getElementById("isbnCode")?.value.trim(),
        stock: parseInt(document.getElementById("stock")?.value),
        description: document.getElementById("description")?.value.trim()
    };

    if (
        !book.bookName ||
        !book.className ||
        !book.subjectName ||
        !book.authorName ||
        !book.publicationName ||
        isNaN(book.price) ||
        isNaN(book.stock)
    ) {
        if (bookMsg) bookMsg.innerText = "Please fill all required fields";
        return;
    }

    fetch(BOOK_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(book)
    })
    .then(async (res) => {
        if (!res.ok) {
            const txt = await res.text();
            throw new Error(txt || "Failed to add book");
        }
        return res.json();
    })
    .then(() => {
        if (bookMsg) bookMsg.innerText = "Book added successfully";
        clearBookForm();
        loadBooks();
        showSection("bookListSection");
    })
    .catch((err) => {
        if (bookMsg) bookMsg.innerText = err.message;
        console.error("Add Book Error:", err);
    });
}

function loadBooks() {
    fetch(BOOK_URL)
    .then(async (res) => {
        if (!res.ok) {
            const txt = await res.text();
            throw new Error(txt || "Failed to load books");
        }
        return res.json();
    })
    .then((data) => {
        displayBooks(data);

        const totalBooks = document.getElementById("totalBooks");
        if (totalBooks) {
            totalBooks.innerText = data.length;
        }
    })
    .catch((err) => {
        console.error("Load Books Error:", err);
    });
}

function displayBooks(books) {
    const body = document.getElementById("bookTableBody");
    if (!body) return;

    body.innerHTML = "";

    if (!books || books.length === 0) {
        body.innerHTML = `
            <tr>
                <td colspan="9">No books found</td>
            </tr>
        `;
        return;
    }

    books.forEach((book) => {
        body.innerHTML += `
            <tr>
                <td>${book.id}</td>
                <td>${book.bookName || ""}</td>
                <td>${book.className || ""}</td>
                <td>${book.subjectName || ""}</td>
                <td>${book.authorName || ""}</td>
                <td>${book.publicationName || ""}</td>
                <td>${book.price || ""}</td>
                <td>${book.stock || ""}</td>
                <td>
                    <button type="button" onclick="goToEditPage(${book.id})">Edit</button>
                    <button type="button" onclick="deleteBook(${book.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function deleteBook(id) {
    if (!confirm("Are you sure you want to delete this book?")) {
        return;
    }

    fetch(`${BOOK_URL}/${id}`, {
        method: "DELETE"
    })
    .then(async (res) => {
        const txt = await res.text();
        if (!res.ok) {
            throw new Error(txt || "Delete failed");
        }
        return txt;
    })
    .then(() => {
        loadBooks();
    })
    .catch((err) => {
        alert(err.message);
        console.error("Delete Error:", err);
    });
}

function searchByName() {
    const searchText = document.getElementById("searchText")?.value.trim();

    if (!searchText) {
        loadBooks();
        return;
    }

    fetch(`${BOOK_URL}/search/name/${encodeURIComponent(searchText)}`)
    .then(async (res) => {
        if (!res.ok) {
            const txt = await res.text();
            throw new Error(txt || "Search failed");
        }
        return res.json();
    })
    .then((data) => {
        displayBooks(data);
    })
    .catch((err) => {
        console.error("Search Error:", err);
    });
}

function goToEditPage(id) {
    window.location.href = `edit-book.html?id=${id}`;
}

function loadBookForEdit() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const bookMsg = document.getElementById("bookMsg");

    if (!id) {
        if (bookMsg) bookMsg.innerText = "Book ID not found";
        return;
    }

    const bookId = document.getElementById("bookId");
    if (bookId) {
        bookId.value = id;
    }

    fetch(`${BOOK_URL}/${id}`)
    .then(async (res) => {
        if (!res.ok) {
            const txt = await res.text();
            throw new Error(txt || "Failed to load book");
        }
        return res.json();
    })
    .then((book) => {
        document.getElementById("bookName").value = book.bookName || "";
        document.getElementById("className").value = book.className || "";
        document.getElementById("subjectName").value = book.subjectName || "";
        document.getElementById("authorName").value = book.authorName || "";
        document.getElementById("publicationName").value = book.publicationName || "";
        document.getElementById("price").value = book.price || "";
        document.getElementById("edition").value = book.edition || "";
        document.getElementById("language").value = book.language || "";
        document.getElementById("isbnCode").value = book.isbnCode || "";
        document.getElementById("stock").value = book.stock || "";
        document.getElementById("description").value = book.description || "";
    })
    .catch((err) => {
        if (bookMsg) bookMsg.innerText = err.message;
        console.error("Load Edit Book Error:", err);
    });
}

function updateBookByPage() {
    const id = document.getElementById("bookId")?.value;
    const bookMsg = document.getElementById("bookMsg");

    const book = {
        bookName: document.getElementById("bookName")?.value.trim(),
        className: document.getElementById("className")?.value.trim(),
        subjectName: document.getElementById("subjectName")?.value.trim(),
        authorName: document.getElementById("authorName")?.value.trim(),
        publicationName: document.getElementById("publicationName")?.value.trim(),
        price: parseFloat(document.getElementById("price")?.value),
        edition: document.getElementById("edition")?.value.trim(),
        language: document.getElementById("language")?.value.trim(),
        isbnCode: document.getElementById("isbnCode")?.value.trim(),
        stock: parseInt(document.getElementById("stock")?.value),
        description: document.getElementById("description")?.value.trim()
    };

    if (!id) {
        if (bookMsg) bookMsg.innerText = "Book ID missing";
        return;
    }

    fetch(`${BOOK_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(book)
    })
    .then(async (res) => {
        if (!res.ok) {
            const txt = await res.text();
            throw new Error(txt || "Update failed");
        }
        return res.json();
    })
    .then(() => {
        if (bookMsg) bookMsg.innerText = "Book updated successfully";
        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);
    })
    .catch((err) => {
        if (bookMsg) bookMsg.innerText = err.message;
        console.error("Update Book Error:", err);
    });
}

function clearBookForm() {
    const ids = [
        "bookName",
        "className",
        "subjectName",
        "authorName",
        "publicationName",
        "price",
        "edition",
        "language",
        "isbnCode",
        "stock",
        "description"
    ];

    ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = "";
    });
}

/* =========================
   PAGE LOAD
========================= */

window.onload = function () {
    const path = window.location.pathname.toLowerCase();

    if (path.includes("dashboard.html")) {
        const name = localStorage.getItem("fullName");
        const welcomeUser = document.getElementById("welcomeUser");

        if (welcomeUser && name) {
            welcomeUser.innerText = "Welcome, " + name;
        }

        showSection("addBookSection");
        loadBooks();
    }

    if (path.includes("edit-book.html")) {
        loadBookForEdit();
    }
};