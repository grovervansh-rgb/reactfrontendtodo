import React, { useEffect, useState } from 'react';

const TodoModal = ({ todoId, onClose, localCompleted }) => {
    const [todo, setTodo] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (todoId) {
            setLoading(true);
            fetch(`https://dummyjson.com/todos/${todoId}`)
                .then(res => res.json())
                .then(data => {
                    console.log("Fetched Single Todo Detail:", data);
                    setTodo(data);
                    setLoading(false);
                });
        }
    }, [todoId]);

    if (!todoId) return null;

    // Use the localCompleted prop if available, otherwise fallback to the fetched todo status
    const isCompleted = localCompleted !== undefined ? localCompleted : todo?.completed;

    return (
        <div style={overlayStyle} onClick={onClose}>
            <div className="glass" style={modalStyle} onClick={e => e.stopPropagation()}>
                <button style={closeBtn} onClick={onClose}>&times;</button>

                {loading ? (
                    <div style={loadingContainer}>
                        <div className="spinner"></div>
                        <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Fetching details...</p>
                    </div>
                ) : (
                    <div style={{ padding: '2rem' }}>
                        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.8rem' }}>Todo Detail</h2>

                        <div style={infoGrid}>
                            <div style={infoItem}>
                                <label style={labelStyle}>Task Description</label>
                                <p style={valueStyle}>{todo.todo}</p>
                            </div>

                            <div style={{ display: 'flex', gap: '2rem' }}>
                                <div style={infoItem}>
                                    <label style={labelStyle}>Status</label>
                                    <p style={{ ...valueStyle, color: isCompleted ? 'var(--success)' : 'var(--pending)' }}>
                                        {isCompleted ? 'Completed' : 'Pending'}
                                    </p>
                                </div>

                                <div style={infoItem}>
                                    <label style={labelStyle}>User ID</label>
                                    <p style={valueStyle}>#{todo.userId}</p>
                                </div>

                                <div style={infoItem}>
                                    <label style={labelStyle}>Todo ID</label>
                                    <p style={valueStyle}>#{todo.id}</p>
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: '2.5rem', textAlign: 'right' }}>
                            <button className="btn-primary" onClick={onClose}>Close</button>
                        </div>
                    </div>
                )}
            </div>

            <style>{`
        .spinner {
          width: 40px;
          height: 40px;
          border: 3px solid rgba(255,255,255,0.1);
          border-top-color: var(--primary);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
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
    backdropFilter: 'blur(4px)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: '1rem'
};

const modalStyle = {
    width: '100%',
    maxWidth: '600px',
    borderRadius: '24px',
    position: 'relative',
    animation: 'slideUp 0.3s ease'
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

const loadingContainer = {
    height: '300px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
};

const infoGrid = {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
};

const infoItem = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
};

const labelStyle = {
    color: 'var(--text-muted)',
    fontSize: '0.85rem',
    textTransform: 'uppercase',
    letterSpacing: '1px'
};

const valueStyle = {
    fontSize: '1.1rem',
    fontWeight: '500'
};

export default TodoModal;
