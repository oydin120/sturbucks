
// LOGIN
const loginForm = document.getElementById("loginForm");
const loginPage = document.getElementById("loginPage");
const website = document.getElementById("website");
const loginError = document.getElementById("loginError");

function openWebsite() {
    loginPage.style.display = "none";
    website.style.display = "block";
}

if (localStorage.getItem("cafeLogin") === "true") {
    openWebsite();
}

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "12345") {
        localStorage.setItem("cafeLogin", "true");
        loginError.textContent = "";
        openWebsite();
    } else {
        loginError.textContent = "Login yoki parol noto‘g‘ri!";
    }
});

// LOGOUT
document.getElementById("logoutButton").addEventListener("click", function() {
    localStorage.removeItem("cafeLogin");

    website.style.display = "none";
    loginPage.style.display = "flex";

    document.getElementById("password").value = "";
});

// DARK MODE / LIGHT MODE
const themeButton = document.getElementById("themeButton");

if (localStorage.getItem("cafeTheme") === "light") {
    document.body.classList.add("light-mode");
    themeButton.textContent = "☾";
}

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "☾";
        localStorage.setItem("cafeTheme", "light");
    } else {
        themeButton.textContent = "☀";
        localStorage.setItem("cafeTheme", "dark");
    }
});

// MOBILE MENU
document.getElementById("menuButton").addEventListener("click", function() {
    document.getElementById("navbar").classList.toggle("show");
});

let menuLinks = document.querySelectorAll(".navbar a");

for (let i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener("click", function() {
        document.getElementById("navbar").classList.remove("show");
    });
}

// PRODUCTS
let products = [
    {
        id: 1,
        name: "Latte",
        description: "Sutli va yumshoq ta'mga ega qahva.",
        price: 28000,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"
    },
    {
        id: 2,
        name: "Flat White",
        description: "Kuchli espresso va mayin sut.",
        price: 30000,
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500"
    },
    {
        id: 3,
        name: "Cappuccino",
        description: "Ko‘pikli sut bilan klassik qahva.",
        price: 27000,
        image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=500"
    },
    {
        id: 4,
        name: "Americano",
        description: "Klassik va yoqimli qora qahva.",
        price: 22000,
        image: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?w=500"
    }
];

let cart = [];

let productsContainer = document.getElementById("productsContainer");

function showProducts() {
    productsContainer.innerHTML = "";

    for (let i = 0; i < products.length; i++) {
        productsContainer.innerHTML += `
            <div class="product-card">
                <img src="${products[i].image}" alt="${products[i].name}">

                <h3>${products[i].name}</h3>

                <p>${products[i].description}</p>

                <div class="product-bottom">
                    <span class="product-price">
                        ${products[i].price.toLocaleString("uz-UZ")} so‘m
                    </span>

                    <button class="add-button" onclick="addToCart(${products[i].id})">
                        + Savatga
                    </button>
                </div>
            </div>
        `;
    }
}

showProducts();

// ADD TO CART
function addToCart(id) {
    let selectedProduct = products.find(function(product) {
        return product.id === id;
    });

    cart.push(selectedProduct);

    updateCart();

    showInfo(
        "Savatga qo‘shildi",
        selectedProduct.name + " savatga qo‘shildi!"
    );
}

// UPDATE CART
function updateCart() {
    document.getElementById("cartCount").textContent = cart.length;

    let cartItems = document.getElementById("cartItems");
    let cartTotal = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Savat hozircha bo‘sh.</p>";
    }

    for (let i = 0; i < cart.length; i++) {
        cartTotal += cart[i].price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>
                    ${cart[i].name} -
                    ${cart[i].price.toLocaleString("uz-UZ")} so‘m
                </span>

                <button onclick="removeFromCart(${i})">✕</button>
            </div>
        `;
    }

    document.getElementById("cartTotal").textContent =
        cartTotal.toLocaleString("uz-UZ");
}

// REMOVE FROM CART
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// OPEN CART
document.getElementById("cartButton").addEventListener("click", function() {
    document.getElementById("cartModal").style.display = "flex";
    updateCart();
});

document.getElementById("closeCart").addEventListener("click", function() {
    document.getElementById("cartModal").style.display = "none";
});

// ORDER
document.getElementById("orderButton").addEventListener("click", function() {
    if (cart.length === 0) {
        showInfo("Savat bo‘sh", "Avval savatga mahsulot qo‘shing.");
    } else {
        cart = [];

        updateCart();

        document.getElementById("cartModal").style.display = "none";

        showInfo(
            "Buyurtma qabul qilindi!",
            "Buyurtmangiz uchun rahmat. Tez orada siz bilan bog‘lanamiz."
        );
    }
});

// EVENTS MA'LUMOTLARI
let eventInformation = {
    "Coffee Day": {
        title: "Two Coffee for 1 Price",
        text: "Coffee Day aksiyasida bitta qahva xarid qilganingizda, ikkinchi qahvani ham maxsus taklif asosida olishingiz mumkin. Do‘stingiz bilan kelib, sevimli ichimligingizdan bahramand bo‘ling. Aksiya shartlarini kafemizdan bilib olishingiz mumkin."
    },

    "Kitchen Tour": {
        title: "Kitchen Tour",
        text: "Kafemiz oshxonasi bilan tanishing! Qahva qanday tayyorlanishi, qaysi mahsulotlardan foydalanishimiz va ichimliklarimiz qanday tayyorlanishi haqida bilib olasiz. Tashrif vaqtini kelishib olish uchun biz bilan bog‘laning."
    },

    "Free Coffee": {
        title: "Free Coffee for 3 Coffee",
        text: "Uchta qahva xarid qilgan mijozlarimiz uchun maxsus sovg‘a taklifi mavjud. Yaqinlaringiz bilan keling va Starbucks Cafe'dagi yoqimli muhitdan bahramand bo‘ling. Taklif shartlarini xodimlarimizdan aniqlashtiring."
    },

    "Our Instagram": {
        title: "Our Instagram",
        text: "Instagram sahifamizda yangi ichimliklar, aksiyalar, tadbirlar va kafemizdagi yangiliklarni kuzatib boring. Instagram sahifamizga o‘tish uchun quyidagi tugmani bosing."
    },

    "Our Cafe": {
        title: "Where Are You? Choose Us!",
        text: "Sizni qulay va shinam kafemizda kutamiz! Bu yerda do‘stlaringiz bilan uchrashishingiz, mazali qahva ichishingiz va maroqli vaqt o‘tkazishingiz mumkin. Manzil va ish vaqtini telefon orqali aniqlashtiring."
    }
};

// EVENT CARD BOSILGANDA
let eventCards = document.querySelectorAll(".clickable-event");

for (let i = 0; i < eventCards.length; i++) {

    eventCards[i].addEventListener("click", function() {
        let eventName = this.getAttribute("data-event");

        let information = eventInformation[eventName];

        showInfo(information.title, information.text);

        if (eventName === "Our Instagram") {
            document.getElementById("infoOk").textContent = "Instagramga o'tish";
            document.getElementById("infoOk").setAttribute("data-instagram", "true");
        } else {
            document.getElementById("infoOk").textContent = "Tushunarli";
            document.getElementById("infoOk").setAttribute("data-instagram", "false");
        }
    });

    // ENTER YOKI SPACE BOSILGANDA HAM OCHILADI
    eventCards[i].addEventListener("keydown", function(event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();

            let eventName = this.getAttribute("data-event");
            let information = eventInformation[eventName];

            showInfo(information.title, information.text);

            if (eventName === "Our Instagram") {
                document.getElementById("infoOk").textContent = "Instagramga o'tish";
                document.getElementById("infoOk").setAttribute("data-instagram", "true");
            } else {
                document.getElementById("infoOk").textContent = "Tushunarli";
                document.getElementById("infoOk").setAttribute("data-instagram", "false");
            }
        }
    });
}

// INFO MODAL
function showInfo(title, text) {
    document.getElementById("infoTitle").textContent = title;
    document.getElementById("infoText").textContent = text;

    document.getElementById("infoModal").style.display = "flex";
}

document.getElementById("closeInfo").addEventListener("click", function() {
    document.getElementById("infoModal").style.display = "none";
});

document.getElementById("infoOk").addEventListener("click", function() {
    let instagram = this.getAttribute("data-instagram");

    document.getElementById("infoModal").style.display = "none";

    if (instagram === "true") {
        window.open("https://www.instagram.com/", "_blank");
    }
});

// MODAL TASHQARISINI BOSISH
window.addEventListener("click", function(event) {
    if (event.target === document.getElementById("cartModal")) {
        document.getElementById("cartModal").style.display = "none";
    }

    if (event.target === document.getElementById("infoModal")) {
        document.getElementById("infoModal").style.display = "none";
    }
});
