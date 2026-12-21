import React from "react";
import ReactMarkdown from "react-markdown"
import { converter } from "culori"

import Navbar from "../components/navbar";
import CopiedAlert from "../components/copiedAlert";
import SaveAlert from "../components/saveAlert";
import Rainbowlogo from "../assets/logo.png"

import { sendQueryToGemini } from "../gemini";
import Sidebar from "../components/sidebar";


export default function Home() {

  //constants for response, input, and state changes
  const [responseArray, setResponseArray] = React.useState([]);
  const [formInput, setFormInput] = React.useState("")
  const [isThinking, setIsThinking] = React.useState(false);
  const [showTitle, setShowTitle] = React.useState(true);
  const [copiedColor, setCopiedColor] = React.useState(false)
  const [color, setColor] = React.useState(null)
  const [showSidebar, setShowSidebar] = React.useState(false)
  const [isRecording, setIsRecording] = React.useState(false)
  const [cssCopyColor, setCssCopyColor] = React.useState(false)
  const [paletteSaved, setPaletteSaved] = React.useState(false)


  //random thinking texts
  const thinkingTexts = [
    "Watch the colors swirl themselves into being....",
    "Let the hues melt together into something new....",
    "See the palette breathe, shift, and take shape....",
    "Let the pigments collide and find their harmony....",
    "Watch the gradient bloom into its final form....",
    "Let the canvas mix, morph, and reveal its secret...."
  ]

  const [randomIndexThinking] = React.useState(() => Math.floor(Math.random() * thinkingTexts.length))

  //random placeholder texts
  const placeholderTexts = [
    "A pastel five‑color palette sound right for this?",
    "A soft blend of gentle hues fit the mood?",
    "A light, airy palette feel like the direction?",
    "A muted set of calm tones work for the idea?",
    "A bright, playful mix suit what you're aiming for?",
    "A subtle gradient of soft colors match the vibe?"
  ]

  const [randomIndexPlaceholder] = React.useState(() => Math.floor(Math.random() * placeholderTexts.length))

  //color converters
  const toRgb = converter("rgb")
  const toHsl = converter("hsl")
  const toOklch = converter("oklch")

  //refs
  const messageEndRef = React.useRef(null)
  const recognitionRef = React.useRef(null)

  //constant for having the username
  const [username, setUsername] = React.useState(() => sessionStorage.getItem("username"))

  const setInputChange = (event) => {
    setFormInput(event.target.value)
  }

  const handleSubmit = async () => {

    if (!formInput.trim()) {
      return; //nothing happens if the userInput is empty
    }

    setShowTitle(false)

    const usermessage = formInput

    //show the user message immediately
    setResponseArray(prev => [...prev, 
      {role: "user", response: usermessage}
    ])
  
    setFormInput("")
    setIsThinking(true)

    //messages history for the gemini model
    const requestForGemini = [
      ...responseArray,
      {role: "user", response: usermessage}
    ]
    //processes the thinking by the model and response changed
    const { hexCodes, text } = await sendQueryToGemini(requestForGemini)

    //set the model response in the responseArray
    setResponseArray(prev => [...prev,
      {role: "model",response: text, hexCodes}]
    )

    //set the thinking state back to false
    setIsThinking(false)
    console.log(responseArray)

  }

  const scrolltoBottom = () => {
    messageEndRef.current?.scrollIntoView({ bBehavior: "smooth" })
  }  

  const colorCopy = (color) => {
    navigator.clipboard.writeText(color)
      .then(() => {
        setCopiedColor(true);
        setColor(color)

        // turn it back off after 1.5 seconds
        setTimeout(() => {
          setCopiedColor(false);
          setColor(null)
        }, 2700);
      })
      .catch((err) => alert(err));

  }

  const safe = (value, digits = 2) => {
    const num = Number(value);
    return Number.isFinite(num) ? num.toFixed(digits) : "0".padEnd(digits + 2, "0");
  };

  const generateCSS = (hexCodes) => {
    return `:root {
    
    ${hexCodes.map((hex, index) => ` --color-${index + 1} : ${hex};`)
  .join("\n")}
    }`
  }

  const cssCopy = (hexCodes) => {

    navigator.clipboard.writeText(
      generateCSS(hexCodes)
    )
    .then(() => {
        setCssCopyColor(true);

        // turn it back off after 1.5 seconds
        setTimeout(() => {
          setCssCopyColor(false);
        }, 2700);
      })
      .catch((err) => alert(err));

  }

  const activateSidebar = () => {
    setShowSidebar(prev => !prev)
  }

  const initRecognition = () => {

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      alert("Speech Recognition API is not supported in this browser.")
      return null;
    }

    const recognition = new SpeechRecognition()
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US'

    recognition.onresult = (event) => {
      let transcript = ""
      for (let i = 0; i < event.results.length; i++) {
        transcript +=event.results[i][0].transcript
      }
      setFormInput(transcript)
    }

    recognition.onerror = (e) => {
      alert("Error orccurred in speech recognition: " + e.error)
    }

    return recognition;
  }

  const handleRecord = () => {
    if (!isRecording) {
      if (!recognitionRef.current){
        recognitionRef.current = initRecognition()
      }
      recognitionRef.current.start()
      setIsRecording(true)
    } else {
      recognitionRef.current.stop()
      setIsRecording(false)
    }
  }

  const handlePaletteSave = (hexCodes) => {

    // Create a new empty array if savedPalettes doesn't exist
    const savedPalettes = JSON.parse(
      sessionStorage.getItem("savedPalettes") || "[]"
    );

    // Add the new palette
    savedPalettes.push(hexCodes);

    // Create/update the savedPalettes key
    sessionStorage.setItem(
      "savedPalettes",
      JSON.stringify(savedPalettes)
    );

    setPaletteSaved(true);

    setTimeout(() => {
      setPaletteSaved(false);
    }, 2700);
  }

  
  React.useEffect(() => {
    scrolltoBottom()

    setUsername(sessionStorage.getItem("username"))
  }, [responseArray, username])

  return (
    <main className="homepage w-full h-screen flex flex-col items-center relative">
      <Navbar 
      activateSidebar={activateSidebar} 
      showSidebar={showSidebar}
       />
      <Sidebar 
      showSidebar={showSidebar}
      activateSidebar={activateSidebar}/>
      {(copiedColor || cssCopyColor) && <CopiedAlert color={ color } />}
      {paletteSaved && <SaveAlert />}
      <section className={`chat-area w-3/5 h-full flex flex-col gap-4 py-10 ${showTitle && 'justify-center'} flex-1 overflow-y-auto p-4 no-scrollbar mobile-chat tablet-chat`}>
        {showTitle && (
          <div className="animated-title flex flex-col items-center justify-center relative">
            <div className="animated-title flex items-center justify-center">
              <dotlottie-wc
                src="https://lottie.host/4890f8b3-9078-45e9-97ed-9fb5714ec00f/njU8fYblvz.lottie"
                style={{ width: "200px", height: "200px" }}
                className = "mobile-lottie-title"
                autoplay
                loop
              ></dotlottie-wc>
              <p className="title-anim text-5xl text-[#8a8a8a] font-extrabold max-[430px]:text-3xl">
                RAINBOW
              </p>
            </div>
            <p className="subtitle-anim text-lg text-[#8a8a8a] font-light z-10 absolute bottom-6">Your AI color palette generator✨</p>
          </div>
        )}


        {responseArray.map((res, index) => {
          return (
            <div className={`response-container bg-gray-100 rounded-xl flex flex-col justify-center text-lg
            gap-2 px-6 py-5 mt-5 min-w-2xs ${res.role === "user" ? "self-end" : "self-start"} font-(family-name:--response-font)`}
            key={index}>
              {res.role === "model" ? 
              <div className="model-response flex items-center gap-1">
                <img src={Rainbowlogo} alt="rainbow_logo" className="w-12 aspect-auto" />
                <p className="text-xl text-blue-500 font-bold">Rainbow</p>
              </div>

               :

               username ? 
                <p className="text-xl text-blue-500 font-bold text-right">
                  <i className="fa-solid fa-user text-lg mr-3 max-sm:text-lg"></i>
                  {username}
                </p> 
                :
                <p className="text-xl text-blue-500 font-bold text-right">
                  <i className="fa-solid fa-user text-lg mr-3 max-sm:text-lg"></i>
                  User
                </p>
                
              
              }
              <div className="response-txt text-[#2a2a2a] first-letter:capitalize max-sm:text-sm flex flex-col gap-3">
                <ReactMarkdown>
                  {res.response}
                </ReactMarkdown>
              </div>

              {res.hexCodes?.length > 0 && (
                <div className="color-swatch-container flex justify-center items-center mt-2 w-full h-60 gap-2 max-sm:flex-col max-sm:items-center">
                  {res.hexCodes.map((hex, i) => {

                    const rgb = toRgb(hex)
                    const hsl = toHsl(hex)
                    const oklch = toOklch(hex)
                    

                    const rgbString = `rgb(${Math.round(rgb.r * 255)}, ${Math.round(rgb.g * 255)}, ${Math.round(rgb.b * 255)})`
                    const hslString = `hsl(${safe(hsl.h, 1)}, ${safe(hsl.s * 100, 1)}%, ${safe(hsl.l * 100, 1)}%)`;
                    const oklchString = `oklch(${safe(oklch.l, 3)} ${safe(oklch.c, 3)} ${safe(oklch.h, 3)})`;

                    return (
                      <div key={i} className="swatch-div flex w-38 h-full max-sm:w-4/5 max-sm:h-32 max-sm:focus:py-2">
                        <div
                          className={`color-swatch h-full w-full flex flex-col justify-center items-center rounded-lg gap-3 transition duration-200 max-sm:gap-1.5`}
                          style={{ backgroundColor: hex }}
                        >
                          <span className="color-codes"
                          onClick={() => colorCopy(hex)}
                          >HEX</span>
                          <span className="color-codes"
                          onClick={() => colorCopy(oklchString)}
                          >OKLCH</span>
                          <span className="color-codes"
                          onClick={() => colorCopy(rgbString)}
                          >RGB</span>
                          <span className="color-codes"
                          onClick={() => colorCopy(hslString)}
                          >HSL</span>
                        </div>
                      </div>
                    )
                  })}

                 
                </div>
              )}

              {res.role == "model" &&
                <div className="export-container flex justify-end align-center gap-4 mx-4 my-4">
                  <i onClick={() => cssCopy(res.hexCodes)} title="Export to CSS" className="fa-brands fa-css text-gray-300 hover:text-gray-400 transition-all ease-in-out duration-200 hover:cursor-pointer"></i>
                  <i onClick={() => handlePaletteSave(res.hexCodes)} className="fa-solid fa-bookmark text-gray-300 hover:text-gray-400 transition-all ease-in-out duration-200 hover:cursor-pointer"></i>
                </div>
              }
              
            </div>    
          )
        })}

        {isThinking && <h2 className="text-slate-800 font-(family-name:--thinking-font) font-light text-[16px] italic">{
          thinkingTexts[randomIndexThinking]
        }</h2>}

        <div ref={messageEndRef}></div>
      </section>

      <section className="message-section bg-white relative w-full flex justify-center items-center gap-3 py-4 shadow-[0_-8px_20px_#ffffff]">
        <div className="input-container w-1/2 flex justify-around items-center rounded-xl 
        shadow-[0_0_8px_#0000002a] py-3 px-2 max-sm:w-3/4">
          <input
              type="text"
              name="input"
              placeholder={placeholderTexts[randomIndexPlaceholder]}
              value={formInput}
              onChange={setInputChange}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              className="w-[85%] text-lg text-slate-500 focus:outline-none overflow-x-scroll max-sm:text-sm"
            />
          <button className="mic-button" onClick={handleRecord}>
            {isRecording ? <i className="fa-solid fa-circle-stop text-xl text-slate-400 hover:cursor-pointer max-sm:text-lg"></i> : 
                          <i className="fa-solid fa-microphone text-xl text-slate-400 hover:cursor-pointer max-sm:text-lg"></i> }
          </button>
        </div>
          <button
            onClick={handleSubmit}
            className="send-button text-lg bg-emerald-400 text-white rounded-lg aspect-square w-12 font-medium
            hover:cursor-pointer hover:bg-emerald-500 max-sm:w-10"
          >
            <i className="fa-solid fa-arrow-up font-extrabold text-white text-2xl transition-transform 
            duration-400 hover:rotate-90 max-sm:text-lg"></i>
          </button>
      </section>
    </main>
  );
}