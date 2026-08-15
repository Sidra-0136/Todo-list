import React, { useState } from "react";
import { myDatabase } from "../supabase";

function Auth() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!email || !password || (isSignUp && !name)) {
      alert("Please fill in all required fields.");
      return;
    }

    if (isSignUp && password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    if (isSignUp) {
      const { error } = await myDatabase.auth.signUp({
        email: email,
        password: password,
        options: {
          data: {
            name: name,
          },
        },
      });

      if (error) {
        alert("Error signing up: " + error.message);
      } else {
        alert(
          "Sign up successful! Please check your email to confirm your account."
        );

        setName("");
        setEmail("");
        setPassword("");
      }
    } else {
      const { error } = await myDatabase.auth.signInWithPassword({
        email: email,
        password: password,
      });

      if (error) {
        alert("Error logging in: " + error.message);
      }
    }

    setLoading(false);
  }

  return (
    <div className="auth-card">
      <h2>
        {isSignUp ? "Create Your Account ✨" : "Welcome Back 👋"}
      </h2>

      <p className="auth-description">
        {isSignUp
          ? "Start organizing your tasks and make progress every day."
          : "We're happy to see you again. Log in to continue organizing your day."}
      </p>

      <form onSubmit={handleSubmit} className="auth-form">

        {isSignUp && (
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        )}

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        </div>

        {isSignUp && (
          <p className="password-hint">
            Password must be at least 6 characters.
          </p>
        )}

        <button
          type="submit"
          className="save-btn auth-submit-btn"
          disabled={loading}
        >
          {loading
            ? isSignUp
              ? "Creating account..."
              : "Logging in..."
            : isSignUp
            ? "Sign Up"
            : "Log In"}
        </button>
      </form>

      <button
        onClick={() => {
          setIsSignUp(!isSignUp);
          setName("");
          setEmail("");
          setPassword("");
          setShowPassword(false);
        }}
        className="toggle-auth-btn"
      >
        {isSignUp
          ? "Already have an account? Log In"
          : "Don't have an account? Sign Up"}
      </button>
    </div>
  );
}

export default Auth;