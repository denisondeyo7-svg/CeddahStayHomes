import { useState } from "react";
import {Link} from 'react-router-dom'
import logo from '../assets/logo.png'
function Navbar() {

    const[Open ,SetOpen]=useState(false);
    return (
        <header>
            <div className="header-content">
                <a href="/"id="togglemenu">
                    <div className="logo">
                        
                        <img src={logo} alt="Ceddah Stay Homes logo" />
                        
                    </div>
                </a>
                <div className="links">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#Testimonials">Testimonials</a>
                    <a href="#Contact">Contact</a>
                    <Link to='/Login'>Tenants</Link>
                </div>
                <div className="menubtn">
                    <i className={Open ? "fas fa-xmark":"fas fa-bars"} onClick={()=>SetOpen(!Open)}></i>

                    
                </div>
                

            </div>

            {Open &&(
                <div className="menu">
                    <i className="fas fa-xmark" onClick={()=>SetOpen(false)}></i>
                    <a href="#home" onClick={()=>SetOpen(false)}><i className="fas fa-house"></i>Home</a>
                    <a href="#about" onClick={()=>SetOpen(false)}><i className="fa-regular fa-question-circle"></i>About</a>
                    <a href="#Testimonials" onClick={()=>SetOpen(false)}><i className="fas fa-users"></i>Testimonials</a>
                    <a href="#Contact" onClick={()=>SetOpen(false)}><i className="fas fa-phone"></i>Contact</a>
                    <br />
                    <Link to="/Dashboard"id="login"><i className="fas fa-users"></i>  Tenant's Page</Link>
                    <br />
                </div>
            )}
        </header>
    );
}

export default Navbar;