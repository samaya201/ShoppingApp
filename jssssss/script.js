const cards = document.querySelector('.cards'); 

async function getProducts() {
    try {
        const res = await fetch('https://dummyjson.com/products');
        const data = await res.json();

        createCards(data.products); // <<< DÜZƏLDİLDİ
    } catch (error) {
        console.log("Xəta:", error);
    }
}

function createCards(products) {
    products.forEach(product => {

        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
             <div class="logo">
                <img src="${product.thumbnail}" alt="">
             </div>

             <div class="text">
                <h3>${product.title}</h3>
                <p>${product.price}</p>
             </div>

             <div class="buttons">
                <button class ="addBasketBtn">Add to Basket</button>
                <button class ="addWishlistBtn">Add to Wishlist</button>
             </div>
        `;

        card.querySelector(".addBasketBtn").addEventListener("click", () => {
            addToBasket(product)
        });

        card.querySelector(".addWishlistBtn").addEventListener("click", () => {
            addToWishlist(product)
        });

        cards.appendChild(card);
    });
}

function addToWishlist(product) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const exist = wishlist.find(item => item.id === product.id);

    if (exist) {
        alert("Bu məhsul artıq wishlist-də var!");
        return;
    }

    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    alert("Məhsul wishlist-ə əlavə olundu!");
}

function addToBasket(product) {
    let basket = JSON.parse(localStorage.getItem("basket")) || [];

    const exist = basket.find(item => item.id === product.id);

    if (exist) {
        alert("Bu məhsul artıq səbətə əlavə olunub!");
        return;
    }

    basket.push(product);
    localStorage.setItem("basket", JSON.stringify(basket));

    alert("Məhsul səbətə əlavə olundu!");
}

getProducts();
