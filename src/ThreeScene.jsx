import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';

let rectLight = null;
// ALTERADO: Não precisamos mais de 'statueModel'. Vamos usar 'currentModel'
let currentModel = null;
let renderer = null;
let camera = null;
let animationFrameId = null;

let scene = null;
// NOVO: Um objeto para guardar todos os modelos pré-carregados
let loadedModels = {};

// Posições alvo e lookAt (baseado no seu AnimatedRoutes)
let targetCameraPos = new THREE.Vector3(0, 20, 30);
let targetLookAt = new THREE.Vector3(0, 20, 0);
const currentLookAt = new THREE.Vector3().copy(targetLookAt);

const POSITION_LERP_FACTOR = 0.08;
const LOOK_LERP_FACTOR = 0.08;
const LIGHT_LERP_FACTOR = 0.08;

// --- Funções globais ---
window.changeLightColorOnRoute = (hex) => rectLight?.color.set(hex);
window.changeCameraTo = (pos, look) => {
    targetCameraPos.copy(pos);
    targetLookAt.copy(look);
};

// NOVO: Função helper para aplicar materiais (evita repetição)
const applyMaterialAndSettings = (model) => {
    model.traverse((n) => {
        if (n.isMesh) {
            n.material = new THREE.MeshStandardMaterial({
                map: n.material?.map || null,
                normalMap: n.material?.normalMap || null,
                roughness: 0.5,
                metalness: 0.8,
                color: new THREE.Color(0xffffff),
            });
        }
    });
};

// ALTERADO: A nova função changeModel apenas alterna a visibilidade
window.changeModel = (modelName) => {
    // 1. Esconde o modelo atual (se houver um)
    if (currentModel) {
        currentModel.visible = false;
    }

    // 2. Mostra o novo modelo (se já estiver carregado)
    const newModel = loadedModels[modelName];
    if (newModel) {
        newModel.visible = true;
        currentModel = newModel; // Atualiza a referência do modelo ativo
    }
};


function ThreeScene() {
    const mountRef = useRef(null);
    const mouseRef = useRef(new THREE.Vector2(0, 0));
    const interpolatedMouseRef = useRef(new THREE.Vector2(0, 0));

    useEffect(() => {
        const width = window.innerWidth;
        const height = window.innerHeight;

        if (renderer) return;

        renderer = new THREE.WebGLRenderer({ canvas: mountRef.current, antialias: true });
        if ('outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.setSize(width, height);
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.setClearColor(0x000000);

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(45, width / height, 1, 1000);
        camera.position.copy(targetCameraPos);

        // Luzes
        RectAreaLightUniformsLib.init();
        rectLight = new THREE.RectAreaLight(0xffffff, 1, 12, 10);
        rectLight.position.set(0, 30, 5);
        rectLight.lookAt(0, 0, 0);
        scene.add(rectLight);

        // --- NOVO: PRÉ-CARREGAMENTO DE MODELOS ---
        const loader = new GLTFLoader().setPath('./public/assets/');
        
        // Define os modelos e suas posições (baseado no seu AnimatedRoutes 'look')
        const modelsToLoad = [
            { name: 'statue.glb',   pos: { x: 0, y: 0, z: 0 } },
        ];

        modelsToLoad.forEach((item) => {
            loader.load(item.name, ({ scene: model }) => {
                // 1. Aplica materiais
                applyMaterialAndSettings(model);
                
                // 2. Define a posição dele no "mundo"
                model.position.set(item.pos.x, item.pos.y, item.pos.z);
                
                // 3. Esconde por padrão
                model.visible = false;
                
                // 4. Armazena e adiciona na cena
                loadedModels[item.name] = model;
                scene.add(model);

                // 5. Se for o modelo inicial ('statue.glb'), torna visível
                if (item.name === 'statue.glb') {
                    model.visible = true;
                    currentModel = model;
                }
            });
        });
        // --- FIM DO PRÉ-CARREGAMENTO ---

        // Resize
        const onResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', onResize);

        // Mouse
        const onMouseMove = (e) => {
            mouseRef.current.set(
                (e.clientX / window.innerWidth) * 2 - 1,
                -(e.clientY / window.innerHeight) * 2 + 1.5
            );
        };
        window.addEventListener('mousemove', onMouseMove);

        // Loop de animação
        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);

            // Câmera suave
            camera.position.lerp(targetCameraPos, POSITION_LERP_FACTOR);
            currentLookAt.lerp(targetLookAt, LOOK_LERP_FACTOR);
            camera.lookAt(currentLookAt);

            // Luz suave
            interpolatedMouseRef.current.lerp(mouseRef.current, LIGHT_LERP_FACTOR);
            const m = interpolatedMouseRef.current;
            if (rectLight) {
                rectLight.position.x = m.x * 30;
                rectLight.position.y = 5 + m.y * 20;
                rectLight.lookAt(0, 0, 0);
            }
            
            // ALTERADO: Gira apenas o modelo que está visível
            if (currentModel) {
                 currentModel.rotation.y += 0.002;
            }

            renderer.render(scene, camera);
        };
        animate();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', onResize);
            window.removeEventListener('mousemove', onMouseMove);
            renderer?.dispose();
            renderer = null;
        };
    }, []);

    return <canvas ref={mountRef} style={{ position: 'fixed', top: 0, left: 0, zIndex: -1, display: 'block' }} />;
}

export default ThreeScene;