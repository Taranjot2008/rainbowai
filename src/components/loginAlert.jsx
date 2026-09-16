import React from 'react'

export default function LoginAlert() {
  return (
    <div className="alert-box absolute top-6.5 bg-purple-400 shadow-2xl rounded-lg z-1000 py-5 px-6 flex flex-col items-center gap-3">
        <p className="alert-text text-xl text-[#fafafa] font-bold font-(family-name:--alert-font)">
          You are Logged In! <i className="fa-solid fa-circle-check text-xl text-[#39FF14]"></i>
        </p>
    </div>
  )
}