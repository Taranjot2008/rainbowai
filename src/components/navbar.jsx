import Rainbowlogo from "../assets/logo.png"
// import { Link } from "react-router-dom"

export default function Navbar() { // activateSidebar, showSidebar
    const text = "RAINBOW"

    const colors = [
        "red",
        "orange",
        "#FFBF00",
        "green",
        "blue",
        "indigo",
        "violet"
    ]

    // const username = localStorage.getItem("username")

    /* const logout = () => {
        if (username) {
            localStorage.removeItem("username")
            window.location.reload()
        }
    }*/

    return (
        <header className="navbar w-full h-15 flex justify-center items-center px-5 py-4 z-1000 max-sm:p-3">
            {/*!showSidebar &&  
            <i onClick={activateSidebar} className="fa-solid fa-bars text-2xl text-black max-sm:text-lg hover:cursor-pointer"></i>
            */}
            <div className="rainbow-text font-bold flex items-center">
                <img src={Rainbowlogo} alt="rainbow_logo" className="w-18 aspect-auto max-sm:w-12" />
                {text.split("").map((char, i) => (
                    <span key={i} style={{ color: `${colors[i]}` }} className="wiggle-text text-4xl max-sm:text-xl">
                        {char}
                    </span>
                ))}
                <span className="text-gray-600 text-2xl max-sm:text-lg">.ai</span>
            </div>

            {/*<div className="user-commands flex items-center justofy-center gap-5">

                {username ? 
                    <button
                        onClick = {logout}
                        className="bg-emerald-500 hover:bg-emerald-600 hover:cursor-pointer text-white font-bold py-2 px-4 rounded">
                        Log Out
                    </button>
                    
                    :

                    <Link to="/login">
                        <i className="fa-solid fa-user text-2xl text-black max-sm:text-lg hover:cursor-pointer"></i>    
                    </Link>
                }
                

            </div>*/}
            
            
        </header>
    )
}