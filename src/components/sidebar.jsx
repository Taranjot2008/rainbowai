import React from 'react'

const Sidebar = ({ showSidebar, activateSidebar }) => {
  return (
    <div className={`sidebar absolute top-0 w-md h-full bg-emerald-400 z-1000 flex flex-col items-center pt-30
    transition-all duration-400 ease-in-out ${showSidebar ? 'left-0' : '-left-full'}`}>
        <i onClick={activateSidebar} 
        className="fa-solid fa-xmark text-2xl z-2000 text-white max-sm:text-lg hover:cursor-pointer
                    absolute top-4 left-5"></i>
        <div className="content-container flex flex-col items-center w-full px-5">
            <div className="content-item ">
                <i className="fa-solid fa-house text-xl"></i>
                <h2 className='text-xl'>Home</h2>
            </div>
            <div className="content-item">
                <i className="fa-solid fa-circle-info text-xl"></i>
                <h2 className='text-xl'>About</h2>
            </div>
            <div className="content-item">
                <i className="fa-solid fa-envelope text-xl"></i>
                <h2 className='text-xl'>Contact</h2>
            </div>
            <div className="content-item">
                <i className="fa-solid fa-gear text-xl"></i>
                <h2 className='text-xl'>Settings</h2>
            </div>
        </div>

        <div className="terms-privacy absolute bottom-30 flex items-center justify-around w-full">
            <p className="terms-text text-white text-lg font-light hover:text-[#eaeaea] hover:cursor-pointer">Terms & Conditions</p>
            <p className="privacy-text text-white text-lg font-light hover:text-[#eaeaea] hover:cursor-pointer">Privacy Policy</p>
        </div>

        <div className="icon-container absolute bottom-16 flex justify-center items-center gap-4">
            <i className="fa-brands fa-twitter text-lg text-white hover:cursor-pointer hover:text-[#eaeaea]"></i>
            <i className="fa-brands fa-facebook text-lg text-white hover:cursor-pointer hover:text-[#eaeaea]"></i>
            <i className="fa-brands fa-instagram text-lg text-white hover:cursor-pointer hover:text-[#eaeaea]"></i>
            <i className="fa-brands fa-linkedin text-lg text-white hover:cursor-pointer hover:text-[#eaeaea]"></i>
            <i className="fa-brands fa-github text-lg text-white hover:cursor-pointer hover:text-[#eaeaea]"></i>
        </div>
        <p className="text-white font-light text-xl absolute bottom-4">Powered by Gemini AI</p>
    </div>
  )
}

export default Sidebar