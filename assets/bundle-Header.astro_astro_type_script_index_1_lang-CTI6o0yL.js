import{s as q}from"./bundle-cart-Ca7pvTzF.js";import{S as T}from"./bundle-searchEngine-vVtjL13c.js";import{f as E}from"./bundle-urlFormatter-b97AX3u2.js";let b=null;document.addEventListener("astro:page-load",()=>{const l=document.getElementById("header-cart-btn");if(document.querySelector(".cart-count"),l){const a=l.cloneNode(!0);l.parentNode?.replaceChild(a,l),a.addEventListener("click",r=>{r.preventDefault(),document.dispatchEvent(new CustomEvent("open-cart"))})}b&&b(),b=q(a=>{const r=document.querySelector(".cart-count");if(r){const h=a.reduce((v,y)=>v+y.quantity,0);r.textContent=h.toString(),h>0?r.classList.add("visible"):r.classList.remove("visible")}})});document.addEventListener("astro:page-load",async()=>{const l=T.getInstance(),a=document.documentElement.lang||"tr",r={tr:"Sonuç bulunamadı",en:"No results found",ar:"لم يتم العثور على نتائج"},h={tr:"Tüm sonuçları gör",en:"View all results",ar:"عرض جميع النتائج"},v={tr:"Kategori",en:"Category",ar:"فئة"};function y(c,o){const s=document.querySelector(c),t=document.getElementById(o);!s||!t||(s.addEventListener("focus",()=>l.init()),s.addEventListener("input",async n=>{const i=n.target.value.trim();if(!i){t.classList.remove("active");return}await l.init();const u={q:i,brand:[],inStock:!1,contactPrice:!1,minPrice:0,maxPrice:1/0},g=l.search(u);S(g,t,i)}),document.addEventListener("click",n=>{!s.contains(n.target)&&!t.contains(n.target)&&t.classList.remove("active")}))}function S(c,o,s){const n=`${"/".replace(/\/$/,"")}${a==="tr"?"":`/${a}`}`,i=`${n}/arama?q=${encodeURIComponent(s)}`;if(c.products.length===0&&c.categories.length===0){o.innerHTML=`
          <div class="search-no-results">
            <span>${r[a]||r.tr}</span>
          </div>
        `,o.classList.add("active");return}const u=c.categories.slice(0,3),g=c.products.slice(0,12);let m="";if(u.forEach(e=>{const p=e[`title_${a}`]||e.title_tr||e.id,d=`${n}/${E(e.id)}`;m+=`
          <a href="${d}" class="search-result-item category-item">
            <div class="search-result-info">
              <span class="search-result-id">${e.id}</span>
              <span class="search-result-title">${p}</span>
            </div>
            <span class="type-badge">${v[a]||v.tr}</span>
          </a>
        `}),g.forEach(e=>{const p=e[`title_${a}`]||e.title_tr||e.id,d=`${n}/${E(e.id)}`;m+=`
          <a href="${d}" class="search-result-item">
            <div class="search-result-info">
              <span class="search-result-id">${e.id}</span>
              <span class="search-result-title">${p}</span>
            </div>
          </a>
        `}),c.totalProducts>0){const e=h[a]||h.tr;m+=`
          <div class="search-results-footer">
            <a href="${i}" class="search-view-all-link">
              <span>${e} (${c.totalProducts})</span>
              <span class="arrow-icon">→</span>
            </a>
          </div>
        `}o.innerHTML=m,o.classList.add("active")}if(y('.header-search.desktop-search input[name="q"]',"headerSearchResultsDesktop"),y('.mobile-search input[name="q"]',"headerSearchResultsMobile"),window.innerWidth>992){const c=document.querySelectorAll(".has-sub-category");let o=new Map;c.forEach(s=>{const t=s.querySelector(":scope > .sub-category");t&&(s.addEventListener("mouseenter",()=>{let n=s;for(;n;){const e=n._menuId;e&&o.has(e)&&(clearTimeout(o.get(e)),o.delete(e)),n=n.parentElement?.closest(".has-sub-category")}t.classList.add("is-open");const i=t.getBoundingClientRect(),u=window.innerHeight,g=s.parentElement?.classList.contains("nav-list"),m=!!s.closest(".ergin-mega-panel");if(g){t.classList.add("ergin-mega-panel");const e=()=>{const d=[t.querySelector(":scope > ul"),s.querySelector(".category-level-3"),s.querySelector(".category-level-4")].filter(f=>f&&window.getComputedStyle(f).display!=="none");let L=0;const C=t.getBoundingClientRect().top;d.forEach(f=>{const $=f.getBoundingClientRect().top-C+f.scrollHeight;$>L&&(L=$)});const w=u-i.top-40;t.style.height=`${Math.min(L+20,w)}px`};setTimeout(e,50),s.querySelectorAll("li").forEach(d=>{d.addEventListener("mouseenter",()=>setTimeout(e,10)),d.addEventListener("mouseleave",()=>setTimeout(e,100))})}else if(m)t.style.top="";else{t.classList.remove("ergin-mega-panel");const e=t.getBoundingClientRect();if(e.bottom>u-20){const p=e.bottom-(u-20);t.style.top=`-${p}px`}else t.style.top="-10px"}}),s.addEventListener("mouseleave",()=>{const n=s._menuId||Math.random();s._menuId=n;const i=setTimeout(()=>{t.classList.remove("is-open"),t.style.height=""},50);o.set(n,i)}))})}});
