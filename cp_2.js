//Gets products using fetch() and .then()//

function fetchProductsThen() {
    fetch("https://www.course-api.com/javascript-store-products")
    .then(function(response) {
        return response.json();
    })

    .then(function(products) {
        products.forEach(function(product) {
            console.log(product.fields.name);
        });

    })

    .catch(function(error) {
        console.log("Fetch error:", error);
    });

}

//Gets products using async/await//

async function fetchProductsAsync() {

    try {
        let response = await fetch(
            "https://www.course-api.com/javascript-store-products"
        );

        let products = await response.json();

        displayProducts(products);

    }

    catch(error) {
        handleError(error);
    }

}


// Shows products on webpage

function displayProducts(products) {
    let productContainer = document.getElementById("product-container");

    for(let i = 0; i < 5; i++) {
        let product = products[i];
        let card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML =
        "<h2>" + product.fields.name + "</h2>" +
        "<img src='" + product.fields.image[0].url + "'>" +

        "<p>$" + product.fields.price / 100 + "</p>";


        productContainer.appendChild(card);


    }

}


// Shows errors

function handleError(error) {

    console.log("An error occurred: " + error.message);

}


// Run functions

fetchProductsThen();

fetchProductsAsync();