import{S as y}from"./bundle-searchEngine-vVtjL13c.js";import{f as $}from"./bundle-urlFormatter-b97AX3u2.js";document.addEventListener("astro:page-load",async()=>{const l=y.getInstance(),c=document.querySelector('.hero-search input[name="q"]'),t=document.getElementById("heroSearchResults"),a=document.documentElement.lang||"tr";if(!c||!t)return;const u={tr:"Sonuç bulunamadı",en:"No results found",ar:"لم يتم العثور على نتائج"},p={tr:"Tüm sonuçları gör",en:"View all results",ar:"عرض جميع النتائج"},h={tr:"Kategori",en:"Category",ar:"فئة"},g=(e,n)=>{const r=`${"/".replace(/\/$/,"")}${a==="tr"?"":`/${a}`}`,v=`${r}/arama?q=${encodeURIComponent(n)}`;if(e.products.length===0&&e.categories.length===0){t.innerHTML=`
          <div class="search-no-results">
            <span>${u[a]||u.tr}</span>
          </div>
        `,t.classList.add("active");return}const m=e.categories.slice(0,3),L=e.products.slice(0,12);let i="";if(m.forEach(s=>{const o=s[`title_${a}`]||s.title_tr||s.id,d=`${r}/${$(s.id)}`;i+=`
          <a href="${d}" class="search-result-item category-item">
            <div class="search-result-info">
              <span class="search-result-id">${s.id}</span>
              <span class="search-result-title">${o}</span>
            </div>
            <span class="type-badge">${h[a]||h.tr}</span>
          </a>
        `}),L.forEach(s=>{const o=s[`title_${a}`]||s.title_tr||s.id,d=`${r}/${$(s.id)}`;i+=`
          <a href="${d}" class="search-result-item">
            <div class="search-result-info">
              <span class="search-result-id">${s.id}</span>
              <span class="search-result-title">${o}</span>
            </div>
          </a>
        `}),e.totalProducts>0){const s=p[a]||p.tr;i+=`
          <div class="search-results-footer">
            <a href="${v}" class="search-view-all-link">
              <span>${s} (${e.totalProducts})</span>
              <span class="arrow-icon">→</span>
            </a>
          </div>
        `}t.innerHTML=i,t.classList.add("active")};c.addEventListener("focus",()=>l.init()),c.addEventListener("input",async e=>{const n=e.target.value.trim();if(!n){t.classList.remove("active");return}await l.init();const f={q:n,brand:[],inStock:!1,contactPrice:!1,minPrice:0,maxPrice:1/0},r=l.search(f);g(r,n)}),document.addEventListener("click",e=>{!c.contains(e.target)&&!t.contains(e.target)&&t.classList.remove("active")})});
