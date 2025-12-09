import React, { useState } from 'react';
import './habilits.css';
import ProjectsPopup from './projectsPopup.jsx';

function Habilits() {

    // Estado para saber qual popup está aberto (null = nenhum)
    const [popupAberto, setPopupAberto] = useState(null);

    
    const SKILLS_DATA = [
        {
            name: 'React',
            title: 'eact', // Variável para o h1
            description: 'Desenvolvimento de SPAs e componentes reutilizáveis utilizando a arquitetura React.', // Variável para o p
            level: 'Intermediário', // Variável para o nível
            habilits: ' Possuo habilidades em Componentes funcionais, gerenciamento de estado com Redux e Context API, roteamento com React Router.', // Novidade: variáve para minhas habilidades
            function1: 'Componentes',
            function2: 'Roteamento',
            color: '#61DAFB', // Cor para o contorno
            color2: '#21A0FB',
        },
        {
            name: 'Threejs',
            title: 'TheeJS',
            description: 'Criação de cenas e interações complexas em ambientes 3D.',
            level: 'Avançado',
            habilits: 'Possuo habilidades em Modelagem 3D, animações, iluminação e texturização, integração com React via React Three Fiber.',
            function1: 'Objetos 3D',
            function2: 'Animações',
            color: '#519141ff',
            color2: '#88bb7aff',

        },
        {
            name: 'JavaScript',
            title: 'JavaScipt',
            description: 'Possuo habilidades em Desenvolvimento web dinâmico e interativo utilizando JavaScript moderno (ES6+).',
            level: 'Avançado',
            habilits: 'Manipulação do DOM, ES6+, Promises, Async/Await, APIs RESTful.',
            function1: 'DOM',
            function2: 'APIs',
            color: '#f0db4fff',
            color2: '#efd81dff',
        },
        {
            name: 'ASP.net',
            title: 'ASP.net',
            description: 'Desenvolvimento de aplicações web robustas utilizando o framework ASP.net.',
            level: 'Intermediário',
            habilits: 'Possuo habilidades em Criação de APIs, gerenciamento de rotas, integração com bancos de dados SQL Server etc...',
            function1: 'APIs',
            function2: 'Banco de Dados',
            color: '#6a40fd',
            color2: '#8a63ff',
        },
        {
            name: 'MySQL',
            title: 'MySQ',
            description: 'Gerenciamento e manipulação de bancos de dados relacionais utilizando MySQL.',
            level: 'Avançado',
            habilits: 'Possuo habilidades em Modelagem de dados, consultas SQL, procedimentos armazenados, otimização de desempenho etc...',
            function1: 'Consultas SQL',
            function2: 'Modelagem de Dados',
            color: '#4479A1',
            color2: '#6CADDF',
        },
        {
            name: 'CSS',
            title: 'CSS',
            description: 'Estilização e design responsivo de páginas web utilizando CSS3 e pré-processadores como SASS.',
            level: 'Avançado',
            habilits: 'Possuo habilidades em Flexbox, Grid, animações CSS, design responsivo, pré-processadores (SASS).',
            function1: 'Design Responsivo',
            function2: 'Animações',
            color: '#9856beff',
            color2: '#6d07c0ff',
            
        },
        {
            name: 'HTML',
            title: 'HTM',
            description: 'Criação de estruturas semânticas e acessíveis para páginas web utilizando HTML5.',
            level: 'Avançado',
            habilits: 'Possuo habilidades em Estrutura semântica, acessibilidade web, formulários, SEO básico etc...',
            function1: 'Acessibilidade',
            function2: 'SEO',
            color: '#e34c26ff',
            color2: '#ef7c4dff',
            
        }
    ];

        const activeSkillData = SKILLS_DATA.find(skill => skill.name === popupAberto);


    // Função simples para abrir
    function showPopup(lang) {
        setPopupAberto(lang);
    }

    // Função simples para fechar
    function fecharPopup() {
        setPopupAberto(null);
    }

    return (
        <div className='habilits'>
            <div className='content-title'>
                <h1>SKILLS</h1>
                <h3>Clique nos ícones para ver mais</h3>
            </div>

            <div className='content-itens'>
                <div id='item-habilit-1' onClick={() => showPopup('React')} className='item-habilit'>
                    <img src="../public/ImageReact.png" alt="React" />
                    <h2>React</h2>
                </div>
                <div id='item-habilit-2' onClick={() => showPopup('Threejs')} className='item-habilit'>
                    <img src="../public/ImageThreejs.png" alt="Threejs" />
                    <h2>Threejs</h2>
                </div>
                <div id='item-habilit-3' onClick={() => showPopup('JavaScript')} className='item-habilit'>
                    <img src="../public/ImageJs.png" alt="JavaScript" />
                    <h2>JavaScript</h2>
                </div>
                <div id='item-habilit-4' onClick={() => showPopup('ASP.net')} className='item-habilit'>
                    <img src="../public/ImageAsp.png" alt="ASP.net" />
                    <h2>ASP.net</h2>
                </div>
                <div id='item-habilit-5' onClick={() => showPopup('MySQL')} className='item-habilit'>
                    <img src="../public/ImageMysql.png" alt="MySQL" />
                    <h2 id='item2'>MySQL</h2>
                </div>
                <div id='item-habilit-6' onClick={() => showPopup('CSS')} className='item-habilit'>
                    <img src="../public/ImageCss.png" alt="CSS" />
                    <h2>CSS</h2>
                </div>
                <div id='item-habilit-7' onClick={() => showPopup('HTML')} className='item-habilit'>
                    <img src="../public/ImageHtml.png" alt="HTML" />
                    <h2>HTML</h2>
                </div>
            </div>
            <div className={`popup-habilits ${popupAberto ? 'opened' : ''}`} id='popup'>

                {popupAberto === 'React' && (
                    <div className='popup-content-react popup-content-all' id='content-react'>
                        <ProjectsPopup popupTitle={activeSkillData.title}
                            popupDescription={activeSkillData.description}
                            popupLevel={activeSkillData.level}
                            popupMyHabilits={activeSkillData.habilits}
                            popupFunction={activeSkillData.function1}
                            popupFunction2={activeSkillData.function2}
                            Urlcolor={activeSkillData.color}
                            Urlcolor2={activeSkillData.color2}
                            
                             />
                            


                        <button className='popup-button-close' onClick={fecharPopup}><i className="bi bi-x"></i></button>
                    </div>
                )}

                {popupAberto === 'Threejs' && (
                    <div className='popup-content-threejs popup-content-all' id='content-threejs'>
                        <ProjectsPopup popupTitle={activeSkillData.title}
                            popupDescription={activeSkillData.description}
                            popupLevel={activeSkillData.level}
                            popupMyHabilits={activeSkillData.habilits}
                            popupFunction={activeSkillData.function1}
                            popupFunction2={activeSkillData.function2}
                            Urlcolor={activeSkillData.color}
                            Urlcolor2={activeSkillData.color2}

                             />
                            <div className="container-circle"><img src="../public/ImageThreejs.png" alt="" /></div>

                        <button className='popup-button-close' onClick={fecharPopup}><i className="bi bi-x"></i></button>
                    </div>
                )}

                {popupAberto === 'JavaScript' && (
                    <div className='popup-content-javascript popup-content-all' id='content-javascript'>
                        <ProjectsPopup popupTitle={activeSkillData.title}
                            popupDescription={activeSkillData.description}
                            popupLevel={activeSkillData.level}
                            popupMyHabilits={activeSkillData.habilits}
                            popupFunction={activeSkillData.function1}
                            popupFunction2={activeSkillData.function2}
                            Urlcolor={activeSkillData.color}
                            Urlcolor2={activeSkillData.color2}

                             />

                        <button className='popup-button-close' onClick={fecharPopup}><i className="bi bi-x"></i></button>
                    </div>
                )}

                {popupAberto === 'ASP.net' && (
                    <div className='popup-content-asp popup-content-all' id='content-asp'>
                        <ProjectsPopup popupTitle={activeSkillData.title}
                            popupDescription={activeSkillData.description}
                            popupLevel={activeSkillData.level}
                            popupMyHabilits={activeSkillData.habilits}
                            popupFunction={activeSkillData.function1}
                            popupFunction2={activeSkillData.function2}
                            Urlcolor={activeSkillData.color}
                            Urlcolor2={activeSkillData.color2}
                            
                             />
                        <button className='popup-button-close' onClick={fecharPopup}><i className="bi bi-x"></i></button>
                    </div>
                )}

                {popupAberto === 'MySQL' && (
                    <div className='popup-content-mysql popup-content-all' id='content-mysql'>
                        <ProjectsPopup popupTitle={activeSkillData.title}
                            popupDescription={activeSkillData.description}
                            popupLevel={activeSkillData.level}
                            popupMyHabilits={activeSkillData.habilits}
                            popupFunction={activeSkillData.function1}
                            popupFunction2={activeSkillData.function2}
                            Urlcolor={activeSkillData.color}
                            Urlcolor2={activeSkillData.color2}
                            
                             />
                        <button className='popup-button-close' onClick={fecharPopup}><i className="bi bi-x"></i></button>
                    </div>
                )}

                {popupAberto === 'CSS' && (
                    <div className='popup-content-css popup-content-all' id='content-css'>
                        <ProjectsPopup popupTitle={activeSkillData.title}
                            popupDescription={activeSkillData.description}
                            popupLevel={activeSkillData.level}
                            popupMyHabilits={activeSkillData.habilits}
                            popupFunction={activeSkillData.function1}
                            popupFunction2={activeSkillData.function2}
                            Urlcolor={activeSkillData.color}
                            Urlcolor2={activeSkillData.color2}
                            
                             />
                        <button className='popup-button-close' onClick={fecharPopup}><i className="bi bi-x"></i></button>
                    </div>
                )}

                {popupAberto === 'HTML' && (
                    <div className='popup-content-html popup-content-all' id='content-html'>
                        <ProjectsPopup popupTitle={activeSkillData.title}
                            popupDescription={activeSkillData.description}
                            popupLevel={activeSkillData.level}
                            popupMyHabilits={activeSkillData.habilits}
                            popupFunction={activeSkillData.function1}
                            popupFunction2={activeSkillData.function2}
                            Urlcolor={activeSkillData.color}
                            Urlcolor2={activeSkillData.color2}
                            
                             />
                        <button className='popup-button-close' onClick={fecharPopup}><i className="bi bi-x"></i></button>
                    </div>
                )}

            </div>
        </div>
    );
}

export default Habilits;