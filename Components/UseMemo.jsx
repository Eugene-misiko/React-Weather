import React,{useState, useMemo } from "react";

 function UseMemo() {


    const [counter, setCounter] = useState(1)
    const result = useMemo(() => {
      return factorial(counter)
    },[counter]);//this is the function that is causing the slowness
    const [name, setName] = useState("");

    return(
        <>
            <div className="bg-cyan-950 h-200">
                <h1 className="text-center text-white text-3xl m-4">
                Factorial of {counter} is: <span>{result}</span>
                </h1>
                <div className="flex justify-center gap-4 mt-20 m-3">
                    <button onClick={() => setCounter(counter - 1)} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer">Decrement</button>
                    <button onClick={() => setCounter(counter + 1)} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer">Increment</button>
                </div>
                <hr /><hr />
                <div className="text-center font-bold">
                    <label htmlFor="name">Enter Name</label>
                </div>
                    <div className="text-center   rounded ">
                        <input type="text" 
                         placeholder="Enter name" 
                         value={name} 
                         onChange={(e) => setName(e.target.value)}
                         className="bg-white rounded-xl border-blue-500"  />
                         <hr /><hr />
                         <DisplayName name={ name}></DisplayName>
                         
                    
                </div>
            </div>
            </>
    )
}

const DisplayName = React.memo(({name}) =>{
   console.log("rendered");
   return <p>{`My name is ${name}`}</p>
});

function factorial(n) {
    let i = 0;
    while(n < 200000000) i++;
    if (n < 0 ) {
        return -1
    }
    if (n === 0) {
        return 1;
    }
    return n * factorial(n - 1)

}
export default UseMemo