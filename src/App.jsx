import { useState } from "react"


function App() {
  const [color, setColor] = useState("olive")
  return (

    <>

      <div className="w-full h-screen duration-200" style={{ backgroundColor: color }} >

        <div className=" fixed flex flex-wrap justify-center  bottom-12 inset-x-0 px-2 "> </div>

        <div className=" flex flex-wrap justify-center gap-3 shadow-lg  px-3 py-2 rounded-xl">
          <button onClick={ ()=> setColor("red")} className=" px-4 outline-none py-1 rounded-full text-white shadow-fuchsia-100" style={{ backgroundColor: "red" }}> Red</button>
                  <button onClick={ ()=> setColor("green")} className=" px-4 outline-none py-1 rounded-full text-white shadow-fuchsia-100" style={{ backgroundColor: "green" }}> Green</button>
          <button onClick={ ()=> setColor("blue")} className=" px-4 outline-none py-1 rounded-full text-white shadow-fuchsia-100" style={{ backgroundColor: "blue" }}> Blue</button>
          <button onClick={ ()=> setColor("yellow")} className=" px-4 outline-none py-1 rounded-full text-white shadow-fuchsia-100" style={{ backgroundColor: "yellow" }}> Yellow</button>
          <button onClick={ ()=> setColor("white")} className=" px-4 outline-none py-1 rounded-full text-Black shadow-fuchsia-100" style={{ backgroundColor: "White" }}> White</button>
          <button onClick={ ()=> setColor("black")} className=" px-4 outline-none py-1 rounded-full text-white shadow-fuchsia-100" style={{ backgroundColor: "Black" }}> Black</button>
          <button onClick={ ()=> setColor("purple")} className=" px-4 outline-none py-1 rounded-full text-white shadow-fuchsia-100" style={{ backgroundColor: "Purple" }}> Purple</button>

        
        
        
        
        </div>
      </div>


    </>
  )
}

export default App
