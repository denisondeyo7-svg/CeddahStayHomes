import { useState } from "react";
import {Link} from 'react-router-dom'

function Navbar() {

    const[Open ,SetOpen]=useState(false);
    
    return (
        <header>
            <div className="header-content">
                <a href="/"id="togglemenu">
                    <div className="logo">
                        
                        <h2>Ceddah Stay Homes</h2>
                        
                    </div>
                </a>
                <div className="links">
                    <Link to="/">Home</Link>
                    <Link to="/About">About us</Link>
                    <a href="#Testimonials">Testimonials</a>
                    <a href="#Contact">Contact</a>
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
                    <a href="#Testimonials" onClick={()=>SetOpen(false)}><i className="fa-solid fa-quote-left"></i>Testimonials</a>
                    <a href="#Contact" onClick={()=>SetOpen(false)}><i className="fas fa-phone"></i>Contact</a>
                    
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