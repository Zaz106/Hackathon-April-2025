'use client';

import { useState } from 'react';
import { 
  ChatBubbleOvalLeftEllipsisIcon, 
  PaperAirplaneIcon, 
  XMarkIcon 
} from '@heroicons/react/24/outline';

/**
 * Renders a floating chat widget component.
 * Allows users to send messages and receive simulated responses.
 * Note: The bot responses are currently hardcoded for demonstration.
 * Actual AI interaction is handled by the backend API.
 */
export default function ChatBot() {
  // State to manage whether the chat window is open or closed
  const [isOpen, setIsOpen] = useState(false);
  // State to store the history of chat messages
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      sender: 'bot', 
      text: 'Hello! I\'m your Student Assistant. How can I help you today?' 
    }
  ]);
  // State to manage the current text in the input field
  const [inputText, setInputText] = useState('');

  /** Toggles the visibility of the chat window */
  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  /** Updates the inputText state when the user types in the input field */
  const handleInputChange = (e) => {
    setInputText(e.target.value);
  };

  /** 
   * Handles sending a message.
   * Adds the user's message to the state and simulates a bot response.
   * @param {Event} e - The form submission event.
   */
  const sendMessage = (e) => {
    e.preventDefault();
    
    if (!inputText.trim()) return;
    
    // Add user message
    const userMessage = {
      id: messages.length + 1,
      sender: 'user',
      text: inputText
    };
    
    setMessages([...messages, userMessage]);
    setInputText('');
    
    // Simulate bot response after a short delay
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        sender: 'bot',
        text: getBotResponse(inputText)
      };
      
      setMessages(prevMessages => [...prevMessages, botResponse]);
    }, 1000);
  };
  
  /**
   * Generates a simple, hardcoded bot response based on keywords in the user's message.
   * This is a placeholder and does not represent the actual AI logic.
   * @param {string} text - The user's input message.
   * @returns {string} A hardcoded bot response string.
   */
  // Simple bot response logic
  const getBotResponse = (text) => {
    const normalizedText = text.toLowerCase();
    
    if (normalizedText.includes('hello') || normalizedText.includes('hi')) {
      return 'Hello there! How can I assist you?';
    } else if (normalizedText.includes('course') || normalizedText.includes('class')) {
      return 'You can find all your course information in the Student Resources section. Need help finding something specific?';
    } else if (normalizedText.includes('assignment') || normalizedText.includes('homework')) {
      return 'All assignments can be found in the Assignments section under Student Resources. You can also check due dates on your dashboard.';
    } else if (normalizedText.includes('help')) {
      return 'I can help you find resources, explain campus services, or answer questions about your courses. What do you need assistance with?';
    } else if (normalizedText.includes('map') || normalizedText.includes('location')) {
      return 'You can access the campus map in the Map section of the sidebar. The interactive map will help you find classrooms and facilities.';
    } else {
      return 'I\'m not sure I understand that. Could you rephrase or ask about courses, assignments, campus resources, or locations?';
    }
  };

  return (
    <div className="chat-widget">
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <span>Student Assistant</span>
            <button onClick={toggleChat} className="text-white">
              <XMarkIcon width={20} height={20} />
            </button>
          </div>
          
          <div className="chat-messages">
            {messages.map((message) => (
              <div key={message.id} className={`chat-message ${message.sender}`}>
                <div className="chat-bubble">
                  {message.text}
                </div>
              </div>
            ))}
          </div>
          
          <form onSubmit={sendMessage} className="chat-input-container">
            <input
              type="text"
              className="chat-input"
              placeholder="Type your message..."
              value={inputText}
              onChange={handleInputChange}
            />
            <button type="submit" className="chat-send-btn">
              <PaperAirplaneIcon width={16} height={16} />
            </button>
          </form>
        </div>
      )}
      
      <div className="chat-button" onClick={toggleChat}>
        <ChatBubbleOvalLeftEllipsisIcon width={24} height={24} />
      </div>
    </div>
  );
} 