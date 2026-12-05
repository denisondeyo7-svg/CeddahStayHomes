import { useState } from "react";
import {Link} from 'react-router-dom'

function FeedTop() {
    const[Open ,SetOpen]=useState(false);
    return (
        <header>
            <div className="header-content">
                

                <div className="links">
                    <Link to="/Dashboard">Dashboard</Link>
                    <Link to="/Rent">Rent</Link>
                    <Link to="/Rooms">Rooms</Link>
                    <a href="">News</a>
                    <a href="">Gallery</a>
                </div>

                <div className="menubtn"onClick={()=>SetOpen(!Open)}>
                    <i className={Open ? "fas fa-xmark":"fas fa-bars"}></i>

                    
                </div>

                <div className="account-avatar">
                    <i className="fas fa-user"></i>
                </div>
                
            </div>

            {Open &&(
                <div className="menu">
                    <Link to="/Dashboard"onClick={()=> SetOpen(false)}>Dashboard</Link>
                    <Link to="/Rent" onClick={()=> SetOpen(false)}>Rent</Link>
                    <Link to="/Rooms" onClick={()=> SetOpen(false)}>Rooms</Link>
                    <a href="" onClick={()=> SetOpen(false)}>News</a>
                    <a href="" onClick={()=> SetOpen(false)}>Gallery</a>
                    <a href="" onClick={()=> SetOpen(false)}>Account</a>
                    <Link to="/" onClick={()=> SetOpen(false)}>Back to Home</Link>
                    
                </div>
            )}
        </header>
    );
}

export default FeedTop;