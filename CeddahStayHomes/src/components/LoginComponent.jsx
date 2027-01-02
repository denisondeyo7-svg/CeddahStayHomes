import formimg from '../assets/daytime.jpg'
import {Link} from 'react-router-dom'
function LoginComponent() {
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
                    <h2>Tenant Login <i className='fa-regular fa-user'></i></h2>

                    <div className="input">
                        <input type="text"name='username'id='username'required />
                        <label htmlFor="username">Username</label>
                    </div>

                    <div className="input">
                        <input type="password"name='password'id='password'required />
                        <label htmlFor="password">Password</label>
                    </div>

                    <div className="form-links">
                        <Link to='/Register'>No account?</Link>
                        <Link to="/PasswordReset">Forgot password?</Link>
                    </div>

                    <button id='loginbtn'>Login</button>
                </form>

            </div>
        </div>
    );
}

export default LoginComponent;