import image from '../assets/mission.webp'
import image2 from '../assets/vision.webp'
import image3 from '../assets/location.webp'
import Top from '../components/Top'
function AboutComponent2() {
    const Mission= [
        
        {number:"1",title:"Mission", icon: "fas fa-globe-asia ",content:"Our mission is to create a supportive, well-managed residential environment where students can live comfortably and focus on their studies. By pairing modern hostel spaces with an intuitive digital portal, we give students and parents complete peace of mind through instant bookings, real-time room availability, and clear payment records."},
       
    ]

     const Vision= [
        
        {number:"2",title:"Vision", icon: "fas fa-hand-holding-heart ",content:"ounded with a vision to redefine student living, our hostels were built to blend community and comfort. What started as a simple plot has evolved into a fully integrated residential environment. We believe managing your stay should be effortless—which is why we paired our property with this system to handle bookings, view real-time vacancies, and track payments in one place."},
    ]

     const Location= [
        {number:"3",title:"Location", icon: "fas fa-map-marker-alt",content:"We are conveniently located in Bungoma county,Tutii-marakaru ward within Kanduyi constituency.You can find as adjacent to Tutii patrol base, offering enhanced security and peace of mind. We are situated just about 1500m from kibabii university making it the perfect balance of proximity and quiet residential living for all students."}
    ]
    return (
        <div className="about" id="about">
            <br /><br /><br /><br />
           <div className="about-content">
                <h1 className='animate'>About <span className="den">Us</span></h1>
    <br /><br />
    <Top/>
                <div className="about-content-wrapper1">
                    <div className="card-wrapper">
                        {Mission.map((Mission)=>(
                            <div className="about-card"key={Mission.number}>
                                <div className="title-wrapper">
                                    <h2>{Mission.title}</h2>
                                </div>
                                
                                <p  className="p"dangerouslySetInnerHTML={{ __html: Mission.content }} />

                                <br />
                                
                            </div>
                        ))}

                        <div className="aboutpage-image">
                            <img src={image} alt="Ceddah Stay Homes" />
                        </div>

                    </div>
<br /><br />

                    <div className="card-wrapper">
                        <div className="aboutpage-image">
                            <img src={image2} alt="Ceddah Stay Homes" />
                        </div>
                        {Vision.map((Vision)=>(
                            <div className="about-card"key={Vision.number}>
                                <div className="title-wrapper">
                                    <h2>{Vision.title}</h2>
                                </div>
                                
                                <p  className="p"dangerouslySetInnerHTML={{ __html: Vision.content }} />

                                <br />
                                
                            </div>
                        ))}

    
                    </div>

                        <br /><br />

                    <div className="card-wrapper">
                        
                        {Location.map((Location)=>(
                            <div className="about-card"key={Location.number}>
                                <div className="title-wrapper">
                                    <h2>{Location.title}</h2>
                                </div>
                                
                                <p  className="p"dangerouslySetInnerHTML={{ __html: Location.content }} />

                                <br />
                                
                            </div>
                        ))}

                        <div className="aboutpage-image">
                            <img src={image3} alt="Ceddah Stay Homes" />
                        </div>
    
                    </div>


                </div>
           </div>
            <br /><br />
        </div>
    );
}

export default AboutComponent2;