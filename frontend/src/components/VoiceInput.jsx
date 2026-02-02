import React, { useState, useEffect } from 'react';

const VoiceInput = ({ onSpeechResult }) => {
    const [listening, setListening] = useState(false);
    const [supported, setSupported] = useState(true);

    useEffect(() => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            setSupported(false);
        }
    }, []);

    const toggleListen = () => {
        if (!supported) {
            alert("Browser does not support speech recognition.");
            return;
        }

        if (listening) {
            // Stop logic handled by onend
            window.recognition.stop();
        } else {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            window.recognition = new SpeechRecognition();
            window.recognition.continuous = false;
            window.recognition.interimResults = false;
            window.recognition.lang = 'en-US';

            window.recognition.onstart = () => {
                setListening(true);
            };

            window.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                onSpeechResult(transcript);
            };

            window.recognition.onend = () => {
                setListening(false);
            };

            window.recognition.start();
        }
    };

    if (!supported) return null;

    return (
        <button
            onClick={toggleListen}
            style={{
                background: listening ? 'var(--danger)' : 'rgba(56, 189, 248, 0.2)',
                border: '1px solid var(--accent-color)',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'white',
                fontSize: '1.2rem',
                transition: 'all 0.2s',
                animation: listening ? 'pulse 1.5s infinite' : 'none'
            }}
            title="Voice Input"
        >
            {listening ? '⏹' : '🎤'}
        </button>
    );
};

export default VoiceInput;
