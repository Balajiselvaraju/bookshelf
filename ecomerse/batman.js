document.addEventListener("DOMContentLoaded", function () {
    const bookshelf = document.getElementById("bookshelf");
    const main = document.querySelector("main");
    const header = document.querySelector("header");

    const booksData = [
        {
            "author": "	DC Comics",
            "country": "US",
            "imageLink": "https://upload.wikimedia.org/wikipedia/en/b/bc/Detective_Comics_27_%28May_1939%29.png",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Detective_Comics_27",
            "pages": 200,
            "title": "Detective Comics 27",
            "year": 1939,
            "price": 20.55
        },
        
        {
            "author": "Frank Miller",
            "country": "US",
            "imageLink": "https://upload.wikimedia.org/wikipedia/en/2/29/Spawn_Batman.jpg",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Spawn/Batman",
            "pages": 150,
            "title": "Spawn/Batman",
            "year": 1994,
            "price": 29.99
        },
        {
            "author": "		Alan Moore",
            "country": "US",
            "imageLink": "https://upload.wikimedia.org/wikipedia/en/3/32/Killingjoke.JPG ",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Batman:_The_Killing_Joke",
            "pages": 300,
            "title": "Batman: The Killing Joke",
            "year": 1988,
            "price": 45.66
        },
        {
            "author": "		Jeph Loeb",
            "country": "US",
            "imageLink": "https://upload.wikimedia.org/wikipedia/en/b/bb/Batman_608_%282002%29.jpg",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Batman:_Hush",
            "pages": 250,
            "title": "Batman: Hush",
            "year":2002,
            "price": 30.21
        },
        {
            "author": "		Scott Snyder",
            "country": "US",
            "imageLink": "https://books.google.co.in/books/publisher/content?id=wVK1AAAAQBAJ&pg=PA1&img=1&zoom=3&hl=en&bul=1&sig=ACfU3U1CUSuvQP9hHtMeF23MQDaWkp0lPw&w=1280",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Batman:_The_Black_Mirror",
            "pages": 160,
            "title": "Batman: The Black Mirror",
            "year": 2011,
            "price": 40.23
        },

        {
            "author": "	Scott Snyder",
            "country": "US",
            "imageLink": "https://upload.wikimedia.org/wikipedia/en/thumb/2/21/Death_of_the_Family_Promo.jpeg/330px-Death_of_the_Family_Promo.jpeg",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Batman:_Death_of_the_Family",
            "pages": 300,
            "title": "Batman: Death of the Family",
            "year": 2012,
            "price": 25.55
        },
        {
            "author": "		Lee Bermejo",
            "country": "US",
            "imageLink": "https://upload.wikimedia.org/wikipedia/en/1/1e/Batman_Noel_cover_art.jpeg ",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Batman:_No%C3%ABl",
            "pages": 288,
            "title": "Batman: Noël",
            "year": 2011,
            "price": 21.55
        },
        
        {
            "author": "	Chip Zdarsky",
            "country": "US",
            "imageLink": "https://preview.redd.it/howd-yall-feel-about-gotham-war-cover-hawthorne-v0-wu7365x9jtyb1.jpg?width=640&crop=smart&auto=webp&s=8f3ac3dcbf2dae14dc8f21a81b2a03945404b6eb",
            "language": "English",
            "link": "https://en.wikipedia.org/wiki/Gotham_War",
            "pages": 384,
            "title": "Gotham War ",
            "year": 2023,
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
