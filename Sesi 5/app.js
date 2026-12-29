(() => {
"use strict";
const state={search:"",category:"all",sort:"default",page:1,perPage:8,slide:0};
let cart={},detailId=null,detailQty=1;
const $=id=>document.getElementById(id);
const el={brandStrong:document.querySelector(".brand-strong"),brandLight:document.querySelector(".brand-light"),search:$("searchInput"),searchBtn:$("searchBtn"),cartBtn:$("cartBtn"),cartText:$("cartTopText"),categoryNav:$("categoryNav"),mobileCategory:$("mobileActiveCategory"),category:$("categorySelect"),sort:$("sortSelect"),perPage:$("perPageSelect"),reset:$("resetBtn"),info:$("resultInfo"),hero:$("heroMain"),heroTitle:$("heroMainTitle"),heroSub:$("heroMainSub"),dots:$("heroDots"),prev:$("heroPrev"),next:$("heroNext"),sub1:$("heroSub1"),sub1Title:$("heroSub1Title"),sub1Text:$("heroSub1Text"),sub2:$("heroSub2"),sub2Title:$("heroSub2Title"),sub2Text:$("heroSub2Text"),newHeading:$("newProductsHeading"),newGrid:$("newProductsGrid"),specialHeading:$("specialProductsHeading"),specialGrid:$("specialProductsGrid"),allHeading:$("allProductsHeading"),list:$("productList"),pagination:$("pagination"),cartBody:$("cartModalBody"),cartFooter:$("cartModalFooter"),detailImg:$("detailImg"),detailCat:$("detailCategory"),detailName:$("detailName"),detailDesc:$("detailDesc"),detailPrice:$("detailPrice"),qty:$("detailQty"),qtyDec:$("detailQtyDec"),qtyInc:$("detailQtyInc"),detailAdd:$("detailAddBtn"),detailBuy:$("detailBuyNowBtn")};
const money=n=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
const safe=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const categories=[...new Set(products.map(p=>p.category))];
const bannerSets={
 all:[
  {title:"TOOLS FOR BETTER WORK",sub:"Pilihan peralatan teknik untuk mendukung pekerjaan konstruksi, survei, dan lapangan.",img:"https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1600&q=90"},
  {title:"COMPLETE TOOLS, BETTER RESULTS",sub:"Temukan kebutuhan proyek dalam satu katalog TechCan.",img:"https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=90"},
  {title:"READY FOR EVERY PROJECT",sub:"Peralatan kerja, instrumen, dan perlengkapan keselamatan.",img:"https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1600&q=90"}
 ],
 "Alat Ukur":[
  {title:"PRECISION IN EVERY DETAIL",sub:"Instrumen survei dan alat ukur untuk hasil pekerjaan yang akurat.",img:"https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1600&q=90"},
  {title:"MEASURE WITH CONFIDENCE",sub:"Peralatan pengukuran untuk kebutuhan proyek dan pemetaan.",img:"https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=90"}
 ],
 "Perkakas Listrik":[
  {title:"POWER YOUR WORK",sub:"Perkakas listrik untuk mendukung pekerjaan konstruksi lebih efisien.",img:"https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1600&q=90"},
  {title:"BUILT TO GET IT DONE",sub:"Solusi alat kerja bertenaga untuk kebutuhan proyek.",img:"https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1600&q=90"}
 ],
 "Keselamatan Kerja":[
  {title:"SAFETY FIRST, ALWAYS",sub:"Perlengkapan keselamatan untuk mendukung perlindungan pekerja di lapangan.",img:"https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=1600&q=90"},
  {title:"PROTECT EVERY WORKDAY",sub:"Pilih perlengkapan safety sesuai kebutuhan pekerjaan.",img:"https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=90"}
 ],
 "Perkakas Tangan":[
  {title:"THE RIGHT TOOL IN HAND",sub:"Perkakas tangan untuk pekerjaan perakitan, perawatan, dan konstruksi.",img:"https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1600&q=90"},
  {title:"DETAILS MAKE THE DIFFERENCE",sub:"Perlengkapan kerja praktis untuk hasil yang lebih rapi.",img:"https://images.unsplash.com/photo-1581147036324-c1c89c2c8b5c?auto=format&fit=crop&w=1600&q=90"}
 ],
 "Peralatan Konstruksi":[
  {title:"BUILT FOR THE FIELD",sub:"Peralatan konstruksi untuk mendukung pekerjaan proyek dari awal hingga akhir.",img:"https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=90"},
  {title:"MAKE EVERY PROJECT MOVE",sub:"Perlengkapan konstruksi untuk kebutuhan pekerjaan lapangan.",img:"https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1600&q=90"}
 ]
};
const heroCopy={
 all:{label:"ENGINEERING TOOLS",tagline:"Complete tools for better projects.",support:"Explore reliable equipment for construction, surveying, and fieldwork.",side1:["PROJECT-READY TOOLS","Everything you need to support your next project."],side2:["QUALITY FOR EVERY TASK","Practical equipment for work on site and beyond."]},
 "Alat Ukur":{label:"MEASURING TOOLS",tagline:"Measure accurately. Build confidently.",support:"Precision instruments for surveying, measurement, and dependable project results.",side1:["PRECISION INSTRUMENTS","Get accurate readings for every measurement."],side2:["SURVEY WITH CONFIDENCE","Reliable tools for field surveys and mapping."]},
 "Perkakas Listrik":{label:"POWER TOOLS",tagline:"More power. Better performance.",support:"Power tools designed to make construction, installation, and repair work more efficient.",side1:["POWER YOUR PROJECT","Get the power you need to work efficiently."],side2:["BUILT FOR PERFORMANCE","Practical power tools for demanding tasks."]},
 "Keselamatan Kerja":{label:"SAFETY EQUIPMENT",tagline:"Protect people. Work with confidence.",support:"Personal protective equipment to help keep workers safer on every job site.",side1:["WORKPLACE PROTECTION","Choose the right protection for every task."],side2:["SAFETY STARTS HERE","Support a safer and more prepared worksite."]},
 "Perkakas Tangan":{label:"HAND TOOLS",tagline:"The right tools for every detail.",support:"Dependable hand tools for assembly, maintenance, finishing, and everyday work.",side1:["TOOLS IN YOUR HANDS","Practical tools for precise everyday tasks."],side2:["MADE FOR THE DETAILS","Get neat, controlled results with the right tool."]},
 "Peralatan Konstruksi":{label:"CONSTRUCTION EQUIPMENT",tagline:"Equip your site. Move projects forward.",support:"Construction equipment to support efficient work from preparation to completion.",side1:["READY FOR THE JOBSITE","Essential equipment for on-site activities."],side2:["BUILD WITH CONFIDENCE","Support every stage of your construction project."]}
};
let banners=bannerSets.all;
function init(){
 el.category.innerHTML='<option value="all">Semua Kategori</option>'+categories.map(c=>`<option value="${safe(c)}">${safe(c)}</option>`).join("");
 el.categoryNav.innerHTML=[{value:"all",label:"Semua Produk"},...categories.map(c=>({value:c,label:c}))].map(c=>`<li class="nav-item"><a href="#allProductsSection" class="nav-link ${c.value===state.category?"active":""}" data-cat="${safe(c.value)}">${safe(c.label)}</a></li>`).join("");
 renderBanner();render();updateCart();
}
function filtered(){
 let list=products.filter(p=>{
  const q=state.search.toLocaleLowerCase("id-ID");
  return (state.category==="all"||p.category===state.category)&&(!q||`${p.name} ${p.description} ${p.category}`.toLocaleLowerCase("id-ID").includes(q));
 });
 if(state.sort==="asc")list.sort((a,b)=>a.price-b.price);
 if(state.sort==="desc")list.sort((a,b)=>b.price-a.price);
 return list;
}
function productCard(p,showBadge=false){
 return `<div class="col"><article class="product-card" data-detail="${p.id}"><div class="product-img-wrap"><span class="product-cat-tag">${safe(p.category)}</span><img src="${safe(p.image)}" alt="${safe(p.name)}" loading="lazy" onerror="this.onerror=null;this.src='https://placehold.co/600x600/e8eefb/172554?text=TechCan+Tools'"></div><div class="product-body"><div class="product-title">${safe(p.name)}</div><div class="product-desc">${safe(p.description)}</div><div class="price-wrap"><span class="price-new">${money(p.price)}</span></div><button class="btn-add-cart" type="button" data-add="${p.id}">＋ Tambah ke Keranjang</button></div></article></div>`;
}
function render(){
 const list=filtered(),total=list.length,totalPages=Math.max(1,Math.ceil(total/state.perPage));
 state.page=Math.min(state.page,totalPages);
 el.newHeading.textContent=state.category==="all"?"Produk Terbaru":"Produk Terbaru · "+state.category;
 el.specialHeading.textContent=state.category==="all"?"Produk Pilihan":"Produk Pilihan · "+state.category;
 el.allHeading.textContent=state.category==="all"?"Katalog Lengkap TechCan":"Katalog · "+state.category;
 el.newGrid.innerHTML=list.slice(0,4).map(p=>productCard(p)).join("")||'<div class="col-12 small text-muted py-3">Produk tidak ditemukan.</div>';
 el.specialGrid.innerHTML=list.slice(4,8).map(p=>productCard(p)).join("")||'<div class="col-12 small text-muted py-3">Belum ada produk pilihan.</div>';
 const start=(state.page-1)*state.perPage,shown=list.slice(start,start+state.perPage);
 el.list.innerHTML=shown.map(p=>productCard(p,true)).join("")||`<div class="col-12 text-center py-5 bg-white border"><div style="font-size:2.5rem">🔍</div><h6 class="mt-2 fw-bold">Produk tidak ditemukan</h6><p class="text-muted small mb-3">Coba kata kunci atau kategori lain.</p><button class="btn btn-sm btn-outline-secondary" id="emptyReset">Reset Filter</button></div>`;
 const emptyReset=$("emptyReset");if(emptyReset)emptyReset.addEventListener("click",reset);
 el.info.textContent=total?`Menampilkan ${start+1}–${Math.min(start+state.perPage,total)} dari ${total} produk`:"Tidak ada produk yang sesuai.";
 renderPagination(totalPages);
 el.category.value=state.category;
 el.mobileCategory.textContent=state.category==="all"?"Semua Kategori":state.category;
 document.querySelectorAll("#categoryNav [data-cat]").forEach(a=>a.classList.toggle("active",a.dataset.cat===state.category));
}
function renderPagination(total){
 const list=el.pagination;
 list.innerHTML="";
 if(total<=1)return;
 const width=window.innerWidth;
 const maxNumbers=width<=767?3:(width<=991?5:7);
 const add=(label,page,disabled=false,active=false,ariaLabel="")=>{
  const li=document.createElement("li");
  li.className=`page-item${disabled?" disabled":""}${active?" active":""}`;
  const b=document.createElement("button");
  b.type="button";b.className="page-link";b.textContent=label;b.disabled=disabled;
  if(ariaLabel)b.setAttribute("aria-label",ariaLabel);
  if(active)b.setAttribute("aria-current","page");
  if(!disabled&&!active)b.addEventListener("click",()=>{
   state.page=page;render();
   $("allProductsSection").scrollIntoView({behavior:"smooth",block:"start"});
  });
  li.appendChild(b);list.appendChild(li);
 };
 const dots=()=>{
  const li=document.createElement("li");li.className="page-item pagination-ellipsis disabled";
  li.innerHTML='<span class="page-link" aria-hidden="true">…</span>';list.appendChild(li);
 };
 add("‹",state.page-1,state.page===1,false,"Halaman sebelumnya");
 let pages=[];
 if(total<=maxNumbers+2)pages=Array.from({length:total},(_,i)=>i+1);
 else{
  const side=Math.floor(maxNumbers/2);
  let first=Math.max(2,state.page-side);
  let last=Math.min(total-1,first+maxNumbers-1);
  first=Math.max(2,last-maxNumbers+1);
  pages=[1];if(first>2)pages.push("…");
  for(let n=first;n<=last;n++)pages.push(n);
  if(last<total-1)pages.push("…");pages.push(total);
 }
 pages.forEach(n=>n==="…"?dots():add(String(n),n,false,n===state.page));
 add("›",state.page+1,state.page===total,false,"Halaman berikutnya");
}
function renderBanner(){
 banners=bannerSets[state.category]||bannerSets.all;
 const copy=heroCopy[state.category]||heroCopy.all;
 state.slide=Math.min(state.slide,banners.length-1);
 const b=banners[state.slide];
 el.hero.style.backgroundImage=`url("${b.img}")`;
 el.heroTitle.textContent=b.title;
 el.heroSub.textContent=`${copy.label} · ${copy.tagline} ${copy.support}`;
 el.sub1.style.backgroundImage=`url("${(banners[(state.slide+1)%banners.length]||b).img}")`;
 el.sub2.style.backgroundImage=`url("${(banners[(state.slide+2)%banners.length]||b).img}")`;
 el.sub1Title.textContent=copy.side1[0];
 el.sub1Text.textContent=copy.side1[1];
 el.sub2Title.textContent=copy.side2[0];
 el.sub2Text.textContent=copy.side2[1];
 el.dots.innerHTML=banners.map((_,i)=>`<span class="hero-dot ${i===state.slide?"active":""}" data-slide="${i}" role="button" tabindex="0" aria-label="Banner ${i+1}"></span>`).join("");
}
function setCategory(cat){
 state.category=cat;state.page=1;state.slide=0;
 renderBanner();render();
}
function reset(){
 state.search="";state.category="all";state.sort="default";state.page=1;state.perPage=8;state.slide=0;
 el.search.value="";el.sort.value="default";el.perPage.value="8";
 renderBanner();render();
}
function addCart(id,qty=1){cart[id]=(cart[id]||0)+qty;if(cart[id]<=0)delete cart[id];updateCart();}
function count(){return Object.values(cart).reduce((a,b)=>a+b,0);}
function total(){return Object.entries(cart).reduce((sum,[id,q])=>sum+(products.find(p=>p.id===Number(id))?.price||0)*q,0);}
function updateCart(){el.cartText.textContent=`Keranjang: ${count()} item - ${money(total())}`;renderCart();}
function renderCart(){
 const entries=Object.entries(cart);
 if(!entries.length){el.cartBody.innerHTML='<div class="text-center py-5"><div style="font-size:3rem">🛒</div><h6 class="mt-3 fw-bold">Keranjang masih kosong</h6><p class="text-muted small mb-0">Tambahkan produk pilihan Anda.</p></div>';el.cartFooter.innerHTML="";return;}
 el.cartBody.innerHTML=entries.map(([id,q])=>{const p=products.find(x=>x.id===Number(id));return `<div class="cart-row"><img class="cart-item-img" src="${safe(p.image)}" alt="${safe(p.name)}"><div class="flex-grow-1" style="min-width:120px"><h6 class="mb-1" style="font-size:.86rem">${safe(p.name)}</h6><small class="text-muted">${money(p.price)}</small></div><div class="d-flex align-items-center gap-1 ms-auto"><button class="btn btn-sm btn-outline-secondary" data-dec="${id}">−</button><span class="fw-bold px-1">${q}</span><button class="btn btn-sm btn-outline-secondary" data-inc="${id}">+</button></div><div class="fw-bold small text-primary">${money(p.price*q)}</div><button class="btn btn-sm btn-outline-danger" data-del="${id}">🗑️</button></div>`;}).join("");
 el.cartFooter.innerHTML=`<div class="w-100 d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2"><div><span class="text-muted small">Total (${count()} item):</span><div class="fs-5 fw-bold">${money(total())}</div></div><div class="d-flex gap-2"><button class="btn btn-outline-secondary" data-bs-dismiss="modal">Lanjut Belanja</button><button class="btn btn-primary" id="checkoutBtn">Checkout</button></div></div>`;
 $("checkoutBtn").addEventListener("click",checkout);
}
function openDetail(id){
 const p=products.find(x=>x.id===Number(id));if(!p)return;detailId=p.id;detailQty=1;
 el.detailImg.src=p.image;el.detailImg.onerror=()=>{el.detailImg.onerror=null;el.detailImg.src="https://placehold.co/600x600/e8eefb/172554?text=TechCan+Tools";};
 el.detailCat.textContent=p.category;el.detailName.textContent=p.name;el.detailDesc.textContent=p.description;el.detailPrice.textContent=money(p.price);el.qty.textContent=detailQty;
 bootstrap.Modal.getOrCreateInstance($("productDetailModal")).show();
}
function checkout(){if(!count())return;alert(`Checkout demo\\n${count()} item\\nTotal: ${money(total())}\\n\\nIntegrasi pembayaran belum diaktifkan.`);}
function showCart(){renderCart();bootstrap.Modal.getOrCreateInstance($("cartModal")).show();}
el.categoryNav.addEventListener("click",e=>{const a=e.target.closest("[data-cat]");if(a){e.preventDefault();setCategory(a.dataset.cat);const nav=$("mainNavCollapse");if(nav.classList.contains("show"))bootstrap.Collapse.getOrCreateInstance(nav).hide();}});
el.category.addEventListener("change",e=>setCategory(e.target.value));
el.search.addEventListener("input",e=>{state.search=e.target.value;state.page=1;render();});
el.searchBtn.addEventListener("click",()=>{state.search=el.search.value;state.page=1;render();});
el.sort.addEventListener("change",e=>{state.sort=e.target.value;state.page=1;render();});
el.perPage.addEventListener("change",e=>{state.perPage=Number(e.target.value);state.page=1;render();});
el.reset.addEventListener("click",reset);
el.prev.addEventListener("click",()=>{state.slide=(state.slide+banners.length-1)%banners.length;renderBanner();});
el.next.addEventListener("click",()=>{state.slide=(state.slide+1)%banners.length;renderBanner();});
el.dots.addEventListener("click",e=>{const dot=e.target.closest("[data-slide]");if(dot){state.slide=Number(dot.dataset.slide);renderBanner();}});
setInterval(()=>{state.slide=(state.slide+1)%banners.length;renderBanner();},6500);
document.addEventListener("click",e=>{const add=e.target.closest("[data-add]");if(add){e.stopPropagation();addCart(Number(add.dataset.add));return;}const card=e.target.closest("[data-detail]");if(card)openDetail(card.dataset.detail);});
el.cartBtn.addEventListener("click",showCart);$("footerCartLink").addEventListener("click",e=>{e.preventDefault();showCart();});
el.cartBody.addEventListener("click",e=>{const inc=e.target.closest("[data-inc]"),dec=e.target.closest("[data-dec]"),del=e.target.closest("[data-del]");if(inc)addCart(Number(inc.dataset.inc));if(dec)addCart(Number(dec.dataset.dec),-1);if(del){delete cart[del.dataset.del];updateCart();}});
el.qtyDec.addEventListener("click",()=>{detailQty=Math.max(1,detailQty-1);el.qty.textContent=detailQty;});
el.qtyInc.addEventListener("click",()=>{detailQty++;el.qty.textContent=detailQty;});
el.detailAdd.addEventListener("click",()=>{if(detailId)addCart(detailId,detailQty);bootstrap.Modal.getOrCreateInstance($("productDetailModal")).hide();});
el.detailBuy.addEventListener("click",()=>{if(detailId)addCart(detailId,detailQty);bootstrap.Modal.getOrCreateInstance($("productDetailModal")).hide();setTimeout(showCart,250);});
init();
})();