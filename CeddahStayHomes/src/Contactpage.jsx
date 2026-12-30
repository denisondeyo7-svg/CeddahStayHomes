import Contactdetails from "./components/contact";
import Navbar from "./components/Navbar";
import {Helmet} from 'react-helmet-async'
function Contactpage() {
    return (
        <>
        <Helmet>
            <title>Contact | Ceddah Students Home</title>
        </Helmet>

            <div>
                <Navbar/>
                <Contactdetails/>
            </div>
        </>
    );
}

export default Contactpage;