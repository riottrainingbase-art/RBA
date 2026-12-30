"use strict";
(() => {
  const search = document.querySelector("#search");
  const audience = document.querySelector("#audience");
  const chips = Array.from(document.querySelectorAll("[data-category]"));
  const cards = Array.from(document.querySelectorAll("[data-article]"));
  const result = document.querySelector("#result-count");
  const empty = document.querySelector("#empty");
  let category="すべて";
  const normalize = s => s.normalize("NFKC").trim().toLocaleLowerCase("ja");
  function update(){
    const words=normalize(search.value).split(/\s+/).filter(Boolean);
    let n=0;
    for(const card of cards){
      const match=(category==="すべて"||card.dataset.group===category)
        &&(audience.value==="すべて"||card.dataset.audiences.split("|").includes(audience.value))
        &&words.every(word=>normalize(card.dataset.search).includes(word));
      card.hidden=!match; if(match)n++;
    }
    result.textContent=n+"件の記事";
    empty.hidden=n!==0;
  }
  function choose(value){category=value; chips.forEach(el=>el.setAttribute("aria-pressed",String(el.dataset.category===value)));update();}
  chips.forEach(el=>el.addEventListener("click",()=>choose(el.dataset.category)));
  search.addEventListener("input",update);
  audience.addEventListener("change",update);
  document.querySelector("#reset").addEventListener("click",()=>{search.value="";audience.value="すべて";choose("すべて");search.focus();});
  update();
})();
