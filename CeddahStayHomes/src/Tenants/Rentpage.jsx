import mpesa from '../assets/mpesalogo.png'
import FeedTop from '../components/FeedTop';
import Footer from '../Footer';

function Rentpage() {
    return (
        <div className="rent">
            <FeedTop/>
            <br /><br />

            <h2 className='animate'>Rent <span className='den'> & Payments</span></h2>
            <br /><br />
            <div className="rent-wrapper">
                <h1>Pay rent in 5 easy steps </h1>
                <br />
                <div className="pay">
                    <div className="rent-logo">
                        <img src={mpesa} alt="mpesa logo" />
                    </div>

                    <div className="steps">
                        <ol>
                            <li>Go to Mpesa</li>
                            <li>Lipa na mpesa</li>
                            <li>Buy Goods & services</li>
                            <li>Till: 4344444332</li>
                            
                        </ol>
                    </div>
                </div>
                
                <button id='paybtn'>Pay now <i className='fas fa-wallet'></i></button>
                <br />
            </div>
            <br /><br /><br />
            <Footer/>
        </div>
    );
}

export default Rentpage;