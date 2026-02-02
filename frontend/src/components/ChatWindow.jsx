import React, { useState, useEffect, useRef } from 'react';
import { chatWithBot } from '../services/api';
import VoiceInput from './VoiceInput';

const ChatWindow = ({ sessionId }) => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        const fetchHistory = async () => {
            if (!sessionId) return;
            try {
                // We'll need to add a GET history endpoint, or repurpose chatWithBot if it supports history retrieval.
                // For now, let's assume we can fetch sessions.
                // Actually, let's keep it simple: initial state is empty, backend handles history on its own.
                // If we want to RESTORE history on frontend, we should fetch it.
                setMessages([]); // Reset for now on session change
            } catch (error) {
                console.error("Error restoring history:", error);
            }
        };
        fetchHistory();
    }, [sessionId]);

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading]);

    const handleSend = async (text = input) => {
        if (!text.trim()) return;

        const userMsg = { role: 'user', content: text };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const data = await chatWithBot(text, [], sessionId); // Pass sessionId
            const botMsg = { role: 'assistant', content: data.response };
            setMessages(prev => [...prev, botMsg]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'error', content: 'Connection Error: Make sure backend is running.' }]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="chat-container">
            {messages.length === 0 ? (
                <div className="welcome-hero">
                    <div className="hero-title">Academic Copilot</div>
                    <div className="suggestion-grid">
                        <div className="suggestion-card" onClick={() => handleSend("Summarize this topic")}>
                            <h3>📝 Summarize</h3>
                            <p>Create a quick summary of my notes</p>
                        </div>
                        <div className="suggestion-card" onClick={() => handleSend("Create a study schedule")}>
                            <h3>📅 Plan</h3>
                            <p>Organize my study time effectively</p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="messages-list">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`message-row ${msg.role === 'assistant' ? 'bot-row' : ''}`}>
                            <div className="message-content">
                                <div className={`avatar ${msg.role === 'assistant' ? 'bot' : 'user'}`}>
                                    {msg.role === 'assistant' ? 'AI' : 'U'}
                                </div>
                                <div className={`bubble ${msg.role === 'assistant' ? 'bot' : 'user'}`}>
                                    {msg.content}
                                </div>
                            </div>
                        </div>
                    ))}
                    {loading && (
                        <div className="message-row bot-row">
                            <div className="message-content">
                                <div className="avatar bot">AI</div>
                                <div className="bubble bot">
                                    <span className="dot-pulse">Thinking...</span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            )}

            <div className="input-area">
                <div className="input-area-inner">
                    <VoiceInput onSpeechResult={(text) => setInput(text)} />
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Send a message..."
                    />
                    <button
                        className={`send-btn ${input.trim() ? 'active' : ''}`}
                        onClick={() => handleSend()}
                    >
                        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatWindow;
