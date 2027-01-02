import formimg from '../assets/daytime.jpg'
import {Link} from 'react-router-dom'

function ResetPassword() {
    return (
 
        <div className="form">
            <div className="form-image">
                <img src={formimg} alt="Image - Ceddah Students Home" />
                <div className="dev">
                    <h2>Ceddah Students Home</h2>
                    <h2>Developed By Denis</h2>
                </div>
            </div>

            <div className="form-wrapper">
                
                <form action="">
                    <br />
                    <h2>Password Reset </h2>

                    <div className="input">
                        <input type="email"name='email'id='email'required />
                        <label htmlFor="email">Registered email</label>
                    </div>

                    <div className="input">
                        <input type="password"name='password'id='password'required />
                        <label htmlFor="password">New Password</label>
                    </div>

                    <div className="input">
                        <input type="password"name='conpassword'id='conpassword'required />
                        <label htmlFor="conpassword">Confirm Password</label>
                    </div>

                    <div className="form-links">
                        <Link to='/Login'>Back to login page</Link>
                        
                    </div>

                    <button id='loginbtn'>Reset</button>
                </form>

            </div>
        </div>
    );

}

export default ResetPassword;