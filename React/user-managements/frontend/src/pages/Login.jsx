import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom';



const Login = ()=>{
    const dispatch = useDispatch()
    const navigate = useNavigate();

    const { isAuthenticated, status, error, role } = useSelector(
    (state) => state.auth
  )

    const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

   const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

    const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(loginUser(formData))
  }

    useEffect(() => {
    if (isAuthenticated) {
      if (role === 'admin') navigate('/admin')
      else navigate('/home')
    }
  }, [isAuthenticated, role, navigate])

  return (
    <div className="page page--auth">
        <h2 className="page-title">Login</h2>

        <form className="form" onSubmit={handleSubmit}>
            <input
            className="input"
            type="text"
            name="email"
            placeholder="Email"
            onChange={handleChange} />

            <input
            className="input"
            type="password"
            name="password"
            placeholder="password"
            onChange={handleChange}
             />

             <button className="button button--primary" type="submit" disabled={status==='loading'}>
                {status==='loading' ? "Logging in..." : "Login"}
             </button>
        </form>

        {error && <p className="form-error">{error}</p>}

        <p className="form-footer">
          Don't have an account? <Link className="text-link" to="/register">Register</Link>
        </p>
    </div>
  )
}

export default Login 
