const cartIcon = document.querySelector('#cart-icon');
const cart = document.querySelector('.cart');
const cartClose = document.querySelector('#cart-close');

cartIcon.addEventListener('click', () => cart.classList.add('active'));
cartClose.addEventListener('click', () => cart.classList.remove('active'));

const addCartButtons = document.querySelectorAll('.add-cart');

addCartButtons.forEach(button => {
    button.addEventListener('click', event => {
        const productBox = event.target.closest('.product-box');
        addToCart(productBox);
    })
})

const cartContent = document.querySelector('.cart-content');
const addToCart = productBox => {
    const productImgSrc = productBox.querySelector('img').src;
    const productTitle = productBox.querySelector('.product-title').textContent;
    const productPrice = productBox.querySelector('.product-price').textContent;

    //Verifica se o item já está no carrinho.
    const cartItems = cartContent.querySelectorAll('.cart-product-title');
    for (let item of cartItems) {
        if (item.textContent === productTitle) {
            alert('Item já adicionado ao carrinho!');
            return;
        }
    }

    const cartBox = document.createElement('div');
    cartBox.classList.add('cart-box');
    cartBox.innerHTML = `<img src="${productImgSrc}" alt="" class="cart-img">
                <div class="cart-detail">
                    <h2 class="cart-product-title">${productTitle}</h2>
                    <span class="cart-price">${productPrice}</span>
                    <div class="cart-quantity">
                        <button id="decrement">-</button>
                        <span class="number">1</span>
                        <button id="increment">+</button>
                    </div>
                </div>
                <i class="ri-delete-bin-line cart-remove"></i>
                `;
    cartContent.appendChild(cartBox);
    cartBox.querySelector('.cart-remove').addEventListener('click', () => {
        cartBox.remove();

        updateTotalPrice();

        updateCartCount(-1);
    });

    cartBox.querySelector('.cart-quantity').addEventListener('click', event => {
        const numberElement = cartBox.querySelector('.number');
        const decrementButton = cartBox.querySelector('#decrement');
        let quantity = numberElement.textContent;

        if (event.target.id === 'decrement' && quantity > 1) {
            quantity--;
            if (quantity === 1) {
                decrementButton.style.color = '#999';
            }
        } else if (event.target.id === 'increment') {
            quantity++;
            if (quantity > 1) {
                decrementButton.style.color = '#333';
            }
        }
        numberElement.textContent = quantity;

        updateTotalPrice();
    });
    updateTotalPrice();
    updateCartCount(1);
};

const updateTotalPrice = () => {
    const totalPriceElement = document.querySelector('.total-price');
    const cartBoxes = cartContent.querySelectorAll('.cart-box');
    let total = 0;
    cartBoxes.forEach(cartBox => {
        const priceElement = cartBox.querySelector('.cart-price');
        const quantityElement = cartBox.querySelector('.number')
        const price = priceElement.textContent.replace('R$', '');
        const quantity = quantityElement.textContent;
        total += price * quantity;
    });
    totalPriceElement.textContent = `R$ ${total}`;
};

let cartItemCount = 0;

const updateCartCount = (change) => {
    const cartItemCountElement = document.querySelector('.cart-item-count');
    cartItemCount += change;
    if (cartItemCount > 0) {
        cartItemCountElement.style.visibility = 'visible';
        cartItemCountElement.textContent = cartItemCount;
    } else {
        cartItemCountElement.style.visibility = 'hidden';
        cartItemCountElement.textContent = '';
    }

};

const BuyNowButton = document.querySelector('.btn-buy');
BuyNowButton.addEventListener('click', () => {
    const cartBoxes = cartContent.querySelectorAll('.cart-box');
    if (cartBoxes.length === 0) {
        alert('Carrinho vazio, adicione produtos antes de comprar!');
        return;
    }

    cartBoxes.forEach(cartBox => cartBox.remove());

    cartItemCount = 0;
    updateCartCount(0);

    updateTotalPrice();

    alert('Compra realizada com sucesso!');
});