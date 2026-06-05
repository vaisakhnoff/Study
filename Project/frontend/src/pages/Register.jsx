import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from 'react-redux'
import { registerUser } from "../features/auth/authSlice";




const Signup = () => {

  const [showPassword, setShowPassword] = useState(false);
  const [form,setForm] = useState({name:"",email:"",password:''})
  const [error,setError] = useState(null);
  const [success,setSuccess] = useState(null);
  const [loading,setLoading] = useState(false);
  const [validationErrors,setValidationErrors] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e)=>{
    setForm({...form,[e.target.name] :e.target.value})
    setValidationErrors({...validationErrors,[e.target.name] : ""})

    setError(null);
    
  }

  const validateForm = ()=>{
     const errors = {};

     if(!form.name.trim()){
        errors.name = "Name is required";
     }else if(form.name.length < 2){
        errors.name = "Name must be at least 2 characters"
     }

     if(!form.email.trim()){
        errors.email = "Email is required";
     }else if(!/^\S+@\S+\.\S+$/.test(form.email)){
        errors.email = "Please enter a valid email"
     }

     if(!form.password.trim()){
        errors.password = 'Password is required'
     }else if(form.password.length < 6){
        errors.password = 'Password must be at least 6 characters'
     }

     return errors
  }

   const handleSubmit = async (e)=>{

    e.preventDefault();

    const errors = validateForm();

    if(Object.keys(errors).length >0){
        setValidationErrors(errors)
        return 

    }
   

    setValidationErrors({})
    setLoading(true);
    setError(null);
    setSuccess(null)


     try {
     
      await dispatch(registerUser(form)).unwrap();
      setSuccess('User created successfully! Redirecting to login...');
      setTimeout(() => {
        navigate('/login')
      }, 1500);

     } catch (err) {
      setError(err || 'Registration failed')
     }
     finally {
      setLoading(false)
    }
    

   }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">

        <h1 className="text-3xl font-bold text-center mb-6">
          Create Account
        </h1>

        {error && (
  <div className="bg-red-100 text-red-700 p-2 rounded mb-3">
    {error}
  </div>
)}

{success && (
  <div className="bg-green-100 text-green-700 p-2 rounded mb-3">
    {success}
  </div>
)}

        <form className="space-y-4" onSubmit={handleSubmit}>

          
          <div>
            <label className="block text-gray-700 mb-1">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.name}
              onChange={handleChange}
            />

            {validationErrors.name && (
  <p className="text-red-500 text-sm mt-1">
    {validationErrors.name}
  </p>
)}   
          </div>

          <div>
            <label className="block text-gray-700 mb-1">
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.email}
              onChange={handleChange}
            />

            {validationErrors.email && (
  <p className="text-red-500 text-sm mt-1">
    {validationErrors.email}
  </p>
)}
          </div>

          {/* Password */}
         <div>
            <label className="block text-gray-700 mb-1">
              Password
            </label>

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                name="password"
                className="w-full border rounded-lg p-2 pr-10"
                value={form.password}
                onChange={handleChange}

                
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2 text-gray-500"
              >
                <i className="fa-solid fa-eye"></i>
              </button>

              {validationErrors.password && (
  <p className="text-red-500 text-sm mt-1">
    {validationErrors.password}
  </p>
)}

            </div>

          </div>

         
          <button
  className="w-full bg-green-500 text-white p-2 rounded-lg hover:bg-green-600 disabled:opacity-50"
  type="submit"
  disabled={loading}
>
  {loading ? "Creating..." : "Sign Up"}
</button>

          {/* Login Redirect */}
          <p className="text-center text-sm text-gray-600">
            Already have an account?
            <Link className="text-blue-500 cursor-pointer ml-1" to={'/'}>
              Login
            </Link>
          </p>

        </form>

      </div>

    </div>
  );
};

export default Signup;