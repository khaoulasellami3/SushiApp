import { useState } from "react";
import "./Signup.css";

const Signup = () => {
  const [currentState, setCurrentState] = useState("Sign up");

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-white to-red-300">
      <form className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currentState}</h2>
        </div>

        <div className="login-popup-inputs">
          {currentState === "Login" ? null : (
            <input type="text" placeholder="Your name" required />
          )}
          <input type="email" placeholder="Your email" required />
          <input type="password" placeholder="Password" required />
        </div>

        <button>
          {currentState === "Sign up" ? "Create account" : "Login"}
        </button>

        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, I agree to the terms of use & privacy policy.</p>
        </div>

        {currentState === "Login" ? (
          <p>
            Create a new account?{" "}
            <span
              className="text-red-500 cursor-pointer"
              onClick={() => setCurrentState("Sign up")}
            >
              Click here
            </span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span
              className="text-red-500 cursor-pointer"
              onClick={() => setCurrentState("Login")}
            >
              Login here
            </span>
          </p>
        )}
      </form>
    </div>
  );
};

export default Signup;
