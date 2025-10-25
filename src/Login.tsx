import { useState, type FC } from "react";
import "./index.css";
import { Link } from "react-router-dom";


  type Loginform={
    mobile:string,
    pass:string
  }
  type Errors={
    mobile:string,
    pass:string
  }
const Login: FC = () => {
  const[form,setForm]=useState<Loginform>({mobile:"",pass:""});
  const[error,setError]=useState<Errors>({mobile:"",pass:""});
  const validForm=():boolean=>{
    const newError:Errors={mobile:"",pass:""};
    if(!form.mobile.trim()){
      newError.mobile="Mobile Number is Required";
    }else if(form.mobile.length!=10){
       newError.mobile="Mobile Number should be 10 Digit";
    }
    if(!form.pass.trim()){
      newError.pass="Pass is required";
    }else if(form.pass.length<=6){
      newError.pass="Password must be atleast 6 Digit";
    }
    setError(newError);
    return !newError.mobile && !newError.pass;
  }
  return (
   <div className="w-[90%] max-w-sm mx-auto my-20 p-6 border-gray-400 rounded-lg shadow-md bg-white">
    <h1 className="text-xl lg:text-2xl font-bold text-center mb-6">Log In</h1>
    <form className="flex flex-col gap-4"
    onSubmit={(e)=>{
      e.preventDefault();
      if(validForm()){
        alert("LogIn Successful");
      }
    }}>
      <label className="text-sm mx-3 font-medium text-gray-700">Mobile</label>
      <input type="tel" placeholder="Enter Mobile"
      value={form.mobile}
      onChange={(e)=>setForm({...form,mobile:e.target.value})}
      className="w-full rounded-full px-4 py-2 border outline-1  border-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-200"/>
      {error.mobile && <p className="text-red-500">{error.mobile}</p>}
      <label className="text-sm mx-3 font-medium text-gray-700">Password</label>
      <input type="password" placeholder="Enter Password"
      value={form.pass}
      onChange={(e)=>setForm({...form,pass:e.target.value})}
      className="w-full  px-4 py-2 rounded-full border outline-1  border-gray-400 p-4 focus:outline-none focus:ring-2 focus:ring-sky-200" />
      {error.pass && <p className="text-red-500">{error.pass}</p>}
      <button className="bg-sky-400 w-full mt-5 hover:bg-sky-700 rounded-full p-4">Log In</button>
     <Link to={"/signin"}>
     <p className="text-center cursor-pointer">New User? Register</p>
     </Link>
    </form>
   </div>
  ); 
};

export default Login;
