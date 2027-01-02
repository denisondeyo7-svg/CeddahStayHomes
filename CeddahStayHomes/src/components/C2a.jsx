import {Link} from 'react-router-dom'
import { useState } from 'react';
function C2a() {
    const [open,setopen]=useState(false);
    return (
        <>
            <div className="chat"onClick={()=>setopen(!open)}>
               <i className='fas fa-comment-dots'></i>
                
                {open &&(
                    <div className="chat-box">
                    <i className='fas fa-x'onClick={()=>setopen(false)} title='Close'></i>
                    <div className="channel">
                        <i className="fab fa-whatsapp"></i>
                        <a href="http://wa.me/254727145442"target='_blank'>Whatsapp</a>
                    </div>

                    <div className="channel">
                        <i className="fas fa-phone"></i>
                        <a href="tel:+254727145442">Call Us</a>
                    </div>

                    <div className="channel">
                        <i className="fas fa-comments"></i>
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