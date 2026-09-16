import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

import LoginAlert from '../components/loginAlert'

export default function Login() {
  const navigate = useNavigate()

  const [name, setName]= React.useState("")
  const [password, setPassword] = React.useState("")
  const [showAlert, setShowAlert] = React.useState(false)

  //time interval constants
  const [isSending, setIsSending] = React.useState(false)
  const [isLoggedIn, setIsLoggedIn] = React.useState(false)

  const submitForm = () => {
    event.preventDefault()

    setName("")
    setPassword("")
    setIsSending(true)

    setTimeout(() => {
      localStorage.setItem("username", name)
      setIsSending(false)
      setIsLoggedIn(true)
      setShowAlert(true)
    }, 2000)
  }

  React.useEffect(() => {
    if (isLoggedIn) {
      const timer = setTimeout(() => {
        setIsLoggedIn(false)
        setShowAlert(false)
        navigate("/")
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [isLoggedIn, navigate])

  return (
    <section className="login-page flex justify-center relative max-sm:flex-col max-sm:h-screen max-sm:justify-between">
      <Link to="/">
        <i className="fa-solid fa-house absolute top-4 left-4 text-emerald-500 text-2xl"></i>
      </Link>

      {showAlert && <LoginAlert />}

      <div className="login-info w-[50vw] h-screen flex items-center justify-center max-sm:w-full max-sm:h-[50vh]">
        <form 
        onSubmit={submitForm} 
        className="p-12 h-80 w-full max-sm:px-6">
          <h2 className="text-3xl font-bold mb-10 text-black">Login</h2>
          <div className="mb-4">
            <label htmlFor="name" className="block text-xl text-gray-700 font-bold mb-2">Name</label>
            <input 
            type="text" 
            id="name" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border w-full text-gray-700 border-gray-300 rounded py-2 px-3 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
            </div>
          <div className="mb-4">
            <label htmlFor="password" className="block text-xl text-gray-700 font-bold mb-2">Password</label>
            <input 
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            id="password" 
            className="border w-full text-gray-700 border-gray-300 rounded py-2 px-3 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
          <button
          disabled = {isSending}
          className="bg-emerald-500 hover:bg-emerald-600 hover:cursor-pointer text-white font-bold py-2 px-4 rounded">
            {isSending ? "Logging In..." 
            : isLoggedIn ? 
            "Logged In!" : "Login"}
          </button>
        </form>
      </div>
      <div className="solid-part h-screen bg-emerald-500 flex items-center relative">
          <dotlottie-wc 
          src="https://lottie.host/c104f1f3-bbbd-4f33-8ea6-4f96bad0598f/FjzE8b9BP5.lottie"
          className="login-animation" 
          autoplay loop></dotlottie-wc>
      </div>
    </section>
  )
}
