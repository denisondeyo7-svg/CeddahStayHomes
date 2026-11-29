import { useState } from "react";


function FeedTop() {
    const[Open ,SetOpen]=useState(false);
    return (
        <header>
            <div className="header-content">
                

                <div className="links">
                    <a href="">Home</a>
                    <a href="">Rent</a>
                    <a href="">Rooms</a>
                    <a href="">News</a>
                    <a href="">Gallery</a>
                </div>

                <div className="menubtn">
                    <i className={Open ? "fas fa-xmark":"fas fa-bars"} onClick={()=>SetOpen(!Open)}></i>

                    
                </div>

                <div className="account-avatar">
                    <i className="fas fa-user"></i>
                </div>
                
            </div>

            {Open &&(
                <div className="menu">
                    <a href="">Home</a>
                    <a href="">Rent</a>
                    <a href="">Rooms</a>
                    <a href="">News</a>
                    <a href="">Gallery</a>
                    
                </div>
            )}
        </header>
    );
}

export default FeedTop;