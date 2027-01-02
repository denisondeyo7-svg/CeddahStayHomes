import {Link} from 'react-router-dom'


function Sidebar() {
    return (
    
    <div className="sidebar">
        <button id='closemenu'><i className='fas fa-bars'></i></button>
        <Link to="/">Home</Link>
        <Link to="/About">About</Link>
        <Link to="/Testimonials">Testimonials</Link>
        <Link to="/Gallery">Gallery</Link>
        <Link to="/Contact">Contact</Link>
        <Link to='/Login'>Portal <i className="fa-solid fa-arrow-right-to-bracket"></i></Link>

        
    </div>
        
    );
}

export default Sidebar;