const basketDiv = document.querySelector(".basket");

function loadBasket() {
    let basket = JSON.parse(localStorage.getItem("basket")) || [];

    basketDiv.innerHTML = ""; // təmizlə

    basket.forEach((item, index) => {
        const card = document.createElement("div");
        card.classList.add("basket-card");

        card.innerHTML = `
            <img src="${item.thumbnail}">
            <h3>${item.title}</h3>
            <p>${item.price} $</p>
            <button class="removeBtn">Remove</button>
        `;

        // Remove funksiyası
        card.querySelector(".removeBtn").addEventListener("click", () => {
            removeItem(index);
        });

        basketDiv.appendChild(card);
    });
}

function removeItem(index) {
    let basket = JSON.parse(localStorage.getItem("basket")) || [];

    basket.splice(index, 1); // həmin məhsulu sil

    localStorage.setItem("basket", JSON.stringify(basket));

    loadBasket(); // yenilə
}

loadBasket();
