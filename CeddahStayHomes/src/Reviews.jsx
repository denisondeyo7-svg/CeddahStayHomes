import {Helmet} from 'react-helmet-async'
import Testimonials from "./components/Testimonialpage";
import Navbar from './components/Navbar'
function Reviews() {
    return (
        <>
         <Helmet>
            <title>Testimonials | Ceddah Students Homes</title>
         </Helmet>
            <div>
                <Navbar/>
                <Testimonials/>
            </div>
        </>
    );
}

export default Reviews;