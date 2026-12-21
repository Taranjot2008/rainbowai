import React from 'react'
import Navbar from '../components/navbar'
import { uniqueUsernameGenerator, adjectives, nouns } from "unique-username-generator"
import UserAvatar from '../components/userAvatar'

export default function Userpage(){

  // Configurations to Generate Unique username for every user
  const config = {
    dictionaries: [adjectives, nouns],
    style: 'titleCase'
  }

  // generating unique username
  const [username] = React.useState(() => {

    const savedUsername = sessionStorage.getItem("username")

    if (savedUsername) {
      return savedUsername
    }

    const newUsername = uniqueUsernameGenerator(config)

    sessionStorage.setItem("username", newUsername)

    return newUsername
  })

  const [savedPalettes, setSavedPalettes] = React.useState(
    () => JSON.parse(sessionStorage.getItem("savedPalettes") || "[]")
  )

  const deletePalette = (index) => {
    const updatedPalettes = savedPalettes.filter(
      (_, i) => i !== index
    )

    setSavedPalettes(updatedPalettes)

    sessionStorage.setItem("savedPalettes", JSON.stringify(updatedPalettes))
  }

  return (

    <main className="userpage w-full h-screen flex flex-col justify-between items-center mb-20">

    <Navbar />

    
    <section className="user-section w-full h-full flex flex-col items-center pt-32">

      <section className="name-avatar w-full p-8 flex justify-start items-center gap-12 px-40">

        <UserAvatar username = {username} />
        
        <p className="username font-(family-name:--alert-font) font-bold text-emerald-400 text-6xl">{username}</p>
      </section>

      <hr className="divider-1 py-4 text-gray-200 w-[60%]" />

      <section className="saved-palettes w-[60%]">
        <h3 className="heading-1 text-emerald-400 font-(family-name:--alert-font) font-bold text-2xl mb-8">Saved Palettes</h3>

        {savedPalettes.map((palette, index) => (
          <div key={index}>
            <h3 className="palette-number mb-2 mt-4">
              <i onClick={() => deletePalette(index)} className='fa-solid fa-trash text-sm text-black transition ease-in-out duration-200 hover:text-red-400 hover:cursor-pointer mr-2'></i>
              <span className='text-black text-lg font-semibold'>Palette {index + 1}</span>
            </h3>

            {savedPalettes.length > 0 ? 
              <div className="palette-container w-full h-50 flex gap-2">
              {palette.map((hex, i) => (
                <div className="color-container w-full h-full flex flex-col items-center gap-2">
                  <div
                    key = {i}
                    style={{ backgroundColor : hex}}
                    className='w-full h-full rounded-2xl'
                  ></div>
                    <p className="color-hex text-lg font-(family-name:--alert-font) font-bold text-black">{hex}</p>
                  </div>

                  ))}
                </div>  

            :
            
            <h3 className="palette-number mb-2 mt-4">
              <span className='text-black text-xl font-semibold'>No Palettes Saved! 😊</span>
            </h3>

            }
            

          </div>
        ))}
      </section>

    </section>

    </main>
    
  )
}
