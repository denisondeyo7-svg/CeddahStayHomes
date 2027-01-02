import logoimage from './assets/ceddahlogo.webp'
function Footer() {
    return (
        <footer>
            <br /><br /><br />
            <div className="mainfooter">
                <div className="footer-links">
                    <div className="footer-logo">
                        
                        <h2>Ceddah Stay Homes</h2>
                        <div className="footer-content">
                            <a href="/"id="togglemenu">
                                <div className="logo">
                                    
                                    <img src={logoimage} alt="Ceddah Students Home logo" />
                                    
                                </div>
                            </a>
                        </div>

                        <p>Where comfort meets community, and students feel right at home.</p>
                        
                        <div className="socials">
                            <a href=""><i className='fab fa-whatsapp'></i></a>
                            <a href=""><i className='fab fa-facebook'></i></a>
                            <a href=""><i className='fas fa-phone'></i></a>
                            <a href=""><i className='fas fa-comments'></i></a>
                        </div>
                    </div>
                </div>
                  

                <div className="footer-links">
                    <h2>Quick Links</h2>
                    
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#Testimonials">Testimonials</a>
                    <a href="#Contact">Contact</a>
                </div>

                <div className="footer-links">
                    <h2>Portal</h2>
                    <a href="">Book a room</a>
                    <a href="">Login</a>
                    <a href="">FAQs</a>
                    <a href="">Rules</a>
                </div>

                <div className="footer-links">
                    <h2>Get in Touch</h2>
                    <a href="">Contact</a>
                    <a href="">Plot News</a>
                    <a href="">FAQs</a>
                    <a href="">Gallery</a>
                </div>

            
                <div className="footer-links">
                    <h2>Reach out</h2>
                    <span><i className='fas fa-map-marker-alt'></i><p>Bungoma , Tutii - Kibabii</p></span>
                    <span><i className='fa-regular fa-envelope'></i><a href="mailto:">example@gmail.com</a></span>
                    <span><i className='fas fa-phone'></i><a href="tel:+">07XXXXXXXX</a></span>
                </div>



            </div>
            <br />
            <div className="subfooter">
                <small>©Ceddah Stay Homes 2026 </small>
                <br />
                <small>Designed & Developed by <a href="https://denovatech.wuaze.com/"target='_blank'>Denis</a></small>

            
            </div>
            
        </footer>
    );
}

export default Footer;