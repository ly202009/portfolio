const minScale = 0.5;
const maxScale = 1;
const minOpacity = 0.5;
const maxOpacity = 1;
var rotationSpeed = 0.25;

const container = document.querySelector(".about-icons");

function calculateCarousel(rotation, icon, total){
  // Use carousel rotation and icon position to calculate position of the icon;
  const localRotation = rotation + 2 * Math.PI * (icon.style.getPropertyValue("--i")/total);
  // Use sin to determine the position between one side to the other within the box as well as cosine for depth
  const depthRatio = (Math.cos(localRotation) + 1)/2;
  // const positionRatio = (Math.sin(localRotation) + 1)/2;

  // icon.style.left = `${positionRatio * 100}%`;

  const x = Math.sin(localRotation) * container.clientWidth / 2;

  icon.style.transform = `scale(${depthRatio * (maxScale - minScale) + minScale}) translate(-50%, 0) translate(${x}px, 0px)`;
  icon.style.zIndex = Math.floor(depthRatio * 100);
  icon.style.opacity = minOpacity + (maxOpacity - minOpacity) * depthRatio;
}

const icons = document.querySelectorAll(".about-icon");

let lastTime = 0;

function updateSpin(timestamp, rotation){ // why was this so hard to figure out
  const deltaTime = (timestamp - lastTime)/1000;
  lastTime = timestamp;
  icons.forEach((icon) => calculateCarousel(rotation, icon, icons.length));
  requestAnimationFrame((timestamp) => updateSpin(timestamp, rotation+(rotationSpeed * deltaTime))); // Modified to calculate the amount of rotation in radians per second
}

updateSpin(0, 0);