import { useNavigate } from "react-router-dom"
import "./index.css"
import prev from "./Images/prev.png"
import next from "./Images/next.png"
// import dollor from "./Images/dolloe.png"
export const AddCard=()=>{
    const navigate=useNavigate();
    return(
        <div className="h-screen bg-gray-400 flex justify-center">
            <div className="w-[600px] h-5/6 shadow-xl/30 border-2 border-black  bg-white mt-12 grid grid-cols-2 gap-6">
            <img src="https://images.unsplash.com/photo-1690790427878-ecf29d8b686b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2FicmllbGxlJTIwcGVyZnVtZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"
             alt="" className="h-[100%] w-[300px]"/>
             <div className="flex flex-col gap-3 p-3">
                <p className="tracking-widest mt-15">PERFUME</p>
                <h1 className="font-black font-bold text-3xl">Gabrielle Essence Eau De Parfum</h1>
                <p className="text-[18px] mt-3">A floral, solar and voluptuous interpretation composed by Oliver polge, Perfumer-Creator for the House of CHANNEL.</p>
                <div className="flex flex-row gap-6 mt-4">
                <h1 className="font-extrabold text-green-700 text-4xl">$149.99</h1>
                <p className="line-through mt-2.5 opacity-70">$169.99</p>
                </div>
                <button onClick={()=>navigate("/profile")} className="w-[250px] h-[50px] bg-green-700 mt-7 rounded-full text-white transition duration-300 ease-in-out hover:scale-110">Add to Cart</button>
                <div className="flex flex-row gap-x-5 justify-center">
                <button onClick={()=>navigate("/")} className="bg-green-400"><img src={prev}></img></button>
                 <button onClick={()=>navigate("/profile")} className="bg-green-400"><img src={next}></img></button>
                 </div>
                </div>
            </div>
       </div>
    )
}