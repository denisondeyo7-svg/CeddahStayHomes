import { useState } from 'react';
import {Link} from 'react-router-dom'
import formimg from '../assets/daytime.jpg'
function RegisterComponent() {

    const [Room,Showroom]=useState();
    return (
        <div>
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

                        <div className="input">
                            <select name="house" id="house">
                                <option value=""onClick={()=>Showroom(Room)}>L Series</option>
                                {Room ?<div className="l">
                                        <option value="L1">L1</option>
                                        <option value="L2">L2</option>
                                        <option value="L3">L3</option>
                                        <option value="L4">L4</option>
                                        <option value="L5">L5</option>
                                        <option value="L6">L6</option>
                                        <option value="L7">L7</option>
                                        <option value="L8">L8</option>
                                        <option value="L9">L9</option>
                                    </div> :""}
                                
                                    
                                

                                <option value=""onClick={()=>Showroom(!Room)}>M Series</option>
                                {Room && (
                                    <div className="l">
                                        <option value="M1">M1</option>
                                        <option value="M2">M2</option>
                                        <option value="M3">M3</option>
                                        <option value="M4">M4</option>
                                        <option value="M5">M5</option>
                                        <option value="M6">M6</option>
                                       
                                    </div>
                                )}

                                <option value=""onClick={()=>Showroom(!Room)}>R Series</option>
                                {Room && (
                                    <div className="l">
                                        <option value="R1">R1</option>
                                        <option value="R2">R2</option>
                                        <option value="R3">R3</option>
                                        <option value="R4">R4</option>
                                        <option value="R5">R5</option>
                                        <option value="R6">R6</option>
                                        
                                    </div>
                                )}

                                

                            </select>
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