import React, { useContext, useState } from 'react'
import './Main.css'

import { assets } from '../../assets/assets'
import { Context } from '../../context/Context'


const Main = () => {

    const { onSent, recentPrompt, showResult, loading, resultData, setInput, input } = useContext(Context)
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const userName = "Your Name";

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    }

    const handleLogout = () => {
        console.log("User logged out");
        setIsDropdownOpen(false);
    }

    return (
        <div className="main">
            <div className="nav" onClick={toggleDropdown}>
                <p className='chatbot'>AI-ChatBot</p>
                <img src={assets.user_icon} alt="User Profile" />
                
            </div>
            <div className="main-container">

                {!showResult
                    ? <>
                        <div className="greet">
                            <p><span>Hello, Abhi.</span></p>
                            <p><span>How can I help you today?</span></p>
                        </div>
                        {/* <div className="cards">
                            <div className="card">
                                <p>Suggest beautiful places to see on an upcoming road trip</p>
                                <img src={assets.compass_icon} alt="" />
                            </div>
                            <div className="card">
                                <p>Briefly summarize this concept: urban planning</p>
                                <img src={assets.bulb_icon} alt="" />
                            </div>
                            <div className="card">
                                <p>Brainstorm team bonding activities for our work retreat</p>
                                <img src={assets.message_icon} alt="" />
                            </div>
                            <div className="card">
                                <p>Improve the readability of the following code</p>
                                <img src={assets.code_icon} alt="" />
                            </div>
                        </div> */}

                        <div className="cards">
                            {[
                                "Suggest beautiful places to see on an upcoming road trip",
                                "Briefly summarize this concept: urban planning",
                                "Brainstorm team bonding activities for our work retreat",
                                "Improve the readability of the following code"
                            ].map((text, index) => (
                                <div
                                    className="card"
                                    key={index}
                                    onClick={() => {
                                        setInput(text);  // Set the input field
                                        onSent();        // Trigger the action
                                    }}
                                >
                                    <p>{text}</p>
                                    <img
                                        src={
                                            index === 0 ? assets.compass_icon :
                                                index === 1 ? assets.bulb_icon :
                                                    index === 2 ? assets.message_icon :
                                                        assets.code_icon
                                        }
                                        alt=""
                                    />
                                </div>
                            ))}
                        </div>

                    </>
                    : <div className='result'>
                        <div className="result-title">
                            <img src={assets.user_icon} alt="" />
                            <p>{recentPrompt}</p>
                        </div>
                        <div className="result-data">
                            <img src={assets.gemini_icon} alt="" />
                            {loading
                                ? <div className='loader'>
                                    <hr />
                                    <hr />
                                    <hr />
                                </div>
                                :
                                <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
                            }
                        </div>
                    </div>
                }


                <div className="main-bottom">
                    <div className="search-box">
                        <input
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            type="text"
                            placeholder="Enter a prompt here"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    onSent();
                                }
                            }}
                        />

                        <div>
                            <img src={assets.gallery_icon} alt="" />
                            <img src={assets.mic_icon} alt="" />
                            {input ? <img onClick={() => onSent()} src={assets.send_icon} alt="" /> : null}
                        </div>



                    </div>
                    <p className="bottom-info">
                        Gemini can make mistakes, so double-check it
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Main
