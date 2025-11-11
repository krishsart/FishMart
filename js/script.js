// let searchForm = document.querySelector('.search-form');

// document.querySelector('#search-btn').onclick = () =>
// {
// 	searchForm.classList.toggle('active');
// 	shoppingCart.classList.remove('active');
// 	loginForm.classList.remove('active');
// 	navbar.classList.remove('active');


// }


// let shoppingCart = document.querySelector('.shopping-cart');

// document.querySelector('#cart-btn').onclick = () =>
// {
// 	shoppingCart.classList.toggle('active');
// 	searchForm.classList.remove('active');
// 	loginForm.classList.remove('active');
// 	navbar.classList.remove('active');
// }

// let loginForm = document.querySelector('.login-form');

// document.querySelector('#login-btn').onclick = () =>
// {
// 	loginForm.classList.toggle('active');
// 	shoppingCart.classList.remove('active');
// 	searchForm.classList.remove('active');
// 	navbar.classList.remove('active');
// }


// let navbar = document.querySelector('.navbar');

// document.querySelector('#menu-btn').onclick = () =>
// {
// 	navbar.classList.toggle('active');
// 	loginForm.classList.remove('active');
// 	shoppingCart.classList.remove('active');
// 	searchForm.classList.remove('active');

// }






// window.onscroll = () =>
// {
// 	searchForm.classList.remove('active');
// 	shoppingCart.classList.remove('active');
// 	loginForm.classList.remove('active');
// 	navbar.classList.remove('active');
// }


// var swiper = new Swiper(".product-slider", {
//       loop:true,
//       spaceBetween: 20,

//       autoplay: {
//       	delay: 7500,
//       	disableOnInteraction:false,
//       },
      
//       breakpoints: {
//         0: {
//           slidesPerView: 1,
//         },
//         768: {
//           slidesPerView: 2,
//         },
//         1020: {
//           slidesPerView: 3,
//         },
//       },
//     });


// var swiper = new Swiper(".review-slider", {
//       loop:true,
//       spaceBetween: 20,

//       autoplay: {
//       	delay: 7500,
//       	disableOnInteraction:false,
//       },
      
//       breakpoints: {
//         0: {
//           slidesPerView: 1,
//         },
//         768: {
//           slidesPerView: 2,
//         },
//         1020: {
//           slidesPerView: 3,
//         },
//       },
//     });

// Function to save cart data to localStorage
function saveCartData(data) {
  localStorage.setItem('cartData', JSON.stringify(data));
}

// Function to get cart data from localStorage
function getCartData() {
  const data = localStorage.getItem('cartData');
  return data ? JSON.parse(data) : [];
}

// Elements
let searchForm = document.getElementById('search-form');
let shoppingCart = document.getElementById('shopping-cart');
let loginForm = document.getElementById('login-form');
let navbar = document.getElementById('navbar');

// Toggle Functions
document.getElementById('search-btn').onclick = () => {
  searchForm.classList.toggle('active');
  shoppingCart.classList.remove('active');
  loginForm.classList.remove('active');
  navbar.classList.remove('active');
};

document.getElementById('cart-btn').onclick = () => {
  shoppingCart.classList.toggle('active');
  searchForm.classList.remove('active');
  loginForm.classList.remove('active');
  navbar.classList.remove('active');
};

document.getElementById('login-btn').onclick = () => {
  loginForm.classList.toggle('active');
  shoppingCart.classList.remove('active');
  searchForm.classList.remove('active');
  navbar.classList.remove('active');
};

document.getElementById('menu-btn').onclick = () => {
  navbar.classList.toggle('active');
  loginForm.classList.remove('active');
  shoppingCart.classList.remove('active');
  searchForm.classList.remove('active');
};

// Close all on scroll
window.onscroll = () => {
  searchForm.classList.remove('active');
  shoppingCart.classList.remove('active');
  loginForm.classList.remove('active');
  navbar.classList.remove('active');
};

// Add to Cart Function
function addToCart(product) {
  if (!product.name || !product.price || !product.image) {
    console.error('Product data is missing or invalid:', product);
    return;
  }
  const cartData = getCartData();
  cartData.push(product);
  saveCartData(cartData);
  alert('Product added to cart!');
}

// Shop Now Function
function shopNow(product) {
  if (!product.name || !product.price || !product.image) {
    console.error('Product data is missing or invalid:', product);
    return;
  }
  const cartData = getCartData();
  cartData.push(product);
  saveCartData(cartData);
  window.location.href = '/checkout.html';
}

// Event Listeners for Add to Cart and Shop Now Buttons
function setupButtonClick(buttonId, callback) {
  const button = document.getElementById(buttonId);
  if (button) {
    button.onclick = () => {
      const product = {
        name: button.getAttribute('data-name'),
        price: button.getAttribute('data-price'),
        image: button.getAttribute('data-image')
      };
      callback(product);
    };
  }
}

setupButtonClick('add-to-cart-btn', addToCart);
setupButtonClick('shop-now-btn', shopNow);

// Swiper Initialization
var swiper = new Swiper('.product-slider', {
  loop: true,
  spaceBetween: 20,
  autoplay: {
    delay: 7500,
    disableOnInteraction: false,
  },
  breakpoints: {
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1020: { slidesPerView: 3 },
  },
});

var swiper = new Swiper('.review-slider', {
  loop: true,
  spaceBetween: 20,
  autoplay: {
    delay: 7500,
    disableOnInteraction: false,
  },
  breakpoints: {
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1020: { slidesPerView: 3 },
  },
});
