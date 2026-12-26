const products = [
  {id:1,name:"Dimsum Mentai Original",category:"Dimsum",price:18000,emoji:"🥟",description:"Dimsum lembut dengan saus mentai creamy."},
  {id:2,name:"Dimsum Mentai Mozzarella",category:"Dimsum",price:22000,emoji:"🧀",description:"Saus mentai gurih dengan topping keju."},
  {id:3,name:"Dimsum Mentai Spicy",category:"Dimsum",price:20000,emoji:"🌶️",description:"Sensasi pedas untuk pencinta rasa berani."},
  {id:4,name:"Dimsum Mentai 4 pcs",category:"Paket",price:32000,emoji:"🍱",description:"Paket berbagi, cocok untuk teman santai."},
  {id:5,name:"Dimsum Mentai 6 pcs",category:"Paket",price:45000,emoji:"🥡",description:"Porsi lebih banyak, makin puas."},
  {id:6,name:"Paket Mix Mentai",category:"Paket",price:38000,emoji:"🍤",description:"Kombinasi menu favorit dalam satu paket."}
];

const $ = (selector) => document.querySelector(selector);
const rupiah = (number) => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(number);
let cart = JSON.parse(localStorage.getItem("dimsumCart") || "[]");
let orders = JSON.parse(localStorage.getItem("dimsumOrders") || "[]");
let toastTimer;

function saveCart(){ localStorage.setItem("dimsumCart",JSON.stringify(cart)); }
function showToast(message){
  const toast=$("#toast"); toast.textContent=message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);
}
function renderProducts(){
  const query=$("#searchInput").value.trim().toLowerCase();
  const category=$("#categoryFilter").value;
  const filtered=products.filter(p=>(category==="Semua"||p.category===category) && p.name.toLowerCase().includes(query));
  $("#productGrid").innerHTML=filtered.length ? filtered.map(p=>`
    <article class="product-card">
      <div class="product-art"><span>${p.emoji}</span></div>
      <div class="product-info"><h3>${p.name}</h3><p>${p.description}</p>
        <div class="product-bottom"><span class="price">${rupiah(p.price)}</span>
          <button class="add-button" data-add="${p.id}" aria-label="Tambah ${p.name}">+</button>
        </div>
      </div>
    </article>`).join("") : '<p class="empty-state">Menu tidak ditemukan. Coba kata kunci lain ya.</p>';
}
function addToCart(id){
  const item=cart.find(x=>x.id===id);
  if(item)item.qty++; else cart.push({id,qty:1});
  saveCart(); renderCart(); showToast("Menu berhasil ditambahkan ♡");
}
function changeQty(id,delta){
  const item=cart.find(x=>x.id===id); if(!item)return;
  item.qty+=delta; if(item.qty<=0)cart=cart.filter(x=>x.id!==id);
  saveCart(); renderCart();
}
function cartTotal(){return cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.qty,0);}
function renderCart(){
  const count=cart.reduce((sum,item)=>sum+item.qty,0);
  $("#cartCount").textContent=count;
  $("#cartTotal").textContent=rupiah(cartTotal());
  $("#checkoutTotal").textContent=rupiah(cartTotal());
  $("#cartItems").innerHTML=cart.length?cart.map(item=>{
    const p=products.find(x=>x.id===item.id);
    return `<div class="cart-line"><div class="cart-thumb">${p.emoji}</div><div><strong>${p.name}</strong><small>${rupiah(p.price)} / item</small></div><div class="quantity"><button data-qty="${p.id}" data-delta="-1" aria-label="Kurangi">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Tambah">+</button></div></div>`;
  }).join(""):'<p class="empty-state">Keranjangmu masih kosong. Yuk, pilih menu favoritmu!</p>';
  $("#checkoutButton").disabled=!cart.length;
}
function openCart(){ $("#cartDrawer").classList.add("open");$("#overlay").classList.add("show"); }
function closeCart(){ $("#cartDrawer").classList.remove("open");$("#overlay").classList.remove("show"); }
function renderOrders(){
  $("#orderHistory").innerHTML=orders.length?orders.slice().reverse().map(order=>`
    <article class="order-card"><div><strong>Pesanan #${order.id}</strong><p>${order.date} • ${order.items}</p><p>${order.customer} — ${rupiah(order.total)}</p></div><span class="order-status">Menunggu konfirmasi</span></article>`).join(""):'<p class="empty-state">Belum ada pesanan. Yuk, pilih menu favoritmu!</p>';
}

$("#productGrid").addEventListener("click",e=>{const button=e.target.closest("[data-add]");if(button)addToCart(Number(button.dataset.add));});
$("#cartItems").addEventListener("click",e=>{const button=e.target.closest("[data-qty]");if(button)changeQty(Number(button.dataset.qty),Number(button.dataset.delta));});
$("#searchInput").addEventListener("input",renderProducts);
$("#categoryFilter").addEventListener("change",renderProducts);
$("#cartNav").addEventListener("click",openCart);
$("#closeCart").addEventListener("click",closeCart);
$("#overlay").addEventListener("click",closeCart);
$("#checkoutButton").addEventListener("click",()=>{
  if(!cart.length)return;
  closeCart();$("#checkoutDialog").showModal();
});
$("#closeCheckout").addEventListener("click",()=>$("#checkoutDialog").close());
$("#checkoutForm").addEventListener("submit",e=>{
  e.preventDefault();
  if(!cart.length)return;
  const form=new FormData(e.currentTarget);
  const order={
    id:Date.now().toString().slice(-7),
    customer:String(form.get("customer")).trim(),
    phone:String(form.get("phone")).trim(),
    address:String(form.get("address")).trim(),
    note:String(form.get("note")).trim(),
    total:cartTotal(),
    items:cart.map(item=>`${products.find(p=>p.id===item.id).name} (${item.qty})`).join(", "),
    date:new Date().toLocaleString("id-ID")
  };
  orders.push(order);localStorage.setItem("dimsumOrders",JSON.stringify(orders));
  cart=[];saveCart();renderCart();renderOrders();e.currentTarget.reset();$("#checkoutDialog").close();
  showToast("Pesanan berhasil dibuat! Terima kasih ♡");
  $("#pesanan").scrollIntoView({behavior:"smooth"});
});
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("show"));
$("#mainNav").addEventListener("click",e=>{if(e.target.tagName==="A")$("#mainNav").classList.remove("show");});
$("#year").textContent=new Date().getFullYear();
renderProducts();renderCart();renderOrders();
