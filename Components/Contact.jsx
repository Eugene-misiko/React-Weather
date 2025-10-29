import React from "react";
import Navbar from "./Navbar"; 
import Footer from "./Footer";
const Contact = () => {
    return(
        <>
        <Navbar />
        <div className="flex grid bg-blue-500 p-3 text-center m-60 rounded-xl mt-8">
            <h1 className="">Contuct us</h1>
            <p>Eail: support@mail.com</p>
        </div>
        <Footer />
        </>
    )
}
export default Contact