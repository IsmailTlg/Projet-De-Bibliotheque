//Les donnes des Livres : ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
const books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", category: "Classic", language: "English", price: "180.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Gatsby" },
    { id: 2, title: "1984", author: "George Orwell", category: "Dystopian", language: "English", price: "16.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=1984" },
    { id: 3, title: "To Kill a Mockingbird", author: "Harper Lee", category: "Classic", language: "English", price: "170.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Mockingbird" },
    { id: 4, title: "Harry Potter and the Philosopher's Stone", author: "J.K. Rowling", category: "Fantasy", language: "English", price: "200.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Harry+Potter" },
    { id: 5, title: "The Hobbit", author: "J.R.R. Tolkien", category: "Fantasy", language: "English", price: "190.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Hobbit" },
    { id: 6, title: "Le Petit Prince", author: "Antoine de Saint-Exupéry", category: "Children", language: "French", price: "120.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Petit+Prince" },
    { id: 7, title: "Les Misérables", author: "Victor Hugo", category: "Classic", language: "French", price: "240.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Les+Miserables" },
    { id: 8, title: "L'Étranger", author: "Albert Camus", category: "Philosophy", language: "French", price: "140.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=LEtranger" },
    { id: 9, title: "Notre-Dame de Paris", author: "Victor Hugo", category: "Historical", language: "French", price: "180.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Notre+Dame" },
    { id: 10, title: "Crime and Punishment", author: "Fyodor Dostoevsky", category: "Psychological", language: "Russian", price: "220.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Crime+Punishment" },
    { id: 11, title: "The Brothers Karamazov", author: "Fyodor Dostoevsky", category: "Philosophy", language: "Russian", price: "250.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Karamazov" },
    { id: 12, title: "Dune", author: "Frank Herbert", category: "Science Fiction", language: "English", price: "230.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Dune" },
    { id: 13, title: "The Alchemist", author: "Paulo Coelho", category: "Adventure", language: "Portuguese", price: "150.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Alchemist" },
    { id: 14, title: "Sapiens", author: "Yuval Noah Harari", category: "History", language: "English", price: "270.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Sapiens" },
    { id: 15, title: "Atomic Habits", author: "James Clear", category: "Self Help", language: "English", price: "180.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Atomic+Habits" },
    { id: 16, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", category: "Finance", language: "English", price: "160.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Rich+Dad" },
    { id: 17, title: "ألف ليلة وليلة", author: "Anonymous", category: "Folklore", language: "Arabic", price: "210.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=1001+Nights" },
    { id: 18, title: "رجال في الشمس", author: "Ghassan Kanafani", category: "Drama", language: "Arabic", price: "130.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Kanafani" },
    { id: 19, title: "موسم الهجرة إلى الشمال", author: "Tayeb Salih", category: "Literature", language: "Arabic", price: "170.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Tayeb+Salih" },
    { id: 20, title: "The Da Vinci Code", author: "Dan Brown", category: "Thriller", language: "English", price: "190.00", cover: "https://placehold.co/150x200/1e1e1e/d4af37?text=Da+Vinci" }
];
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//cette fonction creer une carte pour un seul livre
function CardBuilder(book){
    let card = document.createElement('div');
    card.classList.add("card");
    card.innerHTML = `
    <img src=${books.cover}>
    <h3>${books.title}</h3>
    <h4><i>by ${books.author}</i><br>prix: ${books.price}DH</h4>
    `
    card.addEventListener("click", function(){
        window.location.href="pageLivre.html?id=" + book.id;
    })
    return card;
}
//cette fonction va afficher les livres 
function cardsDisplay(booksList){
    display = document.getElementById("BooksPlace");
    display.innerHTML="";
    if(booksNumber === 0){
        display.innerHTML = `<h2 style=" color: gold; text-align: center;"><b>There is no result for your Search!</b></h2>`
        return;
    }
    for(let i = 0; i<booksList.length; i++){
        const card = CardBuilder(booksList[i]);
        display.appendChild(card); //???? ach hadi
    }
}