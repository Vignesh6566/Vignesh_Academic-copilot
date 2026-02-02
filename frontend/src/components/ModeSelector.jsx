import React from 'react';

const ModeSelector = ({ activeMode, onSelectMode }) => {
    const modes = [
        { id: 'chat', label: 'Chat Integration', icon: '💬', desc: 'Ask questions about your documents' },
        { id: 'study', label: 'Study Planner', icon: '📚', desc: 'Generate optimized study schedules' },
        { id: 'quiz', label: 'Quiz Generator', icon: '📝', desc: 'Test your knowledge with AI quizzes' },
    ];

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            {modes.map((mode) => (
                <div
                    key={mode.id}
                    className="glass-panel"
                    onClick={() => onSelectMode(mode.id)}
                    style={{
                        padding: '20px',
                        cursor: 'pointer',
                        border: activeMode === mode.id ? '1px solid var(--accent-color)' : '1px solid var(--glass-border)',
                        background: activeMode === mode.id ? 'var(--glass-bg-hover)' : 'var(--glass-bg)',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                >
                    <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{mode.icon}</div>
                    <h3 style={{ margin: '0 0 5px', fontSize: '1.1rem' }}>{mode.label}</h3>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{mode.desc}</p>

                    {activeMode === mode.id && (
                        <div style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            width: '100%',
                            height: '3px',
                            background: 'var(--accent-color)',
                            boxShadow: '0 0 10px var(--accent-color)'
                        }} />
                    )}
                </div>
            ))}
        </div>
    );
};

export default ModeSelector;
