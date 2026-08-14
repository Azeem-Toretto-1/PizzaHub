/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById("nav-menu"),
  navToggle = document.getElementById("nav-toggle"),
  navClose = document.getElementById("nav-close");

/*=============== SOUND EFFECTS ===============*/

let audioContext;

const getAudioContext = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  return audioContext;
};

const playSound = (type) => {
  const ctx = getAudioContext();

  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.connect(gain);
  gain.connect(ctx.destination);

  const now = ctx.currentTime;

  if (type === "add") {
    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(520, now);
    oscillator.frequency.exponentialRampToValueAtTime(760, now + 0.12);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

    oscillator.start(now);
    oscillator.stop(now + 0.16);
  }

  if (type === "remove") {
    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(420, now);
    oscillator.frequency.exponentialRampToValueAtTime(180, now + 0.12);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

    oscillator.start(now);
    oscillator.stop(now + 0.15);
  }

  if (type === "success") {
    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(523, now);
    oscillator.frequency.setValueAtTime(659, now + 0.12);
    oscillator.frequency.setValueAtTime(784, now + 0.24);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.02);
    gain.gain.setValueAtTime(0.12, now + 0.32);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);

    oscillator.start(now);
    oscillator.stop(now + 0.4);
  }

  if (type === "quantity-plus") {
    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(620, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

    oscillator.start(now);
    oscillator.stop(now + 0.08);
  }

  if (type === "quantity-minus") {
    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(380, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

    oscillator.start(now);
    oscillator.stop(now + 0.08);
  }
};

/*=============== SHOW MENU ===============*/

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}

/*=============== HIDE MENU ===============*/

if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}

/*=============== REMOVE MENU MOBILE ===============*/

const navLink = document.querySelectorAll(".nav_link");

const linkAction = () => {
  navMenu.classList.remove("show-menu");
};

navLink.forEach((n) => n.addEventListener("click", linkAction));

/*=============== ADD SHADOW HEADER ===============*/

const shadowHeader = () => {
  const header = document.getElementById("header");

  window.scrollY >= 50
    ? header.classList.add("shadow-header")
    : header.classList.remove("shadow-header");
};

window.addEventListener("scroll", shadowHeader);

/*=============== SWIPER POPULAR ===============*/

const swiperPopular = new Swiper(".popular_swiper", {
  loop: true,
  grabCursor: true,
  slidesPerView: "auto",
  centeredSlides: "auto",
});

/*=============== SHOW SCROLL UP ===============*/

const scrollUp = () => {
  const scrollUp = document.getElementById("scroll-up");

  window.scrollY >= 350
    ? scrollUp.classList.add("show-scroll")
    : scrollUp.classList.remove("show-scroll");
};

window.addEventListener("scroll", scrollUp);

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/

const sections = document.querySelectorAll(".section[id]");

const scrollActive = () => {
  const scrollDown = window.scrollY;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 58;
    const sectionId = current.getAttribute("id");

    const sectionsClass = document.querySelector(
      `.nav_menu a[href*="${sectionId}"]`,
    );

    if (!sectionsClass) return;

    if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
      sectionsClass.classList.add("active-link");
    } else {
      sectionsClass.classList.remove("active-link");
    }
  });
};

window.addEventListener("scroll", scrollActive);

/*=============== SCROLL REVEAL ANIMATION ===============*/

const sr = ScrollReveal({
  origin: "top",
  distance: "60px",
  duration: 2500,
  delay: 300,
});

sr.reveal(`.home_data, .popular_container, .footer`);

sr.reveal(`.home_board`, {
  delay: 700,
  distance: "100px",
  origin: "right",
});

sr.reveal(`.home_pizza`, {
  delay: 1400,
  distance: "100px",
  origin: "bottom",
  rotate: { z: -90 },
});

sr.reveal(`.home_ingredient`, {
  delay: 2000,
  interval: 100,
});

sr.reveal(`.about_data, .recipe_list, .contact_data`, {
  origin: "right",
});

sr.reveal(`.about_img, .recipe_img, .contact_image`, {
  origin: "left",
});

sr.reveal(`.products_card`, {
  interval: 200,
});

/*=============== PIZZA DETAIL MODAL ===============*/

const pizzaModal = document.getElementById("pizza-modal");
const pizzaModalClose = document.getElementById("pizza-modal-close");
const modalPizzaImage = document.getElementById("modal-pizza-image");
const modalPizzaName = document.getElementById("modal-pizza-name");
const modalPizzaPrice = document.getElementById("modal-pizza-price");

const productButtons = document.querySelectorAll(".products_button");

const quantityValue = document.getElementById("quantity-value");
const quantityMinus = document.getElementById("quantity-minus");
const quantityPlus = document.getElementById("quantity-plus");

let selectedPizza = null;
let quantity = 1;

/*=============== PIZZA CUSTOMIZATION ===============*/

const sizeOptions = document.querySelectorAll('input[name="pizza-size"]');

const crustOptions = document.querySelectorAll('input[name="pizza-crust"]');

const toppingOptions = document.querySelectorAll(
  '.topping-option input[type="checkbox"]',
);

let customization = {
  size: "Small",
  crust: "Classic",
  toppings: [],
  extraPrice: 0,
};

/*=============== GET CUSTOMIZATION ===============*/

const getCustomization = () => {
  const selectedSize = document.querySelector(
    'input[name="pizza-size"]:checked',
  );

  const selectedCrust = document.querySelector(
    'input[name="pizza-crust"]:checked',
  );

  const selectedToppings = [...toppingOptions]
    .filter((input) => input.checked)
    .map((input) => ({
      name: input.value,
      price: Number(input.dataset.price),
    }));

  const sizePrice = Number(selectedSize?.dataset.price || 0);
  const crustPrice = Number(selectedCrust?.dataset.price || 0);

  const toppingsPrice = selectedToppings.reduce(
    (total, topping) => total + topping.price,
    0,
  );

  return {
    size: selectedSize?.value || "Small",
    crust: selectedCrust?.value || "Classic",
    toppings: selectedToppings,
    extraPrice: sizePrice + crustPrice + toppingsPrice,
  };
};

/*=============== UPDATE PRICE ===============*/

const updatePizzaPrice = () => {
  if (!selectedPizza) return;

  customization = getCustomization();

  const unitPrice = selectedPizza.price + customization.extraPrice;
  const finalPrice = unitPrice * quantity;

  modalPizzaPrice.textContent = `$${finalPrice}`;
};

/*=============== RESET CUSTOMIZATION ===============*/

const resetCustomization = () => {
  const defaultSize = document.querySelector(
    'input[name="pizza-size"][value="Small"]',
  );

  const defaultCrust = document.querySelector(
    'input[name="pizza-crust"][value="Classic"]',
  );

  if (defaultSize) {
    defaultSize.checked = true;
  }

  if (defaultCrust) {
    defaultCrust.checked = true;
  }

  toppingOptions.forEach((input) => {
    input.checked = false;
  });

  customization = {
    size: "Small",
    crust: "Classic",
    toppings: [],
    extraPrice: 0,
  };
};

/*=============== CUSTOMIZATION EVENTS ===============*/

sizeOptions.forEach((option) => {
  option.addEventListener("change", updatePizzaPrice);
});

crustOptions.forEach((option) => {
  option.addEventListener("change", updatePizzaPrice);
});

toppingOptions.forEach((option) => {
  option.addEventListener("change", updatePizzaPrice);
});

/*=============== OPEN PIZZA MODAL ===============*/

productButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedPizza = {
      name: button.dataset.name,
      price: Number(button.dataset.price),
      image: button.dataset.image,
    };

    quantity = 1;

    quantityValue.textContent = quantity;

    resetCustomization();

    modalPizzaImage.src = selectedPizza.image;
    modalPizzaImage.alt = selectedPizza.name;

    modalPizzaName.textContent = selectedPizza.name;

    updatePizzaPrice();

    pizzaModal.classList.add("show-modal");

    document.body.style.overflow = "hidden";
  });
});

/*=============== CLOSE PIZZA MODAL ===============*/

const closePizzaModal = () => {
  pizzaModal.classList.remove("show-modal");
  document.body.style.overflow = "";
};

pizzaModalClose.addEventListener("click", closePizzaModal);

pizzaModal.addEventListener("click", (event) => {
  if (event.target === pizzaModal) {
    closePizzaModal();
  }
});

/*=============== QUANTITY MODAL ===============*/

quantityPlus.addEventListener("click", () => {
  quantity++;

  playSound("quantity-plus");

  quantityValue.textContent = quantity;

  updatePizzaPrice();
});

quantityMinus.addEventListener("click", () => {
  if (quantity > 1) {
    quantity--;

    playSound("quantity-minus");

    quantityValue.textContent = quantity;

    updatePizzaPrice();
  }
});

/*=============== CART SYSTEM ===============*/

const cartTrigger = document.getElementById("cart-trigger");
const cartPopover = document.getElementById("cart-popover");
const cartClose = document.getElementById("cart-close");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartEmpty = document.getElementById("cart-empty");
const cartTotal = document.getElementById("cart-total");
const modalAddCart = document.getElementById("modal-add-cart");

/*=============== CART STATE ===============*/

let cart = JSON.parse(localStorage.getItem("pizzaCart")) || [];

const saveCart = () => {
  localStorage.setItem("pizzaCart", JSON.stringify(cart));
};

/*=============== OPEN / CLOSE CART ===============*/

cartTrigger.addEventListener("click", (event) => {
  event.stopPropagation();

  cartPopover.classList.toggle("show-cart");
});

cartClose.addEventListener("click", () => {
  cartPopover.classList.remove("show-cart");
});

document.addEventListener("click", (event) => {
  if (
    cartPopover.classList.contains("show-cart") &&
    !cartPopover.contains(event.target) &&
    !cartTrigger.contains(event.target)
  ) {
    cartPopover.classList.remove("show-cart");
  }
});

/*=============== ADD TO CART ===============*/

modalAddCart.addEventListener("click", () => {
  if (!selectedPizza) return;

  customization = getCustomization();

  const unitPrice = selectedPizza.price + customization.extraPrice;

  const customizationKey = JSON.stringify({
    size: customization.size,
    crust: customization.crust,
    toppings: customization.toppings.map((topping) => topping.name),
  });

  const existingItem = cart.find(
    (item) =>
      item.name === selectedPizza.name &&
      item.customizationKey === customizationKey,
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      name: selectedPizza.name,
      price: unitPrice,
      image: selectedPizza.image,
      quantity,

      size: customization.size,
      crust: customization.crust,
      toppings: customization.toppings,

      customizationKey,
    });
  }

  updateCart();

  flyPizzaToCart();

  playSound("add");

  closePizzaModal();

  showCartToast(`${selectedPizza.name} added to cart!`);
});

/*=============== UPDATE CART ===============*/

const updateCart = () => {
  renderCart();
  updateCartCount();
  updateCartTotal();
  saveCart();
};

/*=============== REMOVE CART ITEM ===============*/

const removeCartItem = (index, cartItem) => {
  const removedPizza = cart[index];

  if (!removedPizza) return;

  cartItem.classList.add("removing");

  setTimeout(() => {
    const currentPizza = cart[index];

    if (!currentPizza) return;

    cart.splice(index, 1);

    updateCart();

    playSound("remove");

    showCartToast(`${removedPizza.name} removed from cart`);
  }, 400);
};

/*=============== RENDER CART ===============*/

const renderCart = () => {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.appendChild(cartEmpty);
    return;
  }

  cart.forEach((item, index) => {
    const cartItem = document.createElement("div");

    cartItem.classList.add("cart-item");

    cartItem.innerHTML = `
      <img
        src="${item.image}"
        alt="${item.name}"
        class="cart-item__image"
      >

      <div>
        <h4 class="cart-item__name">
          ${item.name}
        </h4>

        <div class="cart-item__customization">
          <span>
            ${item.size || "Small"} • ${item.crust || "Classic"}
          </span>

          ${
            item.toppings?.length
              ? `
                <small>
                  + ${item.toppings.map((t) => t.name).join(", ")}
                </small>
              `
              : ""
          }
        </div>

        <span class="cart-item__price">
          $${item.price * item.quantity}
        </span>

        <div class="cart-item__quantity">
          <button
            class="cart-minus"
            data-index="${index}"
            aria-label="Decrease quantity"
          >
            <i class="ri-subtract-line"></i>
          </button>

          <span>${item.quantity}</span>

          <button
            class="cart-plus"
            data-index="${index}"
            aria-label="Increase quantity"
          >
            <i class="ri-add-line"></i>
          </button>
        </div>
      </div>

      <button
        class="cart-item__remove"
        data-index="${index}"
        aria-label="Remove ${item.name}"
      >
        <i class="ri-delete-bin-6-line"></i>
      </button>
    `;

    cartItems.appendChild(cartItem);
  });

  /*=============== QUANTITY MINUS ===============*/

  document.querySelectorAll(".cart-minus").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();

      const index = Number(button.dataset.index);
      const item = cart[index];

      if (!item) return;

      if (item.quantity > 1) {
        item.quantity--;

        playSound("quantity-minus");

        updateCart();

        showCartToast(`${item.name} quantity decreased`);

        return;
      }

      removeCartItem(index, button.closest(".cart-item"));
    });
  });

  /*=============== QUANTITY PLUS ===============*/

  document.querySelectorAll(".cart-plus").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();

      const index = Number(button.dataset.index);

      if (!cart[index]) return;

      cart[index].quantity++;

      playSound("quantity-plus");

      updateCart();
    });
  });

  /*=============== REMOVE ITEM ===============*/

  document.querySelectorAll(".cart-item__remove").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();

      const index = Number(button.dataset.index);
      const cartItem = button.closest(".cart-item");

      removeCartItem(index, cartItem);
    });
  });
};

/*=============== CART COUNT ===============*/

const updateCartCount = () => {
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  cartCount.textContent = totalItems;

  if (totalItems > 0) {
    cartCount.classList.add("show-count");
  } else {
    cartCount.classList.remove("show-count");
  }
};

/*=============== CART TOTAL ===============*/

const updateCartTotal = () => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartTotal.textContent = `$${total}`;
};

/*=============== INITIAL CART STATE ===============*/

updateCart();

/*=============== FLY PIZZA TO CART ===============*/

const flyPizzaToCart = () => {
  if (!selectedPizza) return;

  const pizza = document.createElement("img");

  pizza.src = selectedPizza.image;
  pizza.classList.add("flying-pizza");

  document.body.appendChild(pizza);

  const cartButton = document.getElementById("cart-trigger");

  const productButton = [...productButtons].find(
    (button) =>
      button.dataset.name === selectedPizza.name &&
      Number(button.dataset.price) === selectedPizza.price,
  );

  if (!productButton) {
    pizza.remove();
    return;
  }

  const productCard = productButton.closest(".products_card");
  const productImage = productCard?.querySelector(".products_img");

  if (!productImage) {
    pizza.remove();
    return;
  }

  const start = productImage.getBoundingClientRect();
  const end = cartButton.getBoundingClientRect();

  const startX = start.left + start.width / 2;
  const startY = start.top + start.height / 2;

  const endX = end.left + end.width / 2;
  const endY = end.top + end.height / 2;

  pizza.style.left = `${startX}px`;
  pizza.style.top = `${startY}px`;

  requestAnimationFrame(() => {
    pizza.style.left = `${endX}px`;
    pizza.style.top = `${endY}px`;

    pizza.classList.add("flying-pizza-active");
  });

  pizza.addEventListener(
    "transitionend",
    () => {
      pizza.remove();

      cartButton.classList.remove("cart-bump");

      void cartButton.offsetWidth;

      cartButton.classList.add("cart-bump");
    },
    { once: true },
  );
};

/*=============== CART TOAST ===============*/

const showCartToast = (message) => {
  const existingToast = document.querySelector(".cart-toast");

  if (existingToast) {
    existingToast.remove();
  }

  const toast = document.createElement("div");

  toast.className = "cart-toast";

  toast.innerHTML = `
    <i class="ri-checkbox-circle-fill"></i>
    <span>${message}</span>
  `;

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.classList.add("show-toast");
    });
  });

  setTimeout(() => {
    toast.classList.remove("show-toast");

    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 2500);
};

/*=============== CHECKOUT SYSTEM ===============*/

const checkoutBtn = document.getElementById("cart-checkout");
const checkoutModal = document.getElementById("checkout-modal");
const checkoutClose = document.getElementById("checkout-modal-close");
const checkoutForm = document.getElementById("checkout-form");

const successModal = document.getElementById("success-modal");
const successClose = document.getElementById("success-modal-close");

const checkoutSummaryItems = document.getElementById("checkout-summary-items");

const checkoutSummaryTotal = document.getElementById("checkout-summary-total");

const checkoutSummarySubtotal = document.getElementById(
  "checkout-summary-subtotal",
);

const checkoutDeliveryFee = document.getElementById("checkout-delivery-fee");

const deliveryOptions = document.querySelectorAll(
  'input[name="delivery-method"]',
);

const checkoutAddress = document.getElementById("checkout-address");

const DELIVERY_FEE = 3;

/*=============== DELIVERY METHOD ===============*/

const getDeliveryMethod = () => {
  return (
    document.querySelector('input[name="delivery-method"]:checked')?.value ||
    "delivery"
  );
};

const updateDeliveryMethod = () => {
  const method = getDeliveryMethod();

  if (method === "delivery") {
    checkoutAddress.disabled = false;
    checkoutAddress.required = true;

    checkoutAddress.placeholder = "Enter your complete delivery address";
  } else {
    checkoutAddress.disabled = true;
    checkoutAddress.required = false;

    checkoutAddress.value = "";

    checkoutAddress.placeholder = "No address required for pickup";
  }

  updateCheckoutSummary();
};

deliveryOptions.forEach((option) => {
  option.addEventListener("change", updateDeliveryMethod);
});

/*=============== CHECKOUT SUMMARY ===============*/

const updateCheckoutSummary = () => {
  checkoutSummaryItems.innerHTML = "";

  if (cart.length === 0) {
    checkoutSummaryItems.innerHTML = `
      <p>No items in cart.</p>
    `;

    checkoutSummarySubtotal.textContent = "$0";
    checkoutDeliveryFee.textContent = "$0";
    checkoutSummaryTotal.textContent = "$0";

    return;
  }

  cart.forEach((item) => {
    const summaryItem = document.createElement("div");

    summaryItem.classList.add("checkout-summary__item");

    summaryItem.innerHTML = `
      <span>
        ${item.name} × ${item.quantity}
      </span>

      <strong>
        $${item.price * item.quantity}
      </strong>
    `;

    checkoutSummaryItems.appendChild(summaryItem);
  });

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const deliveryFee = getDeliveryMethod() === "delivery" ? DELIVERY_FEE : 0;

  const total = subtotal + deliveryFee;

  checkoutSummarySubtotal.textContent = `$${subtotal}`;

  checkoutDeliveryFee.textContent =
    deliveryFee === 0 ? "Free" : `$${deliveryFee}`;

  checkoutSummaryTotal.textContent = `$${total}`;
};

/*=============== OPEN CHECKOUT ===============*/

checkoutBtn?.addEventListener("click", () => {
  if (cart.length === 0) {
    showCartToast("Your cart is empty!");
    return;
  }

  updateCheckoutSummary();

  checkoutModal.classList.add("show-checkout");

  document.body.style.overflow = "hidden";
});

/*=============== CLOSE CHECKOUT ===============*/

const closeCheckoutModal = () => {
  checkoutModal.classList.remove("show-checkout");

  document.body.style.overflow = "";
};

checkoutClose?.addEventListener("click", closeCheckoutModal);

/*=============== CHECKOUT FORM ===============*/

checkoutForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  if (cart.length === 0) {
    showCartToast("Your cart is empty!");
    return;
  }

  const customerName = document.getElementById("checkout-name").value.trim();

  const customerPhone = document.getElementById("checkout-phone").value.trim();

  const customerAddress = document
    .getElementById("checkout-address")
    .value.trim();

  const deliveryMethod = getDeliveryMethod();

  if (
    !customerName ||
    !customerPhone ||
    (deliveryMethod === "delivery" && !customerAddress)
  ) {
    showCartToast("Please fill in all required details!");
    return;
  }

  closeCheckoutModal();

  playSound("success");

  successModal.classList.add("show-success");

  createConfetti();

  cart = [];

  saveCart();

  renderCart();

  updateCartCount();

  updateCartTotal();

  checkoutForm.reset();
});

/*=============== CLOSE SUCCESS MODAL ===============*/

const closeSuccessModal = () => {
  successModal.classList.remove("show-success");

  document.body.style.overflow = "";
};

successClose?.addEventListener("click", closeSuccessModal);

/*=============== CLICK OUTSIDE MODALS ===============*/

checkoutModal?.addEventListener("click", (e) => {
  if (e.target === checkoutModal) {
    closeCheckoutModal();
  }
});

successModal?.addEventListener("click", (e) => {
  if (e.target === successModal) {
    closeSuccessModal();
  }
});

/*=============== ESCAPE KEY ===============*/

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closePizzaModal();
    closeCheckoutModal();
    closeSuccessModal();
  }
});

/*=============== CONFETTI ===============*/

function createConfetti() {
  const confettiCount = 100;

  const colors = [
    "#ff4757",
    "#ffa502",
    "#2ed573",
    "#1e90ff",
    "#a55eea",
    "#ff6b81",
    "#feca57",
    "#00d2d3",
  ];

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement("span");

    confetti.classList.add("confetti");

    confetti.style.left = Math.random() * 100 + "vw";

    confetti.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    confetti.style.animationDelay = Math.random() * 0.8 + "s";

    confetti.style.width = Math.random() * 8 + 6 + "px";

    confetti.style.height = Math.random() * 12 + 8 + "px";

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 3500);
  }
}
