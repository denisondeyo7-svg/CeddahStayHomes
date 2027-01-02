import g1 from '../assets/daytime.jpg';
import { Link } from 'react-router-dom';
function Gallerycomponent() {
    return (
        <div className='gallery'><br /><br />
            <div className="gallery-container">
                <h1>Our  <span className='den'>Gallery</span></h1>
<br />
                 
                <div className="gallery-images">
                    <div className="gallery-card">
                        <div className="gallery-image">
                            <img src={g1} alt="Gallery- Ceddah Students Home" />
                        </div>
                        <div className="description">
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Neque, laboriosam eaque.</p>
                        </div>
                    </div>

                    <div className="gallery-card">
                        <div className="gallery-image">
                            <img src={g1} alt="Gallery- Ceddah Students Home" />
                        </div>
                        <div className="description">
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Neque, laboriosam eaque.</p>
                        </div>
                    </div>

                    <div className="gallery-card">
                        <div className="gallery-image">
                            <img src={g1} alt="Gallery- Ceddah Students Home" />
                        </div>
                        <div className="description">
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Neque, laboriosam eaque.</p>
                        </div>
                    </div>
                </div>
                <br />
                <Link to="/Gallery" id='Explore'>Explore More <i className='fas fa-arrow-right'></i></Link>
            </div>

            <br /><br />
        </div>
    );
}

export default Gallerycomponent;