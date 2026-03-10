import { useState } from "react";
import { useNavigate } from "react-router-dom";
export const Login=(props)=>{

    const [credential,setCredential] =useState({email:"",password:""})
      const navigate = useNavigate();
 const handelClick =async(e)=>{
    e.preventDefault();
        const response = await fetch(`http://localhost:5000/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"},
    body: JSON.stringify({
      email:credential.email,password:credential.password
    })  
      
  });
  const json = await response.json();
    console.log(json);
     if(json.success){
  //redirect
  localStorage.setItem('token',json.authToken)
      props.showAlert("LOGGED IN SUCCESFULLY","success");
  navigate("/");
  // Force a page reload to refresh the state
  window.location.reload();
 } else {
  props.showAlert("Invalid Credantials","danger");
 }
 }

   const onChange = (e) => {
    setCredential({ ...credential, [e.target.name]: e.target.value });
  };     
   return (
  <div className="container mt-5">
    <div className="row justify-content-center">
      <div className="col-md-4">

        <h2 className="text-center mb-4">Login To Continue</h2>

        <form onSubmit={handelClick}>
          
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              value={credential.email}
              onChange={onChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              value={credential.password}
              onChange={onChange}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>

        </form>

      </div>
    </div>
  </div>
);
}
export default Login;