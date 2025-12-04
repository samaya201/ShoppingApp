const wishlistDiv = document.querySelector(".wishlist");

function loadWishlist() {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    wishlistDiv.innerHTML = "";

    wishlist.forEach((item, index) => {
        const card = document.createElement("div");
        card.classList.add("wishlist-card");

        card.innerHTML = `
            <img src="${item.thumbnail}">
            <h3>${item.title}</h3>
            <p>${item.price} $</p>
            <button class="removeBtn">Remove</button>
        `;

        card.querySelector(".removeBtn").addEventListener("click", () => {
            removeFromWishlist(index);
        });

        wishlistDiv.appendChild(card);
    });
}

function removeFromWishlist(index) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    wishlist.splice(index, 1);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    loadWishlist();
}

loadWishlist();
