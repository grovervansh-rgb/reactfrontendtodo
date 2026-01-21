import React, { useMemo } from 'react';

const statusBadge = (completed) => ({
    padding: '0.3rem 0.8rem',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: '600',
    background: completed ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)',
    color: completed ? '#10b981' : '#f59e0b',
    border: `1px solid ${completed ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)'}`
});

const Row = ({ todo, onToggleStatus, onViewDetail }) => {
    if (!todo) return null;

    return (
        <div style={{ borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', padding: '1rem 1.5rem', height: '70px' }}>
            <div style={{ width: '10%', fontSize: '0.9rem' }}>{todo.id}</div>
            <div style={{ width: '45%', fontSize: '0.95rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', paddingRight: '1rem' }}>
                {todo.todo}
            </div>
            <div style={{ width: '20%' }}>
                <button
                    onClick={() => onToggleStatus(todo.id)}
                    style={{ ...statusBadge(todo.completed), cursor: 'pointer', border: 'none', background: statusBadge(todo.completed).background, outline: 'none' }}
                >
                    {todo.completed ? 'Completed' : 'Pending'}
                </button>
            </div>
            <div style={{ width: '10%', fontSize: '0.9rem' }}>#{todo.userId}</div>
            <div style={{ width: '15%', textAlign: 'right' }}>
                <button
                    className="btn-primary"
                    style={{ fontSize: '0.75rem', padding: '0.4rem 0.8rem' }}
                    onClick={() => onViewDetail(todo.id)}
                >
                    Detail
                </button>
            </div>
        </div>
    );
};

const TodoTable = ({ todos, onViewDetail, onToggleStatus }) => {
    return (
        <div className="glass" style={{ borderRadius: '16px', overflow: 'hidden', marginTop: '1.5rem' }}>
            {/* Header */}
            <div style={{ display: 'flex', padding: '1.2rem 1.5rem', background: 'rgba(255, 255, 255, 0.03)', borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', fontWeight: '600', fontSize: '0.9rem' }}>
                <div style={{ width: '10%' }}>ID</div>
                <div style={{ width: '45%' }}>Todo</div>
                <div style={{ width: '20%' }}>Status</div>
                <div style={{ width: '10%' }}>User</div>
                <div style={{ width: '15%', textAlign: 'right' }}>Action</div>
            </div>

            {/* Standard List Body (Temporary Replacement for Virtualization) */}
            <div style={{ height: '500px', overflowY: 'auto' }}>
                {todos.length > 0 ? (
                    todos.map(todo => (
                        <Row
                            key={todo.id}
                            todo={todo}
                            onViewDetail={onViewDetail}
                            onToggleStatus={onToggleStatus}
                        />
                    ))
                ) : (
                    <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                        No tasks found matching your criteria.
                    </div>
                )}
            </div>
        </div>
    );
};

export default TodoTable;
