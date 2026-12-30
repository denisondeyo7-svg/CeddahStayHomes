import {Helmet} from 'react-helmet-async'
import Navbar from './components/Navbar';
import AboutComponent2 from './components/AboutComponent2';
function AboutPage() {
    return (
        <>
        <Helmet>
            <title>About Us | Ceddah Students Home</title>
        </Helmet>
            <div>
                <Navbar/>
                <AboutComponent2/>
            
            </div>
        </>
    );
}

export default AboutPage;