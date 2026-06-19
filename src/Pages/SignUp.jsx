import { useNavigate } from "react-router-dom";
import "./SignIn.css";

function SignUp() {

    const navigate = useNavigate();

    return (
        <div className="signin">

            <div className="overlay"></div>

            <h1 className="netflix-logo">NETFLIX</h1>

            <div className="signin-box">

                <h2>Sign Up</h2>

                <input
                    type="text"
                    placeholder="Full Name"
                />

                <input
                    type="email"
                    placeholder="Email Address"
                />

                <input
                    type="password"
                    placeholder="Password"
                />

                <input
                    type="password"
                    placeholder="Confirm Password"
                />

                <button
                    onClick={() => navigate("/home")}
                >
                    Create Account
                </button>

                <p className="signup-text">
                    Already have an account?

                    <span
                        onClick={() => navigate("/signin")}
                    >
                        Sign In
                    </span>
                </p>

            </div>

        </div>
    );
}

export default SignUp;