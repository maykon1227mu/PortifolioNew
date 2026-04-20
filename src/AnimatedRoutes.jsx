    import { useEffect } from 'react';
import * as THREE from 'three';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

// Importação das páginas
import App from './App.jsx';
import Introduction from './introduction.jsx';
import Habilits from './habilits.jsx';
import Info from './info.jsx';
import Projects from './projects.jsx';

const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, transition: { duration: 0.4 } }
};

function AnimatedRoutes() {
    const location = useLocation();

    useEffect(() => {
        const currentPath = location.pathname;
        let color = 0xFFFFFF;
        let pos = { x: 0, y: 20, z: 30 };
        let look = { x: 0, y: 20, z: 0 };
        let model = 'statue.glb'; // Modelo padrão

        if (currentPath === '/info') {
            color = 0x0000FF;
            pos = { x: 10, y: 40, z: 10 };
            look = { x: 10, y: 30, z: 10 };
            model = 'info.glb'; // Modelo para esta rota
        } else if (currentPath === '/projects') {
            color = 0xFF0000;
            pos = { x: 0, y: 50, z: 50 };
            look = { x: 0, y: 40, z: 40 };
            model = 'projects.glb'; // Modelo para esta rota
        }

        // Atualiza luz
        window.changeLightColorOnRoute?.(color);

        // Define o ALVO da câmera
        if (window.changeCameraTo) {
            window.changeCameraTo(
                new THREE.Vector3(pos.x, pos.y, pos.z),
                new THREE.Vector3(look.x, look.y, look.z)
            );
        }

        // TROCA o modelo (agora só alterna a visibilidade)
        window.changeModel?.(model);

    }, [location.pathname]);

    return (
        // O "mode='wait'" é a chave para a transição funcionar!
        <div style={{ position: 'relative', width: '100%', overflowX: 'hidden' }}>
            <AnimatePresence mode="wait"> 
                <Routes location={location} key={location.pathname}>
                    <Route
                        path='/'
                        element={
                            <motion.div key="home" variants={pageVariants} initial="initial" animate="animate" exit="exit">
                                <Introduction />
                                <App />
                            </motion.div>
                        }
                    />
                    <Route
                        path='/habilits'
                        element={
                            <motion.div key="habilits" variants={pageVariants} initial="initial" animate="animate" exit="exit">
                                <Habilits />
                            </motion.div>
                        }
                    />
                    <Route
                        path='/info'
                        element={
                            <motion.div key="info" variants={pageVariants} initial="initial" animate="animate" exit="exit">
                                <Info />
                            </motion.div>
                        }
                    />
                    <Route
                        path='/projects'
                        element={
                            <motion.div key="projects" variants={pageVariants} initial="initial" animate="animate" exit="exit">
                                <Projects />
                            </motion.div>
                        }
                    />
                    <Route path='*' element={<h1>Not Found</h1>} />
                </Routes>
            </AnimatePresence>
        </div>
    );
}

export default AnimatedRoutes;