// ==============================
//  BOOK DATA
// ==============================
const books = [
    { id: 1,  title: "Les Nuits Blanches",        author: "Fiodor Dostoïevski", category: "Littérature",       price: "18.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 2,  title: "Crime et Châtiment",        author: "Fiodor Dostoïevski", category: "Littérature",       price: "22.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 3,  title: "Le Joueur",                 author: "Fiodor Dostoïevski", category: "Littérature",       price: "15.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 4,  title: "L'Étranger",                author: "Albert Camus",        category: "Philosophie",       price: "12.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 5,  title: "Le Mythe de Sisyphe",       author: "Albert Camus",        category: "Philosophie",       price: "14.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 6,  title: "1984",                      author: "George Orwell",       category: "Science-fiction",   price: "16.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 7,  title: "La Ferme des Animaux",      author: "George Orwell",       category: "Science-fiction",   price: "11.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 8,  title: "Le Petit Prince",           author: "Antoine de S.Exupéry","category": "Jeunesse",        price: "10.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 9,  title: "Madame Bovary",             author: "Gustave Flaubert",    category: "Classique",         price: "13.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 10, title: "Les Misérables",            author: "Victor Hugo",         category: "Classique",         price: "20.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 11, title: "Notre-Dame de Paris",       author: "Victor Hugo",         category: "Classique",         price: "17.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 12, title: "Le Comte de Monte-Cristo",  author: "Alexandre Dumas",     category: "Aventure",          price: "24.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 13, title: "Les Trois Mousquetaires",   author: "Alexandre Dumas",     category: "Aventure",          price: "19.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 14, title: "Dune",                      author: "Frank Herbert",       category: "Science-fiction",   price: "21.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 15, title: "Fondation",                 author: "Isaac Asimov",        category: "Science-fiction",   price: "18.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 16, title: "Le Seigneur des Anneaux",   author: "J.R.R. Tolkien",      category: "Fantastique",       price: "28.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 17, title: "Harry Potter I",            author: "J.K. Rowling",        category: "Fantastique",       price: "15.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 18, title: "Le Nom de la Rose",         author: "Umberto Eco",         category: "Histoire",          price: "20.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 19, title: "L'Alchimiste",              author: "Paulo Coelho",        category: "Développement",     price: "13.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
    { id: 20, title: "Sapiens",                   author: "Yuval Noah Harari",   category: "Histoire",          price: "25.00",  cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Book" },
];


// ==============================
//  CREATE ONE BOOK CARD
// ==============================
function createBookCard(book) {
    // Create the outer div
    const card = document.createElement("div");
    card.classList.add("book-card");

    // Fill it with HTML
    card.innerHTML = `
        <img src="${book.cover}" alt="${book.title}">
        <h3>${book.title}</h3>
        <p class="author">${book.author}</p>
        <p class="price">${book.price} €</p>
    `;

    // When clicked, go to the book page and pass the book id in the URL
    card.addEventListener("click", function() {
        window.location.href = "PageLivre.html?id=" + book.id;
    });
    
    return card;
}


// ==============================
//  DISPLAY BOOKS IN THE GRID
// ==============================
function displayBooks(bookList) {
    const grid = document.getElementById("booksGrid");
    grid.innerHTML = ""; // clear current cards

    if (bookList.length === 0) {
        grid.innerHTML = "<p style='color:gold; padding:40px;'>Aucun livre trouvé.</p>";
        return;
    }

    bookList.forEach(function(book) {
        const card = createBookCard(book);
        grid.appendChild(card);
    });
}


// ==============================
//  SEARCH FUNCTIONALITY
// ==============================
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {
    const query = searchInput.value.toLowerCase();

    const filtered = books.filter(function(book) {
        return (
            book.title.toLowerCase().includes(query) ||
            book.author.toLowerCase().includes(query) ||
            book.category.toLowerCase().includes(query)
        );
    });

    displayBooks(filtered);
});


// ==============================
//  START: show all books on load
// ==============================
displayBooks(books);