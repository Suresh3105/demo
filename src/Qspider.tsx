
import { useNavigate } from "react-router-dom"
import "./index.css"
import next from "./Images/next.png"
export const Qspider:React.FC=()=>{
    const navigate=useNavigate();
    return(
        <div className="h-screen bg-amber-200 flex justify-center">
        <div className="border-2 border-black w-[400px] h-4/5 bg-white flex flex-col rounded-2xl mt-6 gap-2">
        <img src="https://blog-card-preview-ten.vercel.app/_next/static/media/illustration-article.0a1559d0.svg" 
        alt="Card-Image" className="w-[380px] h-1/2 pl-4 rounded-2xl" />
        <h2 className="font-bold font-black bg-amber-200 rounded-md w-[100px] text-center ml-4">Learning</h2>
        <p className="ml-4 font-medium">Published 21 Dec 2023</p>
        <h1 className="ml-4 font-black font-bold text-xl">HTML & CSS foundations</h1>
        <p className="ml-4 text-[18px]">These languages are the backbone of every website defining strcutre, content and presentation.</p>
        <div className="flex flex-row mt-2">
        <img src="https://plus.unsplash.com/premium_photo-1672239496290-5061cfee7ebb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bWVufGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600"
         alt="DP" className="rounded-full w-10 h-10 ml-4"/>
         <p className="ml-4 font-black font-bold text-xl mt-2">Greg Hooper</p>
           <button onClick={()=>navigate("/addcard")} ><img src={next} className="ml-40"></img></button>
        </div>
        </div>
        </div>
    )
}