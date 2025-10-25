import "./index.css"
type propsName={
    name:string;
}
const Summa:React.FC<propsName>=({name})=>{
    return(
        <div className="h-screen bg-blue-400 mt-20">
            <h1 className="text-center">{name}</h1>
            <form className="flex flex-row items-center justify-center mt-10">
                <input type="text" placeholder="Enter a Todo" 
                className="rounded-full border-2 p-1 w-sm text-center 
                bg-white outline-none  shadow-sky-100 relative transition duration-200 ease-in-out hover:scale-110"/>
                <button type="submit"
                className="absolute right-132 bg-sky-600 rounded-full w-10 h-7.5 transition duration-200 ease-in-out hover:scale-110">Go</button>
            </form>

        </div>
    )
}
export default Summa;