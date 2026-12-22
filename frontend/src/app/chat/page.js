'use client';

import { useState, useRef, useEffect } from 'react';
import { 
  HomeIcon, 
  MapIcon, 
  BookOpenIcon, 
  ChatBubbleLeftRightIcon,
  MagnifyingGlassIcon,
  CalendarDaysIcon,
  Cog6ToothIcon,
  PaperAirplaneIcon,
  FaceSmileIcon,
  DocumentTextIcon,
  PhotoIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      sender: 'bot', 
      text: 'Hello! I\'m your Campus Companion for IIE MSA. How can I help you today?' 
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  
  const handleInputChange = (e) => {
    setInputText(e.target.value);
  };

  const retryLastMessage = async () => {
    const lastUserMessage = [...messages].reverse().find(msg => msg.sender === 'user');
    if (lastUserMessage) {
      // Remove the error message
      setMessages(prevMessages => prevMessages.filter(msg => msg.id !== 'error-message'));
      // Retry with the last user message
      await sendMessageToAPI(lastUserMessage.text);
    }
  };

  const sendMessageToAPI = async (messageText) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Add typing indicator
      const typingIndicator = {
        id: 'typing-indicator',
        sender: 'bot',
        isTyping: true
      };
      setMessages(prevMessages => [...prevMessages, typingIndicator]);
      
      // Make API call to backend
      const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
      const response = await fetch(`${apiBaseUrl}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: messageText })
      });
      
      // Remove typing indicator
      setMessages(prevMessages => prevMessages.filter(msg => msg.id !== 'typing-indicator'));
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to get response from chat API');
      }
      
      const data = await response.json();
      
      // Add bot response
      const botResponse = {
        id: Date.now(),
        sender: 'bot',
        text: data.response || 'Sorry, I couldn\'t process that request. Please try again.'
      };
      
      setMessages(prevMessages => [...prevMessages, botResponse]);
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Remove typing indicator
      setMessages(prevMessages => prevMessages.filter(msg => msg.id !== 'typing-indicator'));
      
      // Add error message
      const errorMessage = {
        id: 'error-message',
        sender: 'bot',
        isError: true,
        text: `Sorry, there was an error: ${error.message}. Please try again.`
      };
      
      setMessages(prevMessages => [...prevMessages, errorMessage]);
      setError(error);
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    
    if (!inputText.trim() || isLoading) return;
    
    // Add user message
    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: inputText
    };
    
    setMessages([...messages, userMessage]);
    
    const messageToSend = inputText;
    setInputText('');
    
    await sendMessageToAPI(messageToSend);
  };
  
  // Auto-scroll to the bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-text">
              <span>IIE</span>MSA
            </div>
          </div>
          <div className="mt-2">Student Hub</div>
        </div>
        
        <nav>
          <ul className="nav-list">
            <li className="nav-item">
              <Link href="/" className="flex items-center w-full">
                <HomeIcon /> Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/map" className="flex items-center w-full">
                <MapIcon /> Campus Map
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/resources" className="flex items-center w-full">
                <BookOpenIcon /> Student Resources
              </Link>
            </li>
            <li className="nav-item active">
              <Link href="/chat" className="flex items-center w-full">
                <ChatBubbleLeftRightIcon /> Chat Bot
              </Link>
            </li>
          </ul>
        </nav>
        
        <div className="user-section">
          <div className="user-avatar">A</div>
          <div className="user-info">
            <div className="user-name">Admin User</div>
            <div className="user-email">admin@iemsa.com</div>
          </div>
          <div className="user-section-right">
            <Cog6ToothIcon width={20} height={20} />
          </div>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="main-content">
        {/* Header with Search */}
        <header className="header">
          <h2>Campus Companion</h2>
          
          <div className="right-section">
            <div className="search-box">
              <MagnifyingGlassIcon className="search-icon" width={16} height={16} />
              <input type="text" placeholder="Search conversations..." />
            </div>
            <div className="date">
              <CalendarDaysIcon width={16} height={16} />
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
            </div>
          </div>
        </header>
        
        <div className="chat-page-container">
          <div className="chat-message-container">
            {messages.map((message) => (
              <div key={message.id} className={`chat-message-full ${message.sender} ${message.isError ? 'error' : ''}`}>
                <div className="chat-avatar">
                  {message.sender === 'bot' ? (
                    <div className="bot-avatar">
                      <ChatBubbleLeftRightIcon width={20} height={20} />
                    </div>
                  ) : (
                    <div className="user-avatar">A</div>
                  )}
                </div>
                <div className="chat-content">
                  <div className="chat-sender">
                    {message.sender === 'bot' ? 'Campus Companion' : 'You'}
                  </div>
                  {message.isTyping ? (
                    <div className="chat-text typing-indicator">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  ) : (
                    <div className="chat-text">
                      {message.text}
                      {message.isError && (
                        <button 
                          onClick={retryLastMessage} 
                          className="retry-button"
                          disabled={isLoading}
                        >
                          <ArrowPathIcon width={16} height={16} />
                          Retry
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          
          <div className="chat-input-area">
            <form onSubmit={sendMessage} className="chat-form">
              <div className="chat-attachment-btns">
                <button type="button" className="attachment-btn">
                  <DocumentTextIcon width={20} height={20} />
                </button>
                <button type="button" className="attachment-btn">
                  <PhotoIcon width={20} height={20} />
                </button>
              </div>
              
              <input
                type="text"
                className="chat-input-full"
                placeholder={isLoading ? "Campus Companion is typing..." : "Type a message..."}
                value={inputText}
                onChange={handleInputChange}
                disabled={isLoading}
              />
              
              <div className="chat-action-btns">
                <button type="button" className="emoji-btn">
                  <FaceSmileIcon width={20} height={20} />
                </button>
                <button type="submit" className={`send-btn ${isLoading ? 'disabled' : ''}`} disabled={isLoading}>
                  <PaperAirplaneIcon width={20} height={20} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
} 