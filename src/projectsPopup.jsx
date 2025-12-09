
import './habilits.css'


function ProjectsPopup({ popupTitle, popupDescription, popupLevel, popupMyHabilits, popupFunction, popupFunction2, Urlcolor, Urlcolor2 }) {

    


    return (
        <div className="popup-projects">
                <h1>{popupTitle} </h1>
                <h2>Nível: {popupLevel}</h2>
                <p className='description-popup'>{popupDescription}</p>
                <p className='habilits-popup'>{popupMyHabilits}</p>

                <div style={{position: 'absolute', bottom: '20px', right: '30px', display: 'flex', justifyContent: 'right', alignItems: 'center', width: '100%', gap: '20px'}} >
                    <div style={{border: `1px solid ${Urlcolor}`, color: `${Urlcolor}`}} className='function-popup'>{popupFunction}</div>
                    <div style={{border: `1px solid ${Urlcolor2}`, color: `${Urlcolor2}`}} className='function-popup2'>{popupFunction2}</div>
                </div>
        </div>
    )
}

export default ProjectsPopup