import React from 'react'

export default function SaveAlert() {
  return (
    <div className="alert-box absolute top-6.5 bg-emerald-400 shadow-2xl rounded-lg z-1000 py-5 px-6 flex flex-col items-center gap-3">
        <p className="alert-text text-xl text-[#fafafa] font-bold font-(family-name:--alert-font)">
          Palette Saved!
        </p>
    </div>
  )
}