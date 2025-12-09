import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';

const mouse = { x: 0, y: 0 };

window.addEventListener('mousemove', (event) => {
  // normaliza valores para o range -1..1
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1.5;
});

const canvas = document.querySelector('#c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x000000);
renderer.setPixelRatio(window.devicePixelRatio);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 1000);
camera.position.set(0, 20, 30);

// função simples para alterar o ponto que a câmera olha (caso ThreeScene não esteja montado)
window.changeCameraLookAt = (x = 0, y = 0, z = 0) => {
  if (camera) camera.lookAt(x, y, z);
};

RectAreaLightUniformsLib.init();
let rectLight = new THREE.RectAreaLight(0xffffff, 1, 12, 2); 
// parâmetros: cor, intensidade, largura, altura

rectLight.position.set(0, 30, 5);  // posição
rectLight.lookAt(0, 0, 0);        // direção que ilumina
scene.add(rectLight);


function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

// Adicione esta função ao seu código Three.js:
function changeLightColorOnRoute(colorHex) {
  if (rectLight) {
    rectLight.color.set(colorHex);
  }
}

// Se você estiver usando módulos (import/export), torne a função global:
window.changeLightColorOnRoute = changeLightColorOnRoute;

function animate() {
  requestAnimationFrame(animate);
  onWindowResize();

  // desloca a luz em relação ao mouse
  rectLight.position.x = mouse.x * 30;  // multiplica para ampliar o movimento
  rectLight.position.y = 5 + mouse.y * 20;
  rectLight.lookAt(0, 0, 0);            // mantém a luz apontando para o centro da cena
  
  renderer.render(scene, camera);
}
animate();




