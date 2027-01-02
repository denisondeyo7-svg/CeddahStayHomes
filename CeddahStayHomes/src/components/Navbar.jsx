import { useState } from "react";
import {Link} from 'react-router-dom'
import logoimage from '../assets/ceddahlogo.webp'
function Navbar() {

    const[Open ,SetOpen]=useState(false);
    
    return (
        <header>
            <div className="header-content">
                <a href="/"id="togglemenu">
                    <div className="logo">
                        
                        <img src={logoimage} alt="Ceddah Students Home logo" />
                        
                    </div>
                </a>
                <div className="links">
                    <Link to="/">Home</Link>
                    <Link to="/About">About</Link>
                    <Link to="/Testimonials">Testimonials</Link>
                    <Link to="/Gallery">Gallery</Link>
                    <Link to="/Contact">Contact</Link>
                    <Link to='/Login'>Portal <i className="fa-solid fa-arrow-right-to-bracket"></i></Link>

                    <Link to="/Rooms"id="book">Book a room</Link>
                </div>
                <button className="menubtn">
                    <i className={Open ? "fas fa-xmark":"fas fa-bars"} onClick={()=>SetOpen(!Open)}></i>

                    
                </button>
                

            </div>

            {Open &&(
                <div className="menu">
                    <i className="fas fa-xmark" onClick={()=>SetOpen(false)}></i>
                    <Link to="/" onClick={()=>SetOpen(false)}><i className="fas fa-house"></i>Home</Link>
                    <Link to="/About" onClick={()=>SetOpen(false)}><i className="fa-regular fa-question-circle"></i>About</Link>
                    <Link to="/Testimonials" onClick={()=>SetOpen(false)}><i className="fa-solid fa-quote-left"></i>Testimonials</Link>
                    <Link to="/Gallery" onClick={()=>SetOpen(false)}><i className="fas fa-camera"></i>Gallery</Link>
                    <Link to="/Gallery" onClick={()=>SetOpen(false)}><i className="fas fa-phone"></i>Contact</Link>
                    
                        <Link to="/Dashboard"><i className="fa-solid fa-arrow-right-to-bracket"></i>  Portal</Link>
                    <div className="actions">
                        <Link to="/Rooms"><i className="fa-solid fa-user"></i> Book a room</Link>
                    </div>
                    <br />
                </div>
            )}
        </header>
    );
}

export default Navbar;