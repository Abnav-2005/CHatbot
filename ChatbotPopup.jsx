import React, { useState } from 'react';
import Message from './Message';
import flows from '../data/botResponses';
import { getNavigation } from './NavigationService';

const ChatbotPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi! Ask me about bookings, marketplace, sign-in, feedback, or navigating Jharkhand!' }
  ]);
  const [input, setInput] = useState('');

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);

    let botReply = 'Sorry, I didn’t get that. Try: guest login, marketplace, bookings, sign-in, feedback, trending, or navigation';

    const query = input.toLowerCase();

    if (query.includes('guest')) botReply = flows.guestLogin;
    else if (query.includes('marketplace')) botReply = flows.marketplace;
    else if (query.includes('bookings')) botReply = flows.bookings;
    else if (query.includes('sign-in')) botReply = flows.signIn;
    else if (query.includes('feedback')) botReply = flows.feedback;
    else if (query.includes('trending')) botReply = flows.trending;
    else if (query.includes('navigation') || query.includes('direction') || query.includes('jharkhand')) {
      botReply = await getNavigation(input);
    }

    setMessages((prev) => [...prev, { sender: 'bot', text: botReply }]);
    setInput('');
  };

  return (
    <div>
      <div className={`chatbot-container ${isOpen ? 'open' : ''}`}>
        <div className="chat-header" onClick={toggleChat}>
          DhartiMitra
        </div>

        {isOpen && (
          <div className="chat-body">
            <div className="messages">
              {messages.map((msg, idx) => (
                <Message key={idx} sender={msg.sender} text={msg.text} />
              ))}
            </div>

            <div className="chat-input">
              <input
                type="text"
                placeholder="Type your message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <button onClick={handleSend}>Send</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatbotPopup;
