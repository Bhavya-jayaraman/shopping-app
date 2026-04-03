function toggleCart(){
    document.getElementById("page").classList.toggle("open");
}
let cartCount = 0;
const cartCountSpan = document.getElementById("cart-count");
cartCountSpan.textContent = 0;   

document.querySelectorAll(".icon").forEach(icon=>{ 
icon.addEventListener("click",()=>{
    addtopanel(icon);
  });
});

function addtopanel(icon){
  const one=icon.closest(".one");
  const name=one.querySelector(".fname").innerText;
  const price=one.querySelector(".fprice").innerText;
  const img=one.querySelector(".fimg").src;
  let panelitem=document.createElement("div");
  panelitem.classList.add("panel-items");
  panelitem.innerHTML=`
  <div class="tot-panel">
  <img src="${img}" class="panel-img">
  <div class="panel-details">
    <P class="panel-name">${name}</p>
    <p class="panel-price">${price}</p>
    <input type="number" value="1" class="panel-in">
  </div>
  <span class="delete"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
</svg>
</span>
</div>

  `;
  document.getElementById("panel").appendChild(panelitem);
  panelitem.querySelector(".panel-in").addEventListener("input", updateTotal);
  updateTotal();
  cartCount++;
  cartCountSpan.textContent = cartCount;
  cartCountSpan.style.display = "block";
}
function updateTotal() {
  let total = 0;

  document.querySelectorAll(".panel-items").forEach(item => {
    const priceText = item.querySelector(".panel-price").innerText;
    const price = Number(priceText.replace("Rs:", "").trim());
    const qty = Number(item.querySelector(".panel-in").value) || 1;

    total += price * qty;
  });

  document.querySelector(".total").innerText = "Rs." + total;
}


document.getElementById("panel").addEventListener("click", function (e) {
  const deleteBtn = e.target.closest(".delete");
  const confirmDelete = confirm("Do you want to cancel this food?");
  if (!confirmDelete) return;

  if (deleteBtn) {
    deleteBtn.closest(".panel-items").remove();
    
  }
  if (deleteBtn) {
  deleteBtn.closest(".panel-items").remove();

  cartCount--;
  if (cartCount <= 0) {
    cartCount = 0;
    cartCountSpan.style.display = "none";
  }
  cartCountSpan.textContent = cartCount;

  updateTotal();
}

});
function place(){
alert("order placed successfully");
}
document.getElementById("delbtn").addEventListener("click",function(){
document.getElementById("page").classList.remove("open");


});




