let cart = [];
      
function addToCart(name, price) {
  const item = cart.find(p => p.name === name);

  if (item) {
    item.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  updateCart();
}

function removeFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  updateCart();
}

function updateCart() {
  const cartDiv = document.getElementById("cart-items");
  const totalDiv = document.getElementById("total");

  if (cart.length === 0) {
    cartDiv.innerHTML = "Panier vide";
    cartDiv.className = "empty";
    totalDiv.innerText = "Total : 0 $";
    return;
  }

  cartDiv.className = "";
  cartDiv.innerHTML = "";

  let total = 0;

  cart.forEach(item => {
    const subtotal = item.price * item.qty;
    total += subtotal;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <span>${item.name} (x${item.qty})</span>
      <span>${subtotal} $</span>
      <button onclick="removeFromCart('${item.name}')">X</button>
    `;

    cartDiv.appendChild(div);
  });

  totalDiv.innerText = "Total : " + total + " $";
}

function checkout() {
  if (cart.length === 0) {
    alert("Votre panier est vide !");
    return;
  }

  alert("Commande validée ! Merci pour votre achat ");
  cart = [];
  updateCart();
}
// page contact
    const form = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("prenom").value.trim();
        const message = document.getElementById("message").value.trim();

        // Vérification des champs
        if (name === "" || email === "" || prenom === "" || message === "") {
            alert("Veuillez remplir tous les champs.") ;
            formMessage.className = "message error";
            return;
        }

        // Vérification email simple
        const emailRegex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!email.match(emailRegex)) {
            alert( "Veuillez entrer un email valide.");
            formMessage.className = "message error";
            return;
        }

        // Message succès
        alert("Votre message a été envoyé avec succès !");
        formMessage.className = "message success";

        // Réinitialisation du formulaire
        form.reset();
    });