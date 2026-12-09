// TODO: Fetch all books and use filter() to keep only the Fantasy books
const BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

async function libraryExercise() {
    try {
        
        const response = await fetch(BASE_URL);
        const data = await response.json();

        const books = data.books;
        const authors = data.authors;
        const loans = data.loans;

        
        const fantasyBooks = books.filter(book => book.genre === "Fantasy");
        console.log("1. Fantasy Books:", fantasyBooks);

// TODO: Use sort() to order the books by rating, highest first
        const sortedBooks = [...books].sort((a, b) => b.rating - a.rating);
        console.log("2. Sorted Books:", sortedBooks);
// TODO: Use find() to get the first book published before 1950
        const oldBook = books.find(book => book.year < 1950);
        console.log("3. First Book Before 1950:", oldBook);

// TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
        const totalPages = books.reduce((total, book) => total + book.pages, 0);
        const averagePages = (totalPages / books.length).toFixed(1);
        console.log("4. Average Pages:", averagePages);
// TODO: Fetch the authors and add an authorName property to each book using its authorId
        const booksWithAuthors = books.map(book => {
            const author = authors.find(a => a.id === book.authorId);

            return {
                ...book,
                authorName: author ? author.name : "Unknown"
            };
        });

        console.log("5. Books With Authors:", booksWithAuthors);
// TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the title they wrote
        const author = authors.find(a => a.id === 6);

        const authorBooks = books.filter(book => book.authorId === 6);

        console.log("6. Author:", author.name);
        console.log("Books Written:", authorBooks.map(book => book.title));

       // TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed
        const memberLoans = loans.filter(loan => loan.memberId === 1);

        console.log("7. Books Borrowed:", memberLoans.length);

    } catch (error) {
        console.error("Error:", error);
    }
}

libraryExercise();
