import mpesa from '../assets/mpesalogo.png'

function Rentpay() {
    return (
        <div className="rent">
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
        </div>
    );
}

export default Rentpay;