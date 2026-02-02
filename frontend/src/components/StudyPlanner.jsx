import React, { useState } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';

const StudyPlanner = () => {
    const [formData, setFormData] = useState({
        subject: '',
        exam_date: '',
        topics: ''
    });
    const [plan, setPlan] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:8000/api/study/plan', formData);
            setPlan(response.data.schedule);
        } catch (error) {
            console.error("Error generating plan:", error);
            setPlan("Failed to generate plan. Please check your connection.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="study-planner-container animate-fade-in">
            <header className="page-header">
                <h1>📅 AI Study Planner</h1>
                <p>Generate a customized study schedule for your upcoming exams.</p>
            </header>

            {!plan ? (
                <div className="planner-form-card animate-fade-in">
                    <form onSubmit={handleSubmit} className="planner-form">
                        <div className="form-group">
                            <label>Subject Name</label>
                            <input
                                type="text"
                                placeholder="e.g., Quantum Physics"
                                value={formData.subject}
                                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Exam Date</label>
                            <input
                                type="date"
                                value={formData.exam_date}
                                onChange={(e) => setFormData({ ...formData, exam_date: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Topics to Cover</label>
                            <textarea
                                placeholder="List the main chapters or topics..."
                                value={formData.topics}
                                onChange={(e) => setFormData({ ...formData, topics: e.target.value })}
                                rows="4"
                                required
                            />
                        </div>
                        <button type="submit" className="primary-btn" disabled={loading}>
                            {loading ? 'Creating your roadmap...' : 'Generate Study Plan'}
                        </button>
                    </form>
                </div>
            ) : (
                <div className="plan-result animate-fade-in">
                    <div className="plan-content">
                        <ReactMarkdown>{plan}</ReactMarkdown>
                    </div>
                    <button className="secondary-btn" onClick={() => setPlan('')}>
                        Create New Plan
                    </button>
                </div>
            )}
        </div>
    );
};

export default StudyPlanner;
