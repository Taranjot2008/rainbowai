import Rainbowlogo from "../assets/logo.png"
import { Link, useLocation } from "react-router-dom"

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

    const location = useLocation()

    return (
        <header className="navbar w-full h-15 absolute flex items-center justify-center px-5 py-4 z-1000 max-sm:p-3">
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
            </div>

            {location.pathname === "/userpage" ? 

            <div className="home-command absolute right-5 flex items-center justify-center gap-5">

                <Link to="/">
                    <i className="fa-solid fa-home text-2xl text-black max-sm:text-lg hover:cursor-pointer"></i>    
                </Link>
                

            </div>

            : 
            
            <div className="user-command absolute right-5 flex items-center justify-center gap-5">

                <Link to="/userpage">
                    <i className="fa-solid fa-user text-2xl text-black max-sm:text-lg hover:cursor-pointer"></i>    
                </Link>
                

            </div>}
            
            
        </header>
    )
}