// main.js
import { createScene } from "./scene.js";
import { loadCar } from "./carLoader.js";

const { scene, camera, renderer, controls } = createScene();

let carModel = null;

loadCar(scene).then((car) => {
  carModel = car;
});

// Render loop
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}

animate();

// Resize handling
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
