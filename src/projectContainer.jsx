import './projects.css'
import { motion } from 'framer-motion' // Importe isso

// Recebe também o onClick e se está expandido ou não
function ProjectContainer({ UrlBackground, isExpanded, onExpand, DescriptionProject, LinkGit, LinkChrome }) {



    return (
        <motion.div
            layout // Isso avisa para animar qualquer mudança de layout
            onClick={() => {
                onExpand();                  // Função 2 (que veio via props)
            }}
            transition={{ duration: 0.5, type: "spring" }} // Configura a suavidade

            // Se estiver expandido, aplica uma classe extra ou muda o estilo inline
            // JEITO CORRETO:
            className={`project ${isExpanded ? 'up-description expanded' : ''}`}
            style={{
                backgroundImage: `url(${UrlBackground})`,
                backgroundSize: 'cover',
                // Se expandido, ocupa 2 colunas, senão 1 (controlado via style ou classe)
                gridColumn: isExpanded ? "span 2" : "span 1",
                gridRow: isExpanded ? "span 2" : "span 1",
                filter: isExpanded ? 'grayscale(0)' : 'grayscale(1)',

            }}
        >
            <motion.div className='container-icons' layout="position"> {/* Anima os ícones junto */}
                <a target='blank' href={LinkGit} ><i className="bi bi-github" href></i></a>
                <a target='blank' href={LinkChrome} ><i className="bi bi-browser-chrome"></i></a>
            </motion.div>
            <motion.div
            layout
            >
                <p className={`description-projects ${isExpanded ? 'up-description' : ''}`}>{DescriptionProject}</p>
            </motion.div>

        </motion.div>
    )
}

export default ProjectContainer