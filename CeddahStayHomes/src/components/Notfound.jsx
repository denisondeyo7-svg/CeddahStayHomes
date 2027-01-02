import { Link } from 'react-router-dom';
import image from '../assets/ceddahlogo.webp';

function Notfound() {
    return (
        <div className='notfound'>
            <div className="notfoundpage">
                <div className="not-found-image">
                    <img src={image} alt="ceddah image" />
                </div>

                <h1>Page Not Found</h1>
                <p>The page you are looking for is not found .</p>
                <small><Link to="/">Click here to Go Back <i className='fas fa-arrow-left'></i> </Link></small>
            </div>
            
        </div>
    );
}

export default Notfound;