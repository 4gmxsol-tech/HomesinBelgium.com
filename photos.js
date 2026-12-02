(function(){
fetch('/data/listings.json').then(function(r){return r.json()}).then(function(d){
  var list=(d.listings||[]).slice(0,3),tries=0;
  (function paint(){
    var els=document.querySelectorAll('.property-image');
    if(!els.length&&tries++<20)return setTimeout(paint,150);
    els.forEach(function(el,i){if(list[i]&&list[i].image)el.style.backgroundImage='url(\''+list[i].image+'\')';});
  })();
}).catch(function(){});
var f=document.querySelector('footer');
if(f){var p=document.createElement('p');p.className='photo-credit';p.innerHTML='City photos: free stock from <a href="https://www.pexels.com" rel="noopener">Pexels</a>.';f.appendChild(p);}
})();
