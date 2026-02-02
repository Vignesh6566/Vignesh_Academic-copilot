import React, { useState, useRef } from 'react';
import axios from 'axios';

const FileUpload = ({ onUploadSuccess }) => {
    const [dragActive, setDragActive] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [status, setStatus] = useState(null); // 'success' | 'error'
    const inputRef = useRef(null);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleFile = async (file) => {
        if (file.type !== "application/pdf") {
            setStatus('error');
            alert("Please upload a PDF file.");
            return;
        }

        setUploading(true);
        setStatus(null);

        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await axios.post('http://localhost:8000/api/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            console.log(response.data);
            setStatus('success');
            if (onUploadSuccess) onUploadSuccess(response.data);
            setTimeout(() => setStatus(null), 3000); // Reset success after 3s
        } catch (error) {
            console.error("Upload failed", error);
            setStatus('error');
        } finally {
            setUploading(false);
        }
    };

    const onButtonClick = () => {
        inputRef.current.click();
    };

    return (
        <div
            className={`glass-panel ${dragActive ? 'drag-active' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            style={{
                padding: '20px',
                textAlign: 'center',
                borderStyle: dragActive ? 'dashed' : 'solid',
                borderColor: dragActive ? 'var(--accent-color)' : 'var(--glass-border)',
                cursor: 'pointer',
                position: 'relative'
            }}
            onClick={onButtonClick}
        >
            <input
                ref={inputRef}
                type="file"
                style={{ display: 'none' }}
                accept=".pdf"
                onChange={handleChange}
            />

            {uploading ? (
                <div style={{ color: 'var(--accent-color)' }}>
                    <div className="spinner" style={{
                        width: '24px', height: '24px', border: '3px solid rgba(255,255,255,0.3)',
                        borderTopColor: 'var(--accent-color)', borderRadius: '50%',
                        animation: 'spin 1s linear infinite', margin: '0 auto 10px'
                    }}></div>
                    <p style={{ margin: 0 }}>Processing PDF...</p>
                </div>
            ) : status === 'success' ? (
                <div style={{ color: 'var(--success)' }}>
                    <span style={{ fontSize: '24px' }}>✓</span>
                    <p style={{ margin: 0 }}>Ready to Chat!</p>
                </div>
            ) : (
                <>
                    <p style={{ margin: '0 0 10px', fontSize: '1.2rem' }}>📄</p>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        Drag & Drop or <span style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>Click</span> to Upload PDF
                    </p>
                </>
            )}
        </div>
    );
};

export default FileUpload;
