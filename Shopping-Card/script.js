const plus_Buttons = document.querySelectorAll(".fa-plus-circle");
//console.log(plus_Buttons); testing if plus buttons are selected correctly
const minus_Buttons = document.querySelectorAll(".fa-minus-circle");
const delete_Buttons = document.querySelectorAll(".fa-trash-alt");
const heart_Buttons = document.querySelectorAll(".fa-heart");
const total= document.querySelector(".total");

// add quantity
plus_Buttons.forEach((btn) => {
  btn.addEventListener("click", function () {
    const card = btn.closest(".card");
    const qtyElement = card.querySelector(".quantity");
    let qty = Number(qtyElement.textContent);
    qty++;
    qtyElement.textContent = qty;
    updateTotal();
  });
});

// subtract quantity
minus_Buttons.forEach((btn) => {
  btn.addEventListener("click", function () {
    const card = btn.closest(".card");
    const qtyElement = card.querySelector(".quantity");
    let qty = Number(qtyElement.textContent);
    if (qty > 0) {
      qty--;
      qtyElement.textContent = qty;
    }
    updateTotal();
  });
});

// updating total price
function updateTotal() {
  let sum = 0;
  const cards = document.querySelectorAll(".card");
  cards.forEach((card) => {
    const priceElement = card.querySelector(".unit-price");
    const qtyElement = card.querySelector(".quantity");
    const price = parseFloat(priceElement.textContent.replace("$", "").trim());
    const qty = parseInt(qtyElement.textContent, 10);
    sum += price * qty;
  });

  total.textContent = " " + sum + " $ ";
}



// Delete item from the cart
delete_Buttons.forEach((btn) => {
  btn.addEventListener("click", function(){
    const card = btn.closest(".card");
    qtyElement = card.querySelector(".quantity");
    if (qtyElement.textContent > 0) {
      qtyElement.textContent = 0;
      updateTotal();
    }
  });
});

// Like-Dislike item 
heart_Buttons.forEach((btn) => {
  btn.addEventListener("click", function () {
    if (btn.style.color === "red") {
      btn.style.color = "black";

    } else {
      btn.style.color = "red";
    }
  });
});
