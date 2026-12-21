import React from 'react'

export default function CopiedAlert({ color }) {
  return (
    <div className="alert-box absolute top-6.5 bg-emerald-400 shadow-2xl rounded-lg z-1000 py-5 px-6 flex flex-col items-center gap-3">
        {color ? 
          <div className="flex flex-col items-center">
              <p className="alert-text text-xl text-[#fafafa] font-bold font-(family-name:--alert-font)">
                Copied to Clipboard!
              </p>
            <p className="color-code text-lg text-[#fafafa] font-(family-name:--alert-font)">{color}</p>
          </div>
          :
          <div>
              <p className="alert-text text-xl text-[#fafafa] font-bold font-(family-name:--alert-font)">
                CSS Copied!
              </p>
          </div>
        }
    </div>
  )
}
