import { Link } from 'react-router-dom';
import heroes from './assets/daytime.jpg'
import Stats from './components/Stats'

import C2a from './components/C2a';
import Navbar from './components/Navbar';
function IndexPage() {
    return (
        <><Navbar/>
        <div className="home" id='home'>
            
            <br /><br /><br />
            <div className="home-content">
                <C2a/>
                
                <div className="content">
                    <br />
                    <div className="content-elements">
                        <p className="tagline">Ceddah Students Home | Ceddah Cool Home.</p>
                        <h1 className="brand">Ceddah Stay Homes</h1>
                        
                        <p>Discover the perfect balance of study and lifestyle at Ceddah. Located just minutes away from KIBABII UNIVERSITY .We provide spaces tailored to your needs.</p>
                        
                        <div className="buttons">
                            <Link to='/Dashboard' id="explore">Explore rooms<i className='fas fa-arrow-right'></i></Link>
                            <Link to="/Contact"  id="contact">Contact Us <i className='fas fa-phone'></i></Link>
                        </div>
                        
                        <small className="developer">Designed & Developed By <a href="https://denovatech.wuaze.com/"target='_blank'>Denis</a></small>

                    </div>
            
                </div>
                

                <div className="home-image">
                    <img src={heroes} alt="Ceddah Stay Homes" />                
                </div>

            </div>
               
            <br />
        </div>
        <br /><br />
        </>
    );
}

export default IndexPage;