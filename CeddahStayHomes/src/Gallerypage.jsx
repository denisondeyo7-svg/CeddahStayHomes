import { Helmet } from "react-helmet-async";
import Navbar from "./components/Navbar";
import Gallery from './components/Gallerypage'
function Gallerypage() {
    return (
        <>
            <Helmet>
                <title>Gallery | Ceddah Students Homes</title>
            </Helmet>
            <div>
                <Navbar/>
                <Gallery/>
            </div>
        </>
    );
}

export default Gallerypage;