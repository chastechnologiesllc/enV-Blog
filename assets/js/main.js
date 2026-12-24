/* enV Blog — behaviour
   ------------------------------------------------------------------
   Search, category filters, article reader, token estimator,
   tutorial cards, Scene Studio style tabs, scroll reveal, and
   nav highlighting. Content data lives in assets/js/data.js,
   which index.html loads immediately before this file. */

var state={category:"All",query:""};
var grid=document.getElementById("articleGrid"),filtersEl=document.getElementById("filters"),resultLine=document.getElementById("resultLine"),emptyState=document.getElementById("emptyState"),searchInput=document.getElementById("searchInput");
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
function cardHTML(a){return '<button type="button" class="card" data-open-article="'+a.id+'" aria-label="Read: '+esc(a.title)+'"><span class="card-art" aria-hidden="true"><img src="assets/img/env-logo.png" alt="" width="1062" height="456" loading="lazy" /></span><span class="card-top"><span class="cat-label">'+esc(a.category)+'</span><span class="read-time">'+a.read+'</span></span><h3>'+esc(a.title)+'</h3><p>'+esc(a.excerpt)+'</p><span class="card-foot"><span class="date">'+a.date+'</span><span class="read">Read article →</span></span></button>';}
function renderFilters(){var names=["All"].concat(CATEGORIES.map(function(c){return c.name;}));filtersEl.innerHTML=names.map(function(n){return '<button type="button" class="filter-btn" data-category="'+esc(n)+'" aria-pressed="'+(state.category===n)+'">'+esc(n)+'</button>';}).join("");}
function filtered(){var q=state.query.trim().toLowerCase();return ARTICLES.filter(function(a){if(state.category!=="All"&&a.category!==state.category)return false;if(!q)return true;var hay=(a.title+" "+a.excerpt+" "+a.category+" "+a.tags).toLowerCase();return q.split(/\s+/).every(function(w){return hay.indexOf(w)!==-1;});});}
function render(){renderFilters();var list=filtered();grid.innerHTML=list.map(cardHTML).join("");emptyState.hidden=list.length!==0;grid.style.display=list.length?"grid":"none";var label=list.length===1?"1 article":list.length+" articles";if(state.category!=="All")label+=" in "+state.category;if(state.query.trim())label+=' matching "'+state.query.trim()+'"';resultLine.innerHTML=esc(label)+((state.category!=="All"||state.query.trim())?' <button type="button" id="resetLine">Clear</button>':"");var r=document.getElementById("resetLine");if(r)r.addEventListener("click",clearAll);}
function clearAll(){state.category="All";state.query="";searchInput.value="";render();}
function goArticles(){document.getElementById("articles").scrollIntoView({behavior:"smooth",block:"start"});}
function setCategory(name,scroll){state.category=name;render();if(scroll)goArticles();}
filtersEl.addEventListener("click",function(e){var b=e.target.closest("[data-category]");if(b)setCategory(b.getAttribute("data-category"),false);});
document.getElementById("clearFilters").addEventListener("click",clearAll);
searchInput.addEventListener("input",function(){state.query=searchInput.value;render();});
document.getElementById("searchForm").addEventListener("submit",function(e){e.preventDefault();state.query=searchInput.value;render();goArticles();});
document.querySelectorAll("[data-search]").forEach(function(b){b.addEventListener("click",function(){searchInput.value=b.getAttribute("data-search");state.query=searchInput.value;state.category="All";render();goArticles();});});
function articleCount(n){return ARTICLES.filter(function(a){return a.category===n;}).length;}
document.getElementById("catGrid").innerHTML=CATEGORIES.map(function(c){var n=articleCount(c.name);return '<button type="button" class="cat-tile" data-cat-tile="'+esc(c.name)+'"><span class="cat-art" aria-hidden="true"><svg width="104" height="104" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">'+c.icon+'</svg></span><span class="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+c.icon+'</svg></span><h3>'+esc(c.name)+'</h3><p>'+esc(c.blurb)+'</p><span class="go">View articles → <span>· '+n+(n===1?" guide":" guides")+'</span></span></button>';}).join("");
document.getElementById("footerCats").innerHTML=CATEGORIES.map(function(c){return '<li><button type="button" data-cat-tile="'+esc(c.name)+'">'+esc(c.name)+'</button></li>';}).join("");
document.addEventListener("click",function(e){var t=e.target.closest("[data-cat-tile]");if(t){state.query="";searchInput.value="";setCategory(t.getAttribute("data-cat-tile"),true);}});
var range=document.getElementById("tokenRange"),out=document.getElementById("tokenOut"),ref=document.getElementById("tokenRef");
function updateEstimator(){var t=parseInt(range.value,10);out.textContent=t.toLocaleString("en-US");ref.textContent="≈ $"+(t/100).toFixed(2)+" reference value";}
range.addEventListener("input",updateEstimator);updateEstimator();
var homeView=document.getElementById("homeView"),reader=document.getElementById("reader"),progress=document.getElementById("progress"),lastScroll=0;
function openArticle(id){var a=ARTICLES.filter(function(x){return x.id===id;})[0];if(!a)return;lastScroll=window.scrollY;
document.getElementById("readerCategory").textContent=a.category;
document.getElementById("readerTitle").textContent=a.title;
document.getElementById("readerStandfirst").textContent=a.excerpt;
document.getElementById("readerDate").textContent=a.date;
document.getElementById("readerRead").textContent=a.read;
var html=a.body.map(function(s){return "<h2>"+esc(s[0])+"</h2><p>"+esc(s[1])+"</p>";}).join("");
html+='<div class="takeaways"><h3>Key takeaways</h3><ul>'+a.takeaways.map(function(t){return '<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span>'+esc(t)+'</span></li>';}).join("")+"</ul></div>";
document.getElementById("readerBody").innerHTML=html;
document.getElementById("readerCtaTitle").textContent=a.ctaTitle;
document.getElementById("readerCtaText").textContent=a.ctaText;
var link=document.getElementById("readerCtaLink");link.textContent=a.ctaLabel;link.href=a.ctaHref;
var related=ARTICLES.filter(function(x){return x.id!==a.id&&x.category===a.category;}).concat(ARTICLES.filter(function(x){return x.id!==a.id&&x.category!==a.category;})).slice(0,3);
document.getElementById("relatedGrid").innerHTML=related.map(cardHTML).join("");
document.title=a.title+" | enV Blog";homeView.style.display="none";reader.classList.add("open");window.scrollTo(0,0);
document.getElementById("readerTitle").focus({preventScroll:true});updateProgress();}
var HOME_TITLE=document.title;
function closeArticle(){document.title=HOME_TITLE;reader.classList.remove("open");homeView.style.display="";homeView.classList.remove("view-in");void homeView.offsetWidth;homeView.classList.add("view-in");progress.style.width="0";window.scrollTo(0,lastScroll);}
document.addEventListener("click",function(e){var o=e.target.closest("[data-open-article]");if(o)openArticle(o.getAttribute("data-open-article"));});
document.getElementById("backBtn").addEventListener("click",closeArticle);
document.getElementById("logoHome").addEventListener("click",function(e){e.preventDefault();if(reader.classList.contains("open"))closeArticle();window.scrollTo({top:0,behavior:"smooth"});});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&reader.classList.contains("open"))closeArticle();});
function updateProgress(){if(!reader.classList.contains("open")){progress.style.width="0";return;}var max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?Math.min(100,(window.scrollY/max)*100):0)+"%";}
window.addEventListener("scroll",updateProgress,{passive:true});
function tutorialHTML(t){var id=(YOUTUBE_TUTORIALS[t.slug]||"").trim();var thumb;
if(id){thumb='<div class="tutorial-thumb"><iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?rel=0" title="'+esc(t.tool)+' tutorial on YouTube" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>';}
else{thumb='<button type="button" class="tutorial-thumb" data-tutorial="'+t.slug+'" aria-label="Play the '+esc(t.tool)+' tutorial"><span class="thumb-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+t.icon+'</svg></span><span class="thumb-tool">'+esc(t.tool)+'</span><span class="thumb-play"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg></span></button>';}
return '<article class="tutorial-card" data-slug="'+t.slug+'">'+thumb+'<div class="tutorial-body"><p class="cat-label">'+esc(t.category)+'</p><h3>'+esc(t.title)+'</h3><p>'+esc(t.blurb)+'</p><div class="tutorial-foot"><span class="state">'+(id?"Watch on YouTube":"Tutorial coming soon")+'</span><a href="'+t.href+'" target="_blank" rel="noopener">Open tool →</a></div></div></article>';}
document.getElementById("tutorialGrid").innerHTML=TUTORIALS.map(tutorialHTML).join("");
document.getElementById("tutorialGrid").addEventListener("click",function(e){var b=e.target.closest("[data-tutorial]");if(!b)return;var t=TUTORIALS.filter(function(x){return x.slug===b.getAttribute("data-tutorial");})[0];if(t&&t.slug==="scene-studio"){window.open("https://www.instagram.com/reel/DhLZoW1HijS/","_blank","noopener");return;}document.getElementById("watchNote").textContent=(t?t.tool:"This")+" tutorial is coming soon — follow enV on YouTube @env_animation and Instagram @env_animation to catch it when it lands.";});
var showcase=document.getElementById("showcase");
var switchTimer=null;
document.querySelectorAll(".style-tab").forEach(function(tab){tab.addEventListener("click",function(){var key=tab.getAttribute("data-style");var data=SHOWCASE_STYLES[key];if(!data||!showcase||showcase.getAttribute("data-style")===key)return;
document.querySelectorAll(".style-tab").forEach(function(t){var active=t===tab;t.classList.toggle("is-active",active);t.setAttribute("aria-pressed",active?"true":"false");});
showcase.classList.add("is-switching");clearTimeout(switchTimer);
switchTimer=setTimeout(function(){showcase.setAttribute("data-style",key);document.getElementById("showcaseStyleName").textContent=data[0];document.getElementById("showcaseTitle").textContent=data[1];document.getElementById("showcaseSub").textContent=data[2];showcase.classList.remove("is-switching");},180);});});
/* Deep-link search: /?q=JSON (the SearchAction target in the JSON-LD) */
(function(){try{var q=new URLSearchParams(window.location.search).get("q");if(q){searchInput.value=q;state.query=q;}}catch(e){}})();
render();
/* Scroll reveal — only hides elements when JS + IntersectionObserver are available,
   so content is never stuck invisible. */
(function(){
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce||!("IntersectionObserver" in window))return;
  var els=document.querySelectorAll(".section-head,.featured,.tutorial-card,.post-card,.social-link,.cat-tile,.token-card,.step,.cta-band,.filters");
  var io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){io.unobserve(en.target);if(en.target.animate)en.target.animate([{opacity:0,transform:"translateY(24px)"},{opacity:1,transform:"translateY(0)"}],{duration:700,delay:en.target._rd||0,easing:"cubic-bezier(.22,.8,.3,1)",fill:"backwards"});}});},{threshold:0,rootMargin:"0px 0px 90px 0px"});
  els.forEach(function(el,i){el._rd=(i%3)*70;io.observe(el);});
  /* Nav active state */
  var links=document.querySelectorAll('nav.main a[href^="#"],.mobile-nav a[href^="#"]');
  var spy=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){links.forEach(function(a){a.classList.toggle("is-active",a.getAttribute("href")==="#"+en.target.id);});}});},{rootMargin:"-35% 0px -55% 0px"});
  ["watch","featured","articles","categories","token"].forEach(function(id){var sec=document.getElementById(id);if(sec)spy.observe(sec);});
})();
