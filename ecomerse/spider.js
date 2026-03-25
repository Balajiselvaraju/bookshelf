document.addEventListener("DOMContentLoaded", function () {
    const bookshelf = document.getElementById("bookshelf");
    const main = document.querySelector("main");
    const header = document.querySelector("header");

    const booksData = [
        {
            "author": "	John Byrne",
            "country": "US",
            "imageLink": "https://upload.wikimedia.org/wikipedia/en/e/e4/Spideychapterone-1.jpg",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Spider-Man:_Chapter_One",
            "pages": 288,
            "title": "Spider-Man: Chapter One",
            "year": 1998,
            "price": 23.55
        },
        
        {
            "author": "Chinua Achebe",
            "country": "US",
            "imageLink": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVodVF-XO6Fp_V92M7ApkB0W3NIX0GXuTe_OautK1O4PAM7HiL",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Things_Fall_Apart\n",
            "pages": 209,
            "title": "Things Fall Apart",
            "year": 1958,
            "price": 20.99
        },
        {
            "author": "	Gerry Conway",
            "country": "US",
            "imageLink": "https://upload.wikimedia.org/wikipedia/en/2/24/Asm121.jpg ",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Fairy_Tales_Told_for_Children._First_Collection.\n",
            "pages": 784,
            "title": "The Night Gwen Stacy Died",
            "year": 1973,
            "price": 50.66
        },
        {
            "author": "	Tom DeFalco",
            "country": "US",
            "imageLink": "https://upload.wikimedia.org/wikipedia/en/c/c5/Spider-Man_Maximum_Carnage.jpg",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Maximum_Carnage",
            "pages": 928,
            "title": "The Divine Comedy",
            "year":1993,
            "price": 38.21
        },
        {
            "author": "	J. Michael Straczynski",
            "country": "US",
            "imageLink": "https://upload.wikimedia.org/wikipedia/en/7/7c/Amazing_Spider-Man_545.jpg",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Spider-Man:_One_More_Day",
            "pages": 160,
            "title": "Spider-Man: One More Day",
            "year": -2007,
            "price": 45.23
        },

        {
            "author": "	J. Michael Straczynski",
            "country": "US",
            "imageLink": "https://upload.wikimedia.org/wikipedia/en/a/a8/Amazing_Spider-Man_v3_539.jpg",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Spider-Man:_Back_in_Black",
            "pages": 288,
            "title": "Spider-Man: Back in Black",
            "year": 2007,
            "price": 23.55
        },
        {
            "author": "	Dan Slott",
            "country": "US",
            "imageLink": "https://upload.wikimedia.org/wikipedia/en/8/81/ASM558_COV2.jpg",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Spider-Man:_Brand_New_Day",
            "pages": 288,
            "title": "Spider-Man: Brand New Day",
            "year": 2008,
            "price": 23.55
        },
        
        {
            "author": "Todd McFarlane",
            "country": "US",
            "imageLink": "https://upload.wikimedia.org/wikipedia/en/8/82/Spiderman1cover.jpg",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Torment_(comics)",
            "pages": 384,
            "title": "Torment ",
            "year": 1990,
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