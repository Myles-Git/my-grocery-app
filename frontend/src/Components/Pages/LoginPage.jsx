import LoginForm from "../Form/LoginForm";
import { Link } from "react-router-dom";

function LoginPage(){

    return(
        <div className="login-page">
            <div className="login-box">
                <img src="/logo-my-grocery.png" style={{width: "300px"}}/>
                <LoginForm />
            </div>
            <div className="register-box">
                <div style={{fontWeight:"bold", marginTop:"20px"}}>Don't have an account?</div>
                 <Link to="/register"> <button className="submit-button">Register</button> </Link>
            </div>
        </div>
    )
}

export default LoginPage;