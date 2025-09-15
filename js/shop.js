
    const search = document.getElementById("search");
    const books = document.querySelectorAll(".card");

    search.addEventListener("keyup", function() {
      let text = search.value.toLowerCase();
      books.forEach(book => {
        let title = book.querySelector(".title").textContent.toLowerCase();
        if(title.includes(text)) {
          book.style.display = "";
        } else {
          book.style.display = "none"; 
        }
      });
    });

  
    const favarite = document.querySelectorAll(".fav-btn");
    const message = document.getElementById("message");

    favarite.forEach(btn => {
      btn.addEventListener("click", function() {
        message.style.display = "block";
        setTimeout(() => message.style.display = "none", 2000);
      });
    });
   function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // لو المنتج موجود نزود الكمية
  let existing = cart.find(item => item.name === product.name);
  if (existing) {
    existing.quantity += 1;
  } else {
    product.quantity = 1; // أول مرة نضيفه
    cart.push(product);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("تمت إضافة المنتج إلى السلة ✅");}
