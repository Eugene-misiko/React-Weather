import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
const Home = () => {
    return(
        <>
        <Navbar />
        <div className="bg-blue-500 m-1 justify-center items-center flex flex-col rounded-xl">
            <h1>Welcome Home</h1>
            <p>Your Journey begins here</p>
            <button className="m-3 bg-green-500 p-1 rounded">Get started</button>
        </div>
        <Footer />
        </>
    )
}
export default Home