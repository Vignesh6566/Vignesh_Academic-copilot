import React, { useState, useEffect } from 'react';
import axios from 'axios';
import FileUpload from './FileUpload';

const Sidebar = ({ activeMode, onSelectMode, currentSession, onSelectSession }) => {
    const [sessions, setSessions] = useState([]);

    useEffect(() => {
        const fetchSessions = async () => {
            try {
                const response = await axios.get('http://localhost:8000/api/chat/sessions');
                setSessions(response.data);
            } catch (error) {
                console.error("Error fetching sessions:", error);
            }
        };
        fetchSessions();
    }, [activeMode]); // Refresh when switching modes

    return (
        <div className="sidebar">
            <div className="brand">
                <span>⚡</span> Academic Copilot
            </div>

            <button className="new-chat-btn" onClick={() => onSelectSession(null)}>
                <span>+</span> New Chat
            </button>

            <div className="menu-label">Recent History</div>
            <div className="sessions-list">
                {sessions.length === 0 ? (
                    <div className="nav-item empty">No history yet</div>
                ) : (
                    sessions.map(s => (
                        <div
                            key={s.id}
                            className={`nav-item ${currentSession === s.id ? 'active' : ''}`}
                            onClick={() => {
                                onSelectMode('chat');
                                onSelectSession(s.id);
                            }}
                        >
                            <span>💬</span> {s.title}
                        </div>
                    ))
                )}
            </div>

            <div className="menu-label">My Tools</div>
            <div
                className={`nav-item ${activeMode === 'chat' ? 'active' : ''}`}
                onClick={() => onSelectMode('chat')}
            >
                <span>🚀</span> General Chat
            </div>
            <div
                className={`nav-item ${activeMode === 'study' ? 'active' : ''}`}
                onClick={() => onSelectMode('study')}
            >
                <span>📅</span> Study Planner
            </div>

            <div className="menu-label">Resources</div>
            <FileUpload onUploadSuccess={(data) => console.log("Uploaded:", data)} />

            <div style={{ marginTop: 'auto', padding: '15px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Student Plan</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Free Tier</div>
            </div>
        </div>
    );
};

export default Sidebar;
