   let cart = JSON.parse(localStorage.getItem("cart")) || [];

    function displayCart() {
      const cartContainer = document.getElementById("cart");
      cartContainer.innerHTML = "";

      if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Cart is empty</p>";
        return;
      }

      let total = 0;

      cart.forEach((item, index) => {
        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
          <img src="${item.image}" alt="${item.name}">
          <div class="cart-details">
            <h3>${item.name}</h3>
            <p>Price: $${item.price}</p>
            <p>Quantity: ${item.quantity}</p>
          </div>
          <button onclick="removeItem(${index})">Remove</button>
        `;
        cartContainer.appendChild(div);
      });

      // إجمالي السعر
      const totalDiv = document.createElement("div");
      totalDiv.classList.add("total");
      totalDiv.textContent = "Total: $" + total.toFixed(2);
      cartContainer.appendChild(totalDiv);

      // زرار مسح كل المنتجات
      const clearBtn = document.createElement("button");
      clearBtn.classList.add("clear-btn");
      clearBtn.textContent = "Clear Cart";
      clearBtn.onclick = clearCart;
      cartContainer.appendChild(clearBtn);
    }

    function removeItem(index) {
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      displayCart();
    }

    function clearCart() {
      cart = [];
      localStorage.setItem("cart", JSON.stringify(cart));
      displayCart();
    }

    displayCart();



cart.forEach((item, index) => {
  total += item.price * item.quantity;

  const div = document.createElement("div");
  div.classList.add("cart-item");
  div.innerHTML = `
    <img src="${item.image}" alt="${item.name}">
    <div class="cart-details">
      <h3>${item.name}</h3>
      <p>Price: ${item.price} جنيه</p>
      <p>Quantity: ${item.quantity}</p>
    </div>
    <button onclick="removeItem(${index})">Remove</button>
  `;
  cartContainer.appendChild(div);
});

