// ======================================
// BOOK DATA
// ======================================

let books = [

    {
        id: 1,
        barcode: "100001",
        name: "Python Programming",
        author: "Guido van Rossum",
        category: "Programming",
        issued: false,
        issueDate: "",
        returnDate: ""
    },

    {
        id: 2,
        barcode: "100002",
        name: "C Programming",
        author: "Dennis Ritchie",
        category: "Programming",
        issued: false,
        issueDate: "",
        returnDate: ""
    },

    {
        id: 3,
        barcode: "100003",
        name: "Java Programming",
        author: "James Gosling",
        category: "Programming",
        issued: false,
        issueDate: "",
        returnDate: ""
    },

    {
        id: 4,
        barcode: "100004",
        name: "Data Structures",
        author: "Mark Allen Weiss",
        category: "Computer Science",
        issued: false,
        issueDate: "",
        returnDate: ""
    },

    {
        id: 5,
        barcode: "100005",
        name: "Operating System",
        author: "Abraham Silberschatz",
        category: "Computer Science",
        issued: false,
        issueDate: "",
        returnDate: ""
    },

    {
        id: 6,
        barcode: "100006",
        name: "Wings of Fire",
        author: "Robert",
        category: "Autobiography",
        issued: false,
        issueDate: "",
        returnDate: ""
    }

];


// ======================================
// SELECTED BOOK
// ======================================

let selectedBook = null;


// ======================================
// DISPLAY BOOKS
// ======================================

function displayBooks(bookList = books) {

    const table = document.getElementById("bookTable");

    table.innerHTML = "";

    let currentCategory = "";


    bookList.forEach(book => {

        // Create category heading
        if (book.category !== currentCategory) {

            currentCategory = book.category;

            const categoryRow = document.createElement("tr");

            categoryRow.className = "category-row";

            categoryRow.innerHTML = `
                <td colspan="7">
                    ${book.category}
                </td>
            `;

            table.appendChild(categoryRow);
        }


        // Create book row
        const row = document.createElement("tr");

        row.className = "book-row";

        row.dataset.id = book.id;


        row.innerHTML = `

            <td>${book.category}</td>

            <td>${book.barcode}</td>

            <td>${book.name}</td>

            <td>${book.author}</td>

            <td>
                ${book.issued ? "Yes" : "No"}
            </td>

            <td>
                ${book.issueDate}
            </td>

            <td>
                ${book.returnDate}
            </td>

        `;


        // Select book when clicked

        row.addEventListener("click", function () {

            // Remove previous selection

            document
                .querySelectorAll(".book-row")
                .forEach(r => r.classList.remove("selected"));


            // Select current row

            row.classList.add("selected");


            // Store selected book

            selectedBook = books.find(
                b => b.id === book.id
            );


            showMessage(
                "Selected: " + selectedBook.name
            );

        });


        table.appendChild(row);

    });

}


// ======================================
// SEARCH BOOK
// ======================================

function searchBook() {

    const input =
        document
            .getElementById("searchInput")
            .value
            .trim()
            .toLowerCase();


    if (input === "") {

        showMessage("Please enter a book name.");

        return;
    }


    const foundBook = books.find(

        book =>
            book.name.toLowerCase() === input

    );


    if (foundBook) {

        selectedBook = foundBook;


        // Display only found book

        displayBooks([foundBook]);


        // Find displayed row

        const row =
            document.querySelector(
                `.book-row[data-id="${foundBook.id}"]`
            );


        if (row) {

            row.classList.add("selected");

        }


        showMessage(
            "Book Found: " + foundBook.name
        );

    }

    else {

        showMessage(
            "Book Not Found"
        );

    }

}


// ======================================
// ISSUE BOOK
// ======================================

function issueBook() {

    if (selectedBook === null) {

        showMessage(
            "Please select a book first."
        );

        return;
    }


    if (selectedBook.issued) {

        showMessage(
            "This book is already issued."
        );

        return;
    }


    // Current date

    const issueDate = new Date();


    // Return date = 10 days later

    const returnDate = new Date(issueDate);

    returnDate.setDate(
        returnDate.getDate() + 10
    );


    // Store dates

    selectedBook.issued = true;

    selectedBook.issueDate =
        formatDate(issueDate);

    selectedBook.returnDate =
        formatDate(returnDate);


    showMessage(
        "Book Issued Successfully!"
    );


    // Refresh table

    displayBooks();


    // Select the book again

    selectBookAfterRefresh(selectedBook.id);

}


// ======================================
// RETURN BOOK
// ======================================

function returnBook() {

    if (selectedBook === null) {

        showMessage(
            "Please select a book first."
        );

        return;
    }


    if (!selectedBook.issued) {

        showMessage(
            "This book is not issued."
        );

        return;
    }


    // Return the book

    selectedBook.issued = false;

    selectedBook.issueDate = "";

    selectedBook.returnDate = "";


    showMessage(
        "Book Returned Successfully!"
    );


    // Refresh table

    displayBooks();


    // Select the book again

    selectBookAfterRefresh(selectedBook.id);

}


// ======================================
// FORMAT DATE
// ======================================

function formatDate(date) {

    const day =
        String(date.getDate()).padStart(2, "0");


    const month =
        String(date.getMonth() + 1).padStart(2, "0");


    const year =
        date.getFullYear();


    return `${day}/${month}/${year}`;

}


// ======================================
// SELECT BOOK AFTER REFRESH
// ======================================

function selectBookAfterRefresh(id) {

    const row =
        document.querySelector(
            `.book-row[data-id="${id}"]`
        );


    if (row) {

        row.classList.add("selected");

    }

}


// ======================================
// SHOW ALL BOOKS
// ======================================

function showAllBooks() {

    selectedBook = null;

    document.getElementById("searchInput").value = "";

    displayBooks();

    showMessage(
        "Showing all books."
    );

}


// ======================================
// CLEAR SEARCH
// ======================================

function clearSearch() {

    document.getElementById("searchInput").value = "";

    selectedBook = null;

    displayBooks();

    showMessage("");

}


// ======================================
// MESSAGE
// ======================================

function showMessage(text) {

    document.getElementById("message").textContent = text;

}


// ======================================
// START WEBSITE
// ======================================

displayBooks();