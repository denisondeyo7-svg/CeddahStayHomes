import {Link} from 'react-router-dom'
import { useState } from 'react';
function C2a() {
    const [open,setopen]=useState(false);
    return (
        <>
            <h1 className="heros-headlines1"><span>Ceddah Stay Homes</span></h1>
            <h2 className="heros-headlines">Where comfort meets community, and students feel right at home.</h2>

        
            <br />
            
            <div className="buttons">
                <Link to='/Dashboard' id="getstarted">Get Started</Link>
                <Link to="/Contact"  id="contact">Contact Us</Link>
            </div>
            <br />
                <small className="developer">Developed By <a href="https://denovatech.wuaze.com/">Denis</a></small>

            <div className="chat"onClick={()=>setopen(!open)}>
               <i className='fas fa-message'></i>
                
                {open &&(
                <div className="chat-box">
                    <div className="channel">
                        <i className="fab fa-whatsapp"></i>
                        <a href="http://wa.me/254727145442"target='_blank'>Whatsapp</a>
                    </div>

                    <div className="channel">
                        <i className="fas fa-phone"></i>
                        <a href="tel:+254727145442">Call Us</a>
                    </div>

                    <div className="channel">
                        <i className="fas fa-arrow-right"></i>
                        <a href="sms:+254727145442">Send SMS</a>
                    </div>

                    <div className="channel">
                        <i className="fa-regular fa-envelope"></i>
                        <a href="mailto:">Send Email</a>
                    </div>
                </div>
                )}
            </div>
        </>
    );
}

export default C2a;