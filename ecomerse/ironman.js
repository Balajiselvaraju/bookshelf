document.addEventListener("DOMContentLoaded", function () {
    const bookshelf = document.getElementById("bookshelf");
    const main = document.querySelector("main");
    const header = document.querySelector("header");

    const booksData = [
        {
            "author": "		Warren Ellis",
            "country": "US",
            "imageLink": "https://upload.wikimedia.org/wikipedia/en/7/7c/Iron_Man_Extremis.jpg",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Extremis",
            "pages": 288,
            "title": "Extremis",
            "year": 2005,
            "price": 30.55
        },
        
        {
            "author": "	David Michelinie Bob Layton",
            "country": "US",
            "imageLink": "https://upload.wikimedia.org/wikipedia/en/a/a8/Iron_Man_128.jpg",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Things_Fall_Apart\n",
            "pages": 209,
            "title": "Demon in a Bottle",
            "year": 1979,
            "price": 20.99
        },
        {
            "author": "	Peter David ",
            "country": "US",
            "imageLink": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsWpVhTGEmjnyXvQeqNR3I1crbheCsBwtOBHT2ehaQDhuqE4zB",
            "language": "English",
            "link": "https://www.goodreads.com/book/show/2599400-iron-man",
            "pages": 784,
            "title": "Iron Man",
            "year": 2008,
            "price": 27.66
        },
        {
            "author": "		David Michelinie",
            "country": "US",
            "imageLink": "https://upload.wikimedia.org/wikipedia/en/5/55/Iron_Man_150.jpg",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Doomquest",
            "pages": 700,
            "title": "Doomquest",
            "year":1981,
            "price": 38.21
        },
        {
            "author": "		Stan Lee",
            "country": "US",
            "imageLink": "https://upload.wikimedia.org/wikipedia/en/4/47/Iron_Man_%28circa_2018%29.png",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Iron_Man",
            "pages": 160,
            "title": "Iron Man 2",
            "year": -2018,
            "price": 40.23
        },

        {
            "author": "	J. Michael Straczynski",
            "country": "US",
            "imageLink": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTdJI2WaKD-wI67P-V9cshw4fv1wL4XgsmVJuv7nHE6tyy5j2J5",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Spider-Man:_Back_in_Black",
            "pages": 288,
            "title": "Iron Man 3",
            "year": 2020,
            "price": 25.55
        },
        {
            "author": "	Fred Van Lente and Paul Tobin ",
            "country": "US",
            "imageLink": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGoYwiH-_r51aClVPjnBmAV2BpqI5a_bneRvsR6XMMvLjQ7EnI",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Spider-Man:_Brand_New_Day",
            "pages": 288,
            "title": "Marvel Universe Iron Man",
            "year": 2013,
            "price": 23.55
        },
        
        {
            "author": "Kieron Gillen Al Ewing",
            "country": "US",
            "imageLink": "https://books.google.co.in/books/publisher/content?id=zetNAwAAQBAJ&pg=PA1&img=1&zoom=3&hl=en&bul=1&sig=ACfU3U0PSvyLPMPy-kEp2cBpANT2SoZ-Gg&w=1280",
            "language": "English",
            "link": "https://marvel.fandom.com/wiki/Iron_Man:_Fatal_Frontier_Infinite_Comic_Vol_1_1",
            "pages": 350,
            "title": "Iron Man: Fatal Frontier Infinite Comic Vol 1 ",
            "year": 2013,
            "price": 72.26
        },];
        const colors = ["#F9F1EF"];
        let cart = [];
        let totalCost = 0;
    
        function showBooks() {
            bookshelf.innerHTML = "";
            booksData.forEach((book, index) => {
                const bookElement = document.createElement("div");
                bookElement.classList.add("book");
                bookElement.innerHTML = `
            <img src="${book.imageLink}" alt="${book.title}">
            <h4>${book.title}</h4>
            <p class="price">Price: $${book.price}</p>
            <div class="details">
              <p>By ${book.author}</p>
              <p>Year:${book.year}</p>
              <p>Language:${book.language}</p>
              <p>Country:${book.country}</p>
              <p>Pages:${book.pages}</p>
              <a href=${book.link}>Link</a>
              <br>
              <br>
              <button class="add-to-cart">Add to Cart</button>
            </div>
            `;
                 const style = document.createElement("style");
            style.textContent = `.book:nth-child(${index + 1}):hover .details { background-color: ${colors[index % colors.length]}; }`;
            document.head.appendChild(style);

            const addToCartButton = bookElement.querySelector(".add-to-cart");
            addToCartButton.addEventListener("click", () => {
                cart.push(book);
                totalCost += parseFloat(book.price);
                updateCartDisplay();
            });
            bookshelf.appendChild(bookElement);
        });
    }
    showBooks();

    function updateCartDisplay() {
        const cartItemsElement = document.getElementById("cart-items");
        const totalPriceElement = document.getElementById("total-price");
        cartItemsElement.innerHTML = "";
        cart.forEach((book) => {
            const cartItemElement = document.createElement("li");
            cartItemElement.innerHTML = `
                <div>
                    <img src="${book.imageLink}" alt="${book.title}" width="150px">
                    <h6>${book.title}</h6>
                    <p>Price: $${book.price}</p>
                </div>
            `;
            cartItemsElement.appendChild(cartItemElement);
        });
    
        totalPriceElement.textContent = `$${totalCost.toFixed(2)}`;
        saveCartToStorage();
    }

    const cartLink = document.getElementById("cartLink");
    cartLink.addEventListener("click", (event) => {
        event.preventDefault();
        main.innerHTML = "";
        const cartContainer = document.createElement("div");
        cartContainer.id = "cart";
        cartContainer.innerHTML = `
    <h2>Cart</h2>
    <ul id="cart-items"></ul>
    <p>Total: <span id="total-price">$0</span></p>
  `;
        main.appendChild(cartContainer);
        updateCartDisplay();
    });

    booksLink.addEventListener("click", function (event) {
        event.preventDefault();
        main.innerHTML = `
        <div id="bookshelf">
            <a href="ebook.html">Go to Home Page</a>
        </div>
    `;
        main.appendChild(bookshelf);
        header.style.display = "none";
    });
});