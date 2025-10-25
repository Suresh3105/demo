import { useState, type FC } from "react";
import "./index.css";
import { Link, useNavigate } from "react-router-dom";
type signinForm={
    name:string,
    mobile:string,
    pass:string,
    confrim:string
}
type Errors={
    name:string,
    mobile:string,
    pass:string,
    confrim:string
}
const Signin:FC=()=>{
    const[form,setForm]=useState<signinForm>({name:"",mobile:"",pass:"",confrim:""});
    const[error,setError]=useState<Errors>({name:"",mobile:"",pass:"",confrim:""});
    const newError:Errors={name:"",mobile:"",pass:"",confrim:""};
    const navigate=useNavigate();
    const validform=():boolean=>{
        if(!form.name){
            newError.name="Name is required";
        }
        if(!form.mobile){
             newError.mobile="Mobile is required";
        }else if(form.mobile.length!=10){
             newError.mobile="Please Enter 10 digit Number";
        }
         if(!form.pass){
             newError.pass="Pass is required";
        }else if(form.mobile.length!=10){
             newError.pass="Please Enter 6 digit Password";
        }
        if(!form.confrim){
             newError.confrim="Confirm Password is required";
        }else if(form.pass!==form.confrim){
             newError.confrim="Password must be match";
        }
        setError(newError)
        return !newError.name && !newError.mobile && !newError.pass && !newError.confrim;
    }
    return(
        <div className="w-[90%] max-w-sm flex flex-col items-center justify-center mx-auto mt-7 py-5 bg-white shadow-gray-400 shadow-md">
            <h1 className="text-xl lg:text-2xl font-bold">Sign In</h1>
            <form className="flex flex-col gap-2"
            onSubmit={(e)=>{
                e.preventDefault();
                // if(validform()){
                //     alert("Sign In Successful");
                //     navigate("/dashboard");
                // }
            }}>
                <label className="font-medium mt-3 mx-2">Name</label>
                <input type="text" placeholder="Enter Name"
                value={form.name}
                onChange={(e)=>setForm({...form,name:e.target.value})}
                className="rounded-full px-4 py-2 outline-1 focus:outline-none focus:ring-2 focus:ring-sky-200" />
                  {error.name && <p className="text-red-400">{error.name}</p>}
                <label className="font-medium mx-2">Mobile</label>
                <input type="tel"  placeholder="Enter Mobile"
                 value={form.mobile}
                onChange={(e)=>setForm({...form,mobile:e.target.value})}
                 className="rounded-full px-4 py-2 outline-1 focus:outline-none focus:ring-2 focus:ring-sky-200" />
                 {error.mobile && <p className="text-red-400">{error.mobile}</p>}
                <label className="font-medium mx-2">Password</label>
                <input type="password" placeholder="Enter Password" 
                 value={form.pass}
                onChange={(e)=>setForm({...form,pass:e.target.value})}
                 className="rounded-full px-4 py-2 outline-1 focus:outline-none focus:ring-2 focus:ring-sky-200" />
                   {error.pass && <p className="text-red-400">{error.pass}</p>}
                <label className="font-medium mx-2">Confirm Password</label>
                <input type="password" placeholder="Confirm Password"
                 value={form.confrim}
                onChange={(e)=>setForm({...form,confrim:e.target.value})}
                 className="rounded-full px-4 py-2 outline-1 focus:outline-none focus:ring-2 focus:ring-sky-200" />
                   {error.confrim && <p className="text-red-400">{error.confrim}</p>}
                <button className="font-medium bg-sky-300 rounded-full hover:bg-sky-600 mt-3 py-3"
                onClick={()=>navigate("/summa",{state : {name:form.name}})}>Sign In</button>
                <Link to="/login">
                <p >already have an account?<a href="" className="text-blue-600 font-medium"> LogIn</a></p>
                </Link>
            </form>
        </div>
    )
}
export default Signin;