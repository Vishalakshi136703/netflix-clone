import { useNavigate } from "react-router-dom";
import "./SignIn.css";

function SignIn() {

    const navigate = useNavigate();

    return (
        <div className="signin">

            <div className="overlay"></div>

            <h1 className="netflix-logo">NETFLIX</h1>

            <div className="signin-box">

                <h2>Sign In</h2>

                <input
                    type="email"
                    placeholder="Email or phone number"
                />

                <input
                    type="password"
                    placeholder="Password"
                />

                <button
                    onClick={() => navigate("/home")}
                >
                    Sign In
                </button>

                <div className="signin-options">

                    <label>
                        <input type="checkbox" />
                        Remember me
                    </label>

                    <span>Need Help?</span>

                </div>

                <p className="signup-text">
                    New to Netflix?

                    <span
                        onClick={() => navigate("/signup")}
                    >
                        {" "}Sign up now.
                    </span>

                </p>

            </div>

        </div>
    );
}

export default SignIn;