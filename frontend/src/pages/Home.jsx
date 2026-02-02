import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import ChatWindow from '../components/ChatWindow';
import StudyPlanner from '../components/StudyPlanner';

const Home = () => {
    const [mode, setMode] = useState('chat'); // 'chat' | 'study'
    const [sessionId, setSessionId] = useState('default');

    const handleNewSession = (id = null) => {
        if (!id) {
            setSessionId('session_' + Date.now());
            setMode('chat');
        } else {
            setSessionId(id);
        }
    };

    return (
        <div className="home-layout">
            <Sidebar
                activeMode={mode}
                onSelectMode={setMode}
                currentSession={sessionId}
                onSelectSession={handleNewSession}
            />

            <main className="content-area">
                {mode === 'chat' && <ChatWindow sessionId={sessionId} />}
                {mode === 'study' && <StudyPlanner />}
            </main>
        </div>
    );
};

export default Home;
