import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.155.0/build/three.module.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.155.0/examples/jsm/loaders/GLTFLoader.js";


// carLoader.js
export function loadCar(scene) {
  return new Promise((resolve) => {
    const loader = new THREE.GLTFLoader();

    loader.load(
      "./assets/car.glb",
      (gltf) => {
        const car = gltf.scene;

        // Scale & position (adjust if needed)
        car.scale.set(1.2, 1.2, 1.2);
        car.position.set(0, 0, 0);

        scene.add(car);
        resolve(car);
      },
      undefined,
      (error) => {
        console.error("Error loading GLB:", error);
      }
    );
  });
}
