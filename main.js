document.addEventListener("DOMContentLoaded", function () {
  const STORAGE_KEY = "BOOKSHELF_APPS";
  let books = [];

  const bookForm = document.getElementById("bookForm");
  const incompleteBookList = document.getElementById("incompleteBookList");
  const completeBookList = document.getElementById("completeBookList");

  // ================= LOAD DATA =================
  function loadData() {
    const storedData = localStorage.getItem(STORAGE_KEY);
    if (storedData) {
      books = JSON.parse(storedData);
    }
    renderBooks();
  }

  function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }

  // ================= RENDER =================
  function renderBooks() {
    incompleteBookList.innerHTML = "";
    completeBookList.innerHTML = "";

    for (const book of books) {
      const bookElement = createBookElement(book);

      if (book.isComplete) {
        completeBookList.append(bookElement);
      } else {
        incompleteBookList.append(bookElement);
      }
    }
  }

  // ================= CREATE ELEMENT =================
  function createBookElement(book) {
    const container = document.createElement("div");
    container.setAttribute("data-bookid", book.id);
    container.setAttribute("data-testid", "bookItem");

    container.innerHTML = `
      <h3 data-testid="bookItemTitle">${book.title}</h3>
      <p data-testid="bookItemAuthor">Penulis: ${book.author}</p>
      <p data-testid="bookItemYear">Tahun: ${book.year}</p>
      <div>
        <button data-testid="bookItemIsCompleteButton">
          ${book.isComplete ? "Belum selesai dibaca" : "Selesai dibaca"}
        </button>
        <button data-testid="bookItemDeleteButton">Hapus Buku</button>
      </div>
    `;

    const toggleButton = container.querySelector(
      '[data-testid="bookItemIsCompleteButton"]'
    );

    const deleteButton = container.querySelector(
      '[data-testid="bookItemDeleteButton"]'
    );

    // ===== PINDAH RAK =====
    toggleButton.addEventListener("click", function () {
      book.isComplete = !book.isComplete;
      saveData();
      renderBooks();
    });

    // ===== HAPUS =====
    deleteButton.addEventListener("click", function () {
      books = books.filter((b) => b.id !== book.id);
      saveData();
      renderBooks();
    });

    return container;
  }

  // ================= TAMBAH BUKU =================
  bookForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("bookFormTitle").value;
    const author = document.getElementById("bookFormAuthor").value;
    const year = Number(document.getElementById("bookFormYear").value);
    const isComplete = document.getElementById("bookFormIsComplete").checked;

    const newBook = {
      id: new Date().getTime(),
      title: title,
      author: author,
      year: year,
      isComplete: isComplete,
    };

    books.push(newBook);
    saveData();
    renderBooks();
    bookForm.reset();
  });

  // Jalankan pertama kali
  loadData();
});
