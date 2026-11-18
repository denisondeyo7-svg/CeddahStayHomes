import {Link} from 'react-router-dom'
import formimg from '../assets/daytime.jpg'
function RegisterComponent() {
    return (
        <div>
            <div className="form">
                <div className="form-image">
                    <img src={formimg} alt="form image" />
                </div>

                <div className="form-wrapper">
                        <h1>Ceddah Stay Homes</h1>
                    <form action="">
                        <br />
                        <h2>Account Creation <i className='fa-regular fa-user'></i></h2>

                        <div className="input">
                            <input type="text"name='username'id='username'required />
                            <label htmlFor="username">Username</label>
                        </div>

                        <div className="input">
                            <input type="password"name='password'id='password'required />
                            <label htmlFor="password">Password</label>
                        </div>

                        <div className="input">
                            <input type="password"name='password2'id='password2'required />
                            <label htmlFor="password2">Confirm Password</label>
                        </div>

                        <div className="input">
                            <input type="email"name='email'id='email'required />
                            <label htmlFor="email">Email address</label>
                        </div>

                        <div className="input">
                            <input type="tel"name='phone'id='phone'required />
                            <label htmlFor="phone">Phone Number</label>
                        </div>

                        <div className="form-links">
                            <Link to='/Login' href="">Already have an account?</Link>
                            
                        </div>

                        <button id='loginbtn'>Register</button>
                    </form>

                </div>
            </div>
        </div>
    );
}

export default RegisterComponent;