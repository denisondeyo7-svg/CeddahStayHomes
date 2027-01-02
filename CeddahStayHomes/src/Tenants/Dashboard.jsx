
import Stats from "../components/Stats";
import Rentpay from "../components/Rentpay";
import Footer from '../Footer.jsx'

import Welcome from "./components/Welcome.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Details from "./components/Details.jsx";

import  './components/tenants.css'


function Dashboard() {
    return (
        <div className="main">
            <div className="main-container">
                <aside>
                    <Sidebar/>
                </aside>

                <div className="main-content">
                        <div className="welcome-box">
                            <Welcome/>
                        </div>
                    <div className="elements">
                    
                        <h2>Dashboard</h2>
    <br />
                        <div className="tenant-detail">
                            <Details/>
                        </div>
                        <div className="rent">
                            <Rentpay/>
                        </div>
                    </div>
                </div>
            </div>
            
            <br /><br /><br /><br />
            <Footer/>               
        </div>
    );
}

export default Dashboard;