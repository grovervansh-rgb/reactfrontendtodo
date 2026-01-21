import React, { useState } from 'react';

const AddTodoModal = ({ isOpen, onClose, onAdd }) => {
    const [text, setText] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            onAdd(text.trim());
            setText('');
            onClose();
        }
    };

    return (
        <div style={overlayStyle} onClick={onClose}>
            <div className="glass" style={modalStyle} onClick={e => e.stopPropagation()}>
                <button style={closeBtn} onClick={onClose}>&times;</button>
                <div style={{ padding: '2rem' }}>
                    <h2 style={{ marginBottom: '1.5rem', fontSize: '1.8rem' }}>Create New Task</h2>
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={labelStyle}>Task Description</label>
                            <textarea
                                autoFocus
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                placeholder="What needs to be done?"
                                style={textareaStyle}
                            />
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <button type="button" className="btn-outline" onClick={onClose}>Cancel</button>
                            <button type="submit" className="btn-primary" disabled={!text.trim()}>
                                Create Task
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.7)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1100,
    padding: '1rem'
};

const modalStyle = {
    width: '100%',
    maxWidth: '500px',
    borderRadius: '24px',
    position: 'relative',
    animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
};

const closeBtn = {
    position: 'absolute',
    top: '1rem',
    right: '1.5rem',
    background: 'transparent',
    fontSize: '2rem',
    color: 'var(--text-muted)',
    padding: '0.5rem'
};

const labelStyle = {
    display: 'block',
    color: 'var(--text-muted)',
    fontSize: '0.85rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginBottom: '0.5rem'
};

const textareaStyle = {
    width: '100%',
    minHeight: '120px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    padding: '1rem',
    color: 'var(--text-main)',
    fontSize: '1rem',
    fontFamily: 'inherit',
    resize: 'none',
    outline: 'none',
    transition: 'border-color 0.2s ease',
    '&:focus': {
        borderColor: 'var(--primary)'
    }
};

export default AddTodoModal;
