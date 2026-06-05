import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Login.css";
import logo from "../../assets/logo.png";

const Login = () => {
  const { login, signup, user } = useAuth();
  const navigate = useNavigate();

  const [signState, setSignState] = useState("Sign In");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      navigate("/", { replace: true });
    }
  }, [user, navigate]);

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const validateField = (field, value) => {
    switch (field) {
      case "name":
        if (!value.trim()) return "Name is required";
        if (value.trim().length < 2) return "Name must be at least 2 characters";
        return "";
      case "email":
        if (!value.trim()) return "Email is required";
        if (!validateEmail(value)) return "Please enter a valid email";
        return "";
      case "password":
        if (!value) return "Password is required";
        if (value.length < 6) return "Password must be at least 6 characters";
        // optional stronger rule: require number + letter
        if (!/[A-Za-z]/.test(value) || !/[0-9]/.test(value))
          return "Password must include letters and numbers";
        return "";
      default:
        return "";
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (signState === "Sign Up") {
      newErrors.name = validateField("name", name);
    }
    newErrors.email = validateField("email", email);
    newErrors.password = validateField("password", password);

    // remove empty messages
    Object.keys(newErrors).forEach((k) => {
      if (!newErrors[k]) delete newErrors[k];
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const firebaseErrorMessages = {
    "auth/invalid-email": "Invalid email address.",
    "auth/user-not-found": "No account found with this email.",
    "auth/wrong-password": "Incorrect password.",
    "auth/weak-password": "Password is too weak (minimum 6 characters).",
    "auth/email-already-in-use": "This email is already in use.",
    "auth/too-many-requests": "Too many attempts. Please try again later.",
    "auth/invalid-credential": "Invalid credentials provided.",
  };

  const user_auth = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the errors above");
      return;
    }

    // clear previous field errors
    setErrors({});

    try {
      if (signState === "Sign In") {
        await login(email, password);
        toast.success("Signed in successfully");
        navigate("/", { replace: true });
      } else {
        await signup(name, email, password);
        toast.success("Account created successfully");
        navigate("/", { replace: true });
      }
    } catch (error) {
      const code = error?.code || "";
      const friendly = firebaseErrorMessages[code] || (error?.message || "Authentication failed");

      // map some errors to field-level messages
      if (code === "auth/wrong-password") {
        setErrors({ password: "Incorrect password" });
      } else if (code === "auth/user-not-found") {
        setErrors({ email: "No account found with this email" });
      } else if (code === "auth/invalid-email") {
        setErrors({ email: "Invalid email address" });
      } else if (code === "auth/weak-password") {
        setErrors({ password: "Password is too weak (min 6 chars)" });
      }

      toast.error(friendly);
    }
  };

  const handleToggle = () => {
    setSignState(signState === "Sign In" ? "Sign Up" : "Sign In");
    setErrors({});
    setName("");
    setEmail("");
    setPassword("");
  };

  // handlers with inline validation on change/blur
  const handleChange = (field, value) => {
    if (field === "name") setName(value);
    if (field === "email") setEmail(value);
    if (field === "password") setPassword(value);

    // validate as user types and clear single-field error when fixed
    setErrors((prev) => {
      const next = { ...prev };
      const err = validateField(field, value);
      if (err) next[field] = err;
      else delete next[field];
      return next;
    });
  };

  const handleBlur = (field, value) => {
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, ...(err ? { [field]: err } : {}) }));
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <img src={logo} alt="Netflix Logo" className="login-logo" />
        <form onSubmit={user_auth} className="login-form" noValidate>
          {signState === "Sign Up" && (
            <div className="form-group">
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => handleChange("name", e.target.value)}
                onBlur={(e) => handleBlur("name", e.target.value)}
                className={errors.name ? "input-error" : ""}
                aria-invalid={!!errors.name}
                required
              />
              {errors.name && <span className="error-msg">{errors.name}</span>}
            </div>
          )}

          <div className="form-group">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => handleChange("email", e.target.value)}
              onBlur={(e) => handleBlur("email", e.target.value)}
              className={errors.email ? "input-error" : ""}
              aria-invalid={!!errors.email}
              required
            />
            {errors.email && <span className="error-msg">{errors.email}</span>}
          </div>

          <div className="form-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => handleChange("password", e.target.value)}
              onBlur={(e) => handleBlur("password", e.target.value)}
              className={errors.password ? "input-error" : ""}
              aria-invalid={!!errors.password}
              required
            />
            {errors.password && (
              <span className="error-msg">{errors.password}</span>
            )}
          </div>

          <button type="submit" className="login-btn">
            {signState}
          </button>
        </form>

        <div className="login-toggle">
          {signState === "Sign In" ? (
            <p>
              New to Netflix?{" "}
              <span onClick={handleToggle}>Sign Up Now</span>
            </p>
          ) : (
            <p>
              Already have account?{" "}
              <span onClick={handleToggle}>Sign In Now</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
