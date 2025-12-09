import Habilits from './habilits';
import './navbar.css';
import { Link } from 'react-router-dom';


function Navbar() {
    return (
        <div className='navbar'>
            <div className='active'>
                <Link to='/' className='link'>Home</Link>
                <i class="bi bi-house-fill"></i>
            </div>
            <div className='active'>
                <Link to='/habilits' className='link'>Skills</Link>
                <i class="bi bi-mortarboard-fill"></i>
            </div >
            <div className='active'>
                <Link to='/info' className='link'>Sobre</Link>
                <i class="bi bi-file-earmark-person-fill"></i>
            </div>
            <div className='active'>
                <Link to='/projects' className='link'>Projetos</Link>
                <i class="bi bi-kanban"></i>
            </div>
            
        </div>
        
    )
}

export default Navbar;

