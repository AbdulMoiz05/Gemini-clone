import React, { useContext, useState } from 'react';
import './Sidebar.css';
import { Menu, Plus, MessageSquare, HelpCircle, History, Settings } from 'lucide-react';
import { Context } from '../../context/Context';

const Sidebar = () => {
  const [extended, setExtended] = useState(false);
  const { onSent, prevPrompts, setRecentPrompt, newChat } = useContext(Context);

  const loadPrompt = async (prompt) => {
    setRecentPrompt(prompt);
    await onSent(prompt);
  };

  return (
    <div className='sidebar'>
      <div className="top">
        <Menu 
          onClick={() => setExtended(prev => !prev)} 
          className="menu" 
          size={20} 
        />
        <div onClick={() => newChat()} className="new-chat">
          <Plus size={20} />
          {extended ? <p>New Chat</p> : null}
        </div>
        {extended && (
          <div className="recent">
            <p className="recent-title">Recent</p>
            {prevPrompts.map((item, index) => (
              <div 
                key={index} 
                onClick={() => loadPrompt(item)} 
                className="recent-entry"
              >
                <MessageSquare size={18} />
                <p>{item.slice(0, 18)}...</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="bottom">
        <div className="bottom-item recent-entry">
          <HelpCircle size={20} />
          {extended ? <p>Help</p> : null}
        </div>
        <div className="bottom-item recent-entry">
          <History size={20} />
          {extended ? <p>Activity</p> : null}
        </div>
        <div className="bottom-item recent-entry">
          <Settings size={20} />
          {extended ? <p>Settings</p> : null}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
