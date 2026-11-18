import {Link} from 'react-router-dom'
function C2a() {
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

            <div className="whatsapp">
               
                <i className="fab fa-whatsapp"></i>
            </div>
        </>
    );
}

export default C2a;