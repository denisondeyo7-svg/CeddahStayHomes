
function Contactdetails() {
    return (
        <div className="contact">
            <br /><br /><br /><br />
            <div className="contact-container">
                <h1>Need to <span className="den">Talk?</span></h1>
<br /> 

                <p>Have questions about room availability , rates , or booking a visit ? Reach out to our team anytime: </p>
                <br />
                <div className="contact-wrapper">
                    <div className="contact-card1">
                        <h2>Contact Details :</h2>

                        <div className="channels">
                            <a href=""><i className="fab fa-whatsapp"></i>Whatsapp</a>
                            <a href=""><i className="fab fa-facebook"></i>Facebook</a>
                            <a href=""><i className="fab fa-x-twitter"></i>Twitter</a>
                            <a href="sms:+254726534460"><i className="fas fa-comment-sms"></i>Send sms</a>
                            <a href="sms:+254726534460"><i className="fas fa-phone"></i>Call</a>
                            
                        </div>
                    </div>

                    <div className="contact-card2">
                        <form action="">
                            <h2>Send us your message</h2>

                            <div className="input">
                                <input type="text" name="fname" id="fname" placeholder="Enter your firstname"required />
                            </div>

                            <div className="input">
                                <input type="text" name="lname" id="lname" placeholder="Enter your lastname"required />
                            </div>
                            <div className="input">
                                <input type="tel" name="phone" id="phone" placeholder="Enter your phone number"required />
                            </div>

                            <div className="input">
                                <textarea name="message" id="message" placeholder="Enter your message here"required></textarea>
                            </div>

                            <button id="sendmessagebtn">Send message </button>
                        </form>
                    </div>
                </div>
            </div>
            <br /><br />
        </div>
    );
}

export default Contactdetails;