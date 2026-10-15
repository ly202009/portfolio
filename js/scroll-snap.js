const hero = document.querySelector("#hero");

let isSnapping = false;

window.addEventListener("wheel", (e) => {
  e.preventDefault();
  console.log(isSnapping);
  if(isSnapping){
    return;
  }

  const heroBottom = hero.getBoundingClientRect().bottom + window.scrollY;
  console.log(e.deltaY);
  console.log(window.scrollY);
  console.log(heroBottom);
  if(window.scrollY <= heroBottom && e.deltaY > 0) { // Snap to bottom
    snapTo(heroBottom);
  }else if(window.scrollY > 5 && window.scrollY < heroBottom + 10 && e.deltaY < 0){ // Snap to top
    snapTo(0);
  }
}, {passive: true});

function snapTo(position){
  isSnapping = true;

  window.scrollTo({
    top: position,
    behavior: "smooth"
  });

  // setTimeout(() => {
  //       isSnapping = false;
  // }, 1000);

  function waitUntilScrolled(){
    if(Math.abs(window.scrollY - position) <= 2){
      isSnapping = false;
    }else{
      requestAnimationFrame(waitUntilScrolled);
    }
  }

  requestAnimationFrame(waitUntilScrolled);
}
