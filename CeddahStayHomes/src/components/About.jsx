import { Link } from 'react-router-dom';
import image from '../assets/night.jpg'
function AboutComponent() {
    const AboutContents= [
        {number:"1",title:"Home Away From Home", content:"Discover the perfect balance of study and lifestyle at Ceddah. Located just minutes away from KIBABII UNIVERSITY, our purpose-built student accommodation offers everything you need to succeed academically while enjoying a vibrant student community. Whether you are looking for the privacy , we provide spaces tailored to your needs."},
        
    ]

    return (
        <div className="about" id="about">
            <br /><br /><br /><br />
           <div className="about-content">
                <h1>About <span className="den">Us</span></h1>
    <br /><br />
                <div className="about-content-wrapper">
                    <div className="card-wrapper">
                        {AboutContents.map((about)=>(
                            <div className="about-card"key={about.number}>
                                <div className="title-wrapper">
                                    <h2>{about.title}</h2>
                                </div>
                                
                                <p  className="p"dangerouslySetInnerHTML={{ __html: about.content }} />

                                <br />
                               <div className="features">
                                    <div className="reasons">
                                    <i className='fas fa-lock'></i>
                                    <p>27/7 Security</p>
                                </div>

                                <div className="reasons">
                                    <i className='fas fa-wifi'></i>
                                    <p>High Speed Wifi</p>
                                </div>

                                <div className="reasons">
                                    <i className='fa-solid fa-droplet'></i>
                                    <p>Reliable Water</p>
                                </div>
                               </div>
                                <Link to="/About" id='Explore'>Explore more <i className='fas fa-arrow-right'></i></Link>
                            </div>
                        ))}

                        <div className="about-image">
                            <img src={image} alt="Ceddah Stay Homes" />
                        </div>

                    </div>


                </div>
           </div>
            <br /><br />
        </div>
    );
}

export default AboutComponent;