import FeedTop from "../components/FeedTop";
import image from '../assets/morning.jpg'
function Dashboard() {
    return (
        <div className="main">
            <div className="account">
                <h1>Profile</h1>
            </div>

            <div className="feed">
                <FeedTop/>

            
                <div className="feed-content">

                    <div className="welcome">
                        <div className="welcomeimage">
                            <img src={image} alt="" />
                        </div>
                        <div className="welcome-content">
                            <h1>Welcome back Denis!</h1>
                        <small>We are delighted to have you, for any issues and reports regarding our plot , please let us know. Nice stay at ceddah !</small>
                        </div>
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