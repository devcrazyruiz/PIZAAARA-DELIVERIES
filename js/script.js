const cartButton = document.getElementById("cart");
const addtocartbtn =document.querySelectorAll(".btn");
cartButton.addEventListener("click",function(){
    cartButton.classList.toggle("show-cart");
});
for (let button of addtocartbtn){
    button.addEventListener("click",function(event){
        const pizzaname=
        Event.AT_TARGET.PreviousElementSibling.children[0].textContent;
        console.log(pizzaname)
        const pizzaprice =
        Event.AT_TARGET.PreviousElementSibling.children[2].textContent;
        console.log(pizzaprice);

        if(button.textContent.toLocaleLowerCase()==="add to cart"){
            button.textContent="remove from cart";
            button.computedStyleMap.sbackgroundColor ="red";
        }
        else{
            button.textContent ="Add to Cart";
            button.computedStyleMap.background ="green";
        }
    });
}


// cart
// Get references to elements
const cartIcon = document.getElementById('cart-icon');
const cartDropdown = document.getElementById('cart-dropdown');
const cartCount = document.getElementById('cart-count');

// Toggle dropdown visibility
cartIcon.addEventListener('click', () => {
    cartDropdown.classList.toggle('hidden');
});

// Example: Updating cart count and total dynamically
// You can extend this by adding items to the cart
function updateCart(items) {
    cartCount.textContent = items.length;
    let totalPrice = 0;

    const cartItemsContainer = document.getElementById('cart-items');
    cartItemsContainer.innerHTML = '';

    items.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `${item.name} - Quantity: ${item.quantity} - Price: $${(item.price * item.quantity).toFixed(2)}`;
        cartItemsContainer.appendChild(li);
        totalPrice += item.price * item.quantity;
    });

    document.getElementById('cart-total-price').textContent = `$${totalPrice.toFixed(2)}`;
}

// Example items
const items = [
    { name: 'Product 1', quantity: 2, price: 1500 },
    { name: 'Product 2', quantity: 1, price: 900 },
];

// Call updateCart with example items
updateCart(items);
