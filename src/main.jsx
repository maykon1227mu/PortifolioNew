import React from 'react'; // Importe o 'React' em vez de 'StrictMode'
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // Remova Routes e Route, não são usados aqui
import ThreeScene from './ThreeScene.jsx';
import AnimatedRoutes from './AnimatedRoutes.jsx';
import './index.css';
import './animations.js';
import Navbar from './navbar.jsx';

const root = ReactDOM.createRoot(document.getElementById('root'));

// Renderize SEM o StrictMode
root.render(
  <BrowserRouter>
    {/* 1. A Cena 3D é renderizada aqui, fora de tudo. Ela nunca muda. */}
    <ThreeScene /> 
    
    {/* 2. O Navbar é fixo */}
    <Navbar /> 
    
    {/* 3. A parte que muda (e será animada) */}
    <AnimatedRoutes />
  </BrowserRouter>
);