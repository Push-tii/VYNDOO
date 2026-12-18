const products = [
 {id:1,name:"Sculpted Sunday Vase",maker:"The Sunday Studio",price:1890,category:"Home",tone:1,visual:"vase",desc:"A softly sculptural ceramic vase, made slowly by hand. A quiet statement piece for shelves, tables and little corners that need something lovely."},
 {id:2,name:"The Everyday Tote",maker:"Studio Morrow",price:1250,category:"Fashion",tone:2,visual:"bag",desc:"Your everyday carry-all in a thoughtful, easy shape. Designed for market mornings, coffee runs and everything in between."},
 {id:3,name:"Forms in Bloom Print",maker:"Paper Folk",price:950,category:"Art",tone:3,visual:"print",desc:"An art print inspired by organic shapes and the imperfect beauty of nature. Made to bring a little warmth to your walls."},
 {id:4,name:"Golden Hour Hoops",maker:"Mira Objects",price:1450,category:"Accessories",tone:4,visual:"jewellery",desc:"Lightweight sculptural hoops with a warm golden finish. An everyday piece with just enough character."},
 {id:5,name:"Slow Morning Candle",maker:"Kindred Rituals",price:780,category:"Lifestyle",tone:5,visual:"candle",desc:"A gentle, comforting scent for slower starts and softer evenings. Poured in small batches."},
 {id:6,name:"Woven Table Moment",maker:"Nook & Knot",price:1120,category:"Home",tone:6,visual:"textile",desc:"A handwoven textile accent that adds texture and warmth to a dining table, bedside or reading nook."},
 {id:7,name:"Little Wild Things",maker:"Green Room Studio",price:690,category:"Home",tone:2,visual:"plant",desc:"A botanical-inspired print for plant people and daydreamers. A small reminder to let things grow."},
 {id:8,name:"Soft Form Ring",maker:"Mira Objects",price:990,category:"Accessories",tone:3,visual:"jewellery",desc:"A minimal ring with an organic silhouette, designed to be worn on repeat."},
 {id:9,name:"Sunday Sketchbook",maker:"Paper Folk",price:540,category:"Art",tone:1,visual:"print",desc:"A beautiful blank space for ideas, lists, sketches and everything you don't want to forget."},
 {id:10,name:"The Market Pouch",maker:"Studio Morrow",price:860,category:"Fashion",tone:5,visual:"bag",desc:"A compact, practical pouch for the small things you take everywhere."},
 {id:11,name:"Earthbound Planter",maker:"The Sunday Studio",price:1590,category:"Home",tone:6,visual:"vase",desc:"A tactile planter with a natural finish. Made for favourite cuttings and happy little plants."},
 {id:12,name:"A Little Light",maker:"Kindred Rituals",price:720,category:"Lifestyle",tone:4,visual:"candle",desc:"A warm little ritual to mark the end of a busy day."}
];
let activeCategory="All", saved=new Set(), cart=[];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const money=n=>"₹"+n.toLocaleString("en-IN");
function visualMarkup(p){return `<div class="visual ${p.visual}"></div>`}
function cardMarkup(p){return `<article class="product-card" data-id="${p.id}"><div class="product-image tone-${p.tone}">${visualMarkup(p)}<button class="save-btn ${saved.has(p.id)?"saved":""}" data-save="${p.id}" aria-label="Save ${p.name}">${saved.has(p.id)?"♥":"♡"}</button><button class="quick-view" data-view="${p.id}">Quick view ↗</button></div><div class="product-meta"><b>${p.name}</b><span class="product-price">${money(p.price)}</span></div><div class="product-maker">by ${p.maker}</div></article>`}
function renderProducts(){
 let q=$("#searchInput").value.trim().toLowerCase();
 let list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(!q||[p.name,p.maker,p.category,p.desc].join(" ").toLowerCase().includes(q)));
 const sort=$("#sortSelect").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 $("#productGrid").innerHTML=list.map(cardMarkup).join("");$("#resultCount").textContent=`${list.length} ${list.length===1?"find":"finds"}`;$("#emptyState").classList.toggle("hidden",list.length>0);
}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2200)}
function openDrawer(id){closeAll();$("#overlay").classList.add("show");$(id).classList.add("open")}
function openModal(id){closeAll();$("#overlay").classList.add("show");$(id).classList.add("open")}
function closeAll(){$$(".drawer,.modal").forEach(x=>x.classList.remove("open"));$("#overlay").classList.remove("show")}
function renderSaved(){
 const list=products.filter(p=>saved.has(p.id));
 $("#savedItems").innerHTML=list.length?list.map(p=>`<div class="saved-row"><div class="mini-image tone-${p.tone}">${visualMarkup(p)}</div><div><b>${p.name}</b><small>${money(p.price)} · ${p.maker}</small></div><button data-unsave="${p.id}">×</button></div>`).join(""):'<p class="muted">Your saved finds will live here. Tap the heart on anything you love.</p>';
}
function renderCart(){
 $("#cartCount").textContent=`(${cart.reduce((a,x)=>a+x.qty,0)})`;
 $("#cartItems").innerHTML=cart.length?cart.map(x=>`<div class="saved-row"><div class="mini-image tone-${x.tone}">${visualMarkup(x)}</div><div><b>${x.name}</b><small>${money(x.price)} · Qty ${x.qty}</small></div><button data-remove-cart="${x.id}">×</button></div>`).join(""):'<p class="muted">Your bag is waiting for something lovely.</p>';
 $("#cartTotal").textContent=money(cart.reduce((a,x)=>a+x.price*x.qty,0));
}
function showProduct(id){const p=products.find(x=>x.id===Number(id));if(!p)return;$("#productDetail").innerHTML=`<div class="product-detail"><div class="detail-image tone-${p.tone}">${visualMarkup(p)}</div><div class="detail-copy"><p class="eyebrow">${p.category} · VYNDO FIND</p><h2>${p.name}</h2><div class="price">${money(p.price)}</div><p>By <b>${p.maker}</b></p><p>${p.desc}</p><p>Thoughtfully made by an independent creator. This is a concept listing for the Vyndo prototype.</p><button class="primary-btn" data-add="${p.id}">Add to bag <span>↗</span></button><button class="text-link" data-save="${p.id}" style="margin-left:12px">♡ Save for later</button></div></div>`;openModal("#productModal")}
$("#productGrid").addEventListener("click",e=>{
 const save=e.target.closest("[data-save]"),view=e.target.closest("[data-view]");
 if(save){const id=Number(save.dataset.save);saved.has(id)?saved.delete(id):saved.add(id);renderProducts();renderSaved();toast(saved.has(id)?"Saved to your collection":"Removed from saved");return}
 if(view){showProduct(view.dataset.view);return}
 const card=e.target.closest(".product-card");if(card)showProduct(card.dataset.id);
});
document.addEventListener("click",e=>{
 const unsave=e.target.closest("[data-unsave]"),add=e.target.closest("[data-add]"),remove=e.target.closest("[data-remove-cart]");
 if(unsave){saved.delete(Number(unsave.dataset.unsave));renderSaved();renderProducts()}
 if(add){const p=products.find(x=>x.id===Number(add.dataset.add));const existing=cart.find(x=>x.id===p.id);existing?existing.qty++:cart.push({...p,qty:1});renderCart();closeAll();openDrawer("#cartDrawer");toast("Added to your bag")}
 if(remove){cart=cart.filter(x=>x.id!==Number(remove.dataset.removeCart));renderCart()}
 if(e.target.matches("[data-close]")||e.target.id==="overlay")closeAll();
});
$("#categoryList").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;$$(".category-chip").forEach(x=>x.classList.toggle("selected",x===b));renderProducts()});
$("#searchInput").addEventListener("input",renderProducts);$("#sortSelect").addEventListener("change",renderProducts);
$("#savedNav").addEventListener("click",()=>{renderSaved();openDrawer("#savedDrawer")});
$("#sellOpen").addEventListener("click",()=>openModal("#sellModal"));$("#sellOpen2").addEventListener("click",()=>openModal("#sellModal"));
$("#sellerForm").addEventListener("submit",e=>{e.preventDefault();$("#sellerForm").classList.add("hidden");$("#sellerSuccess").classList.remove("hidden")});
$("#newsletterForm").addEventListener("submit",e=>{e.preventDefault();$("#newsletterMsg").textContent="You're on the list. Thanks for being here ✳";e.target.reset()});
$("#checkoutBtn").addEventListener("click",()=>toast("Demo checkout — payment is not enabled."));
$("#resetFilters").addEventListener("click",()=>{$("#searchInput").value="";activeCategory="All";$$(".category-chip").forEach(x=>x.classList.toggle("selected",x.dataset.category==="All"));renderProducts()});
$("#menuBtn").addEventListener("click",()=>{document.querySelector(".main-nav").classList.toggle("mobile-open");toast("Use the page links to explore Vyndo")});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeAll();if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#searchInput").focus()}});
renderProducts();renderSaved();renderCart();
