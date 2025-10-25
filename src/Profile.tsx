import "./index.css";
import prev from "./Images/prev.png"
import { useNavigate } from "react-router-dom";
export const Profile = () => {
    const navigate=useNavigate();
  return (
    <div className="bg-gradient-to-r h-screen flex justify-center items-start pt-20 from-pink-400 to-green-300">
        <button onClick={()=>navigate("/addcard")}><img src={prev}></img></button>
      <div className="w-[400px] h-auto rounded-2xl flex flex-col items-center border-2 border-black bg-gradient-to-r from-blue-400 to-violet-500 p-6 shadow-lg">
        
        {/* Profile Image */}
        <img
          src="https://images.unsplash.com/photo-1519058082700-08a0b56da9b4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWVufGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600"
          alt="Profile"
          className="rounded-full w-32 h-32 shadow-xl mt-4"/>

        {/* Profile Info */}
        <div className="grid grid-cols-2 gap-y-2 w-full mt-8 text-white pr-3">
          <h1 className="font-bold">Name:</h1>
          <p>Suresh</p>

          <h1 className="font-bold">DOB:</h1>
          <p>31/05/2001</p>

          <h1 className="font-bold">Age:</h1>
          <p>24</p>

          <h1 className="font-bold">Role:</h1>
          <p>Software Engineer</p>

          <h1 className="font-bold">Gender:</h1>
          <p>Male</p>

          <h1 className="font-bold">Education:</h1>
          <p>MCA</p>

          <h1 className="font-bold">Address:</h1>
          <p>Nungambakkam, Chennai</p>

          <h1 className="font-bold">Contact No:</h1>
          <p>9360708278</p>

          <h1 className="font-bold">Email:</h1>
          <p>sureshprasanth@gmail.com</p>
        </div>
      </div>
    </div>
  );
};
