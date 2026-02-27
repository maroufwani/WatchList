import { useState, useEffect } from "react";
import axios from "axios";
import {GoogleOAuthProvider, GoogleLogin} from '@react-oauth/google'
import { Link, Navigate, useNavigate } from "react-router-dom";


function Login({ setUser }) {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const [errors,setErrors]=useState({});
    const [message,setMessage]=useState("");
    const handleChange = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setFormData({
            ...formData,
            [name]: value
        });
    }
    const validate= ()=>{
        let newErr={};
        let isValid=true;
        if(formData.email.length===0){
            newErr.email="Email is required";
            isValid=false;
        }
        if(formData.password.length===0){
            newErr.password="Password is required";
            isValid=false;
        }
        setErrors(newErr);
        errors ? setMessage("") : null; 
        return isValid;
    }
    const handleFormSubmit = async (e) => {
        e.preventDefault();
        if(validate()){
            try{
                const body={
                    email: formData.email,
                    password: formData.password
                };
                const config={ withCredentials: true };
                const res = await axios.post('http://localhost:5001/auth/login',body,config);
                setUser(res.data.user);
                console.log(res);
                setMessage("Login successful");
                setTimeout(() => {
                    navigate("/");
                }, 1000);
            } catch (err) {
                console.log(err.response.data.message);
                setErrors({
                    message: err.response.data.message || 'Something went wrong, please try again'
                })
            }
        } else {
            console.log("Validation failed", errors);
        }
    }
    const handleGoogleSuccess = async (authResponse) =>{
        try{
            const body = {
                idToken: authResponse?.credential,
            };
            const res = await axios.post('http://localhost:5001/auth/google-auth', body, {withCredentials: true});
            console.log(res);
            setUser(res.data.user);
            setMessage("Google SSO login successful");
            // setUser(res.data.user);
        } catch (err) {
            console.log(err);
            setErrors({message: 'Unable to process google sso, please try again!'})
        }
    }

    const handleGoogleFailure = (err) =>{
        console.log(err);
        setErrors({
            message: 'Something went wrong while performing google single sign-on'
        })
    }
    return (
        <div className="section auth-wrapper">
            <div className="auth-box">
                <div className="text-center">
                    <h3>Login Page</h3>
                </div>
                {message && (<div className="alert alert-success" role="alert">{message}</div>)}
                {errors.message && (<div className="alert alert-warning" role="alert">{errors.message}</div>)}
                
                <form onSubmit={handleFormSubmit}>
                    <div className="mb-2">
                        <label>Email:</label>
                        <input className="form-control" type="email" name="email" onChange={handleChange} />
                        {errors.email && (<span className="text-danger">{errors.email}</span>)}
                    </div>
                    <div className="mb-2">
                        <label>Password:</label>
                        <input className="form-control" type="password" name="password" onChange={handleChange} />
                        {errors.password && (<span className="text-danger">{errors.password}</span>)}
                    </div>
                    <button className="btn mt-3" type="submit" style={{width: '100%'}}>Login</button>
                </form>
                
                <div className="text-center mt-3 mb-3">
                    <span>Can't remember your password? <Link to='/reset' className="main-color">Reset here</Link></span>
                </div>

                <div className="d-flex justify-content-center">
                    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
                        <GoogleLogin onSuccess={handleGoogleSuccess} onError={handleGoogleFailure}/>
                    </GoogleOAuthProvider>
                </div>
            </div>
        </div>
    );
}
export default Login;