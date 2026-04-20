import { useState } from 'react';
import './projects.css'
import ProjectContainer from './projectContainer.jsx';
import project1Bg from '../public/Imagepopup.png'
import project2Bg from '../public/Imagepopup2.png'
import project3Bg from '../public/Imagepopup3.png'
import project4Bg from '../public/Imagepopup4.png'
import project5Bg from '../public/Imagepopup5.png'
import project6Bg from '../public/Imagepopup6.png'
import project7Bg from '../public/Imagepopup7.png'
import project8Bg from '../public/Imagepopup8.png'
import project9Bg from '../public/Imagepopup9.png'
import project10Bg from '../public/Imagepopup10.png'
import project11Bg from '../public/Imagepopup11.png'
import project12Bg from '../public/Imagepopup12.png'

function Projects() {
    

    const SKILLS_DATA2 = [
        { 
            name2: 'Project1',
            backgroundUrl: project1Bg,
            description: 'Landing page responsiva com animações suaves usando HTML, CSS e JavaScript.',
            linkgithub: 'https://github.com/maykon1227mu/Inital-Page',
            linkchrome: 'https://maykon1227mu.github.io/Inital-Page/',
            
        },
        { 
            name2: 'Project2',
            backgroundUrl: project2Bg,
            description: 'Projeto desenvolvido com css puro, focado em design moderno e interatividade.',
            linkgithub: 'https://github.com/maykon1227mu/Style-Coke',
            linkchrome: 'https://maykon1227mu.github.io/Style-Coke',
        },
        { 
            name2: 'Project3',
            backgroundUrl: project3Bg,
            description: 'Landing page sobre carretos e mudanças, com design atraente e funcionalidade completa.',
            linkgithub: 'https://github.com/maykon1227mu/Alexssandro',
            linkchrome: 'https://maykon1227mu.github.io/Alexssandro/',
        },
        { 
            name2: 'Project4',
            backgroundUrl: project4Bg,
            description: 'Bot de Discord com múltiplas funcionalidades, desenvolvido em JavaScript.',
            linkgithub: 'https://github.com/maykon1227mu/ConspJD',
            linkchrome: 'https://maykon1227mu.github.io/ConspJD/',
        },
        { 
            name2: 'Project5',
            backgroundUrl: project5Bg,
            description: 'Bolas 3D com física realista usando Three.js em um ambiente React.',
            linkgithub: 'https://github.com/maykon1227mu/Login-Modern',
            linkchrome: 'hhtps://maykon1227mu.github.io/Login-Modern',
        },
        { 
            name2: 'Project6',
            backgroundUrl: project6Bg,
            description: 'Página de login moderna e responsiva usando HTML e CSS. Treino pessoal',
            linkgithub: 'https://github.com/maykon1227mu/LaPallazo',
            linkchrome: 'https://maykon1227mu.github.io/LaPallazo/',
        },
        { 
            name2: 'Projectw7',
            backgroundUrl: project7Bg,
            description: 'Site completo "La Pallazo" com diversas funcionalidades e efeitos visuais. Projeto desenvolvido em parceria com uma pessoas.',
            linkgithub: 'https://github.com/maykon1227mu/LaPallazo',
            linkchrome: 'https://maykon1227mu.github.io/LaPallazo/',
        },
        { 
            name2: 'Project8',
            backgroundUrl: project8Bg,
            description: 'calculadora funcional desenvolvida com JavaScript. Pode realizar operações básicas como adição, subtração, multiplicação e divisão.',
            linkgithub: '',
            linkchrome: '',
        },
        { 
            name2: 'Project9',
            backgroundUrl: project9Bg,
            description: 'Portifólio pessoal desenvolvido para exibir meus projetos e habilidades como desenvolvedor web. Projeto criado utilizando React e CSS para um design moderno e responsivo.',
            linkgithub: 'https://github.com/maykon1227mu/Muzao-portifolio',
            linkchrome: 'https://maykon1227mu.github.io/Muzao-portifolio/',
        },
        { 
            name2: 'Project10',
            backgroundUrl: project10Bg,
            description: 'Site de reciclagem dinâmico com informações sobre coleta seletiva e dicas sustentáveis. Desenvolvido com HTML, CSS e JavaScript.',
            linkgithub: '',
            linkchrome: '',
        },
        { 
            name2: 'Project11',
            backgroundUrl: project11Bg,
            description: 'Versão 3d do planeta terra, com rotação e iluminação realista usando Three.js em um ambiente React.',
            linkgithub: '',
            linkchrome: '',
        },
    ];

    const [expandedIndex, setExpandedIndex] = useState(null);

    const handleExpand = (index) => {
        // Se clicar no mesmo que já tá aberto, fecha (null). Se for outro, abre ele.
        setExpandedIndex(index === expandedIndex ? null : index);
        
        // NÃO precisamos mais da função upDescrip aqui. 
        // O React vai atualizar a classe automaticamente baseado no estado.
    }

    return (
        <div className='projects-container'>
            <h1>Projetos</h1>
            <h2>clique nas imagens para ver mais sobre os projetos.</h2>
            {/* O map percorre o array SKILLS_DATA2 item por item */}
            {SKILLS_DATA2.map((project, index) => (
                <ProjectContainer 
                    key={index} // O React pede uma chave única para listas
                    UrlBackground={project.backgroundUrl} 
                    DescriptionProject={project.description}
                    LinkGit={project.linkgithub}
                    LinkChrome={project.linkchrome}

                    isExpanded={expandedIndex === index}

                    
                    onExpand={() => handleExpand(index)}
                />
            ))}
        </div>
    )
}

export default Projects