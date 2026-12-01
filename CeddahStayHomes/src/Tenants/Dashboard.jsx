import FeedTop from "../components/FeedTop";
import img1 from '../assets/morning.jpg'
import img2 from '../assets/night.jpg'
import img3 from '../assets/daytime.jpg'
import Stats from "../components/Stats";
import Authorities from "../components/Authorities";
import Rooms from "../components/Rooms";
function Dashboard() {
    return (
        <div className="main">
            <div className="account">
                <h1>Profile</h1>
            </div>

            <div className="feed">
                <FeedTop/>

            
                <div className="feed-content">
<br /><br />
                    <div className="feed-content-container">
                        
                        <div className="welcome-card">
                            <h2>Hello & Welcome back Denis !</h2>
                            <p>We are delighted to have you, for any issues and reports regarding our plot , please let us know. Nice stay at ceddah.</p>
                        </div>
<br />
                        <div className="sliders">
                            <img src={img1} alt="Images of ceddah" />
                            <img src={img2} alt="Images of ceddah" />
                            <img src={img3} alt="Images of ceddah" />



                            <div className="content">
                                <h1>Ceddah Stay Homes</h1>
                            </div>
                        </div>

                        <br />
                        <Stats/>
                        <br />
                        <Authorities/>
                        <br /><br />
                        <Rooms/>

                        

                    </div>


                </div>
            </div>

            <div className="news">
                <h1>News</h1>
            </div>
            
        </div>
    );
}

export default Dashboard;