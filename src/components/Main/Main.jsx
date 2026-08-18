import React, { useContext } from 'react';
import './Main.css';
import { Compass, Lightbulb, Code, Mic, Send, Image as ImageIcon, MessageSquare } from 'lucide-react';
import { Context } from '../../context/Context';

const Main = () => {
  const {
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    setInput,
    input
  } = useContext(Context);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && input) {
      onSent();
    }
  };

  return (
    <div className='main'>
      <div className="nav">
        <p>Gemini</p>
        <div className="user-icon">👤</div>
      </div>
      <div className="main-container">
        {!showResult ? (
          <>
            <div className="greet">
              <p><span>Hello, Dev.</span></p>
              <p>How can I help you today?</p>
            </div>
            <div className="cards">
              <div 
                className="card" 
                onClick={() => onSent("Suggest beautiful places to see on an upcoming road trip")}
              >
                <p>Suggest beautiful places to see on an upcoming road trip</p>
                <Compass size={24} />
              </div>
              <div 
                className="card" 
                onClick={() => onSent("Briefly summarize urban planning")}
              >
                <p>Briefly summarize urban planning</p>
                <Lightbulb size={24} />
              </div>
              <div 
                className="card" 
                onClick={() => onSent("Brainstorm team bonding activities for our work retreat")}
              >
                <p>Brainstorm team bonding activities for our work retreat</p>
                <MessageSquare size={24} />
              </div>
              <div 
                className="card" 
                onClick={() => onSent("Improve readability of the following code")}
              >
                <p>Improve readability of the following code</p>
                <Code size={24} />
              </div>
            </div>
          </>
        ) : (
          <div className='result'>
            <div className='result-title'>
              <div className='user-icon-small'>👤</div>
              <p>{recentPrompt}</p>
            </div>
            <div className='result-data'>
              <div className='gemini-icon'>✨</div>
              {loading ? (
                <div className='loader'>
                  <hr />
                  <hr />
                  <hr />
                </div>
              ) : (
                <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
              )}
            </div>
          </div>
        )}

        <div className="main-bottom">
          <div className="search-box">
            <input 
              onChange={(e) => setInput(e.target.value)} 
              value={input} 
              onKeyDown={handleKeyDown} 
              type="text" 
              placeholder='Enter a prompt here...' 
            />
            <div>
              <ImageIcon size={20} className="icon" />
              <Mic size={20} className="icon" />
              {input ? <Send onClick={() => onSent()} size={20} className="icon send-btn" /> : null}
            </div>
          </div>
          <p className="bottom-info">
            Gemini may display inaccurate info, including about people, so double-check its responses. Your privacy and Gemini Apps.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;
