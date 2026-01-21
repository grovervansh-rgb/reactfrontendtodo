import React from 'react';
import TodoTable from './components/TodoTable';
import TodoModal from './components/TodoModal';
import SearchBar from './components/SearchBar';
import AddTodoModal from './components/AddTodoModal';
import { useTodos } from './hooks/useTodos';
import { useTodoContext } from './hooks/useTodoContext';

function App() {
  const {
    todos,
    isLoading,
    toggleStatus,
    addTodo,
    currentFilter,
    setFilter,
    searchQuery,
    setSearchQuery
  } = useTodos();

  const {
    selectedTodoId,
    setSelectedTodoId,
    isAddModalOpen,
    setIsAddModalOpen,
    theme,
    toggleTheme
  } = useTodoContext();

  const handleViewDetail = (id) => {
    setSelectedTodoId(id);
  };

  const handleCloseModal = () => {
    setSelectedTodoId(null);
  };

  return (
    <div className="container">
      <header style={headerStyle}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
          <button
            onClick={toggleTheme}
            className="glass"
            style={{
              padding: '0.6rem',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-main)',
              fontSize: '1.2rem',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
        <h1>Premium Todo Manager</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
          Virtualizing {todos.length} items with elegance and precision.
        </p>
      </header>

      <div style={controlsContainer}>
        <div style={filterGroup}>
          <button
            className={`btn-outline ${currentFilter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter(currentFilter === 'completed' ? 'all' : 'completed')}
          >
            Completed
          </button>
          <button
            className={`btn-outline ${currentFilter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter(currentFilter === 'pending' ? 'all' : 'pending')}
          >
            Pending
          </button>
        </div>

        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        <button
          className="btn-primary"
          style={addBtnStyle}
          onClick={() => setIsAddModalOpen(true)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add Task
        </button>
      </div>

      {isLoading ? (
        <div style={loadingState}>
          <div className="spinner"></div>
          <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Loading your dashboard...</p>
        </div>
      ) : (
        <TodoTable
          todos={todos}
          onViewDetail={handleViewDetail}
          onToggleStatus={toggleStatus}
        />
      )}

      <TodoModal
        todoId={selectedTodoId}
        onClose={handleCloseModal}
        localCompleted={todos.find(t => t.id === selectedTodoId)?.completed}
      />

      <AddTodoModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={addTodo}
      />

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

const headerStyle = {
  textAlign: 'center',
  marginTop: '2rem'
};

const controlsContainer = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-end',
  gap: '1.5rem',
  marginBottom: '2rem'
};

const filterGroup = {
  display: 'flex',
  gap: '0.8rem'
};

const addBtnStyle = {
  display: 'flex',
  alignItems: 'center',
  padding: '0.8rem 1.5rem',
  fontSize: '1rem',
  boxShadow: '0 4px 20px rgba(99, 102, 241, 0.3)'
};

const loadingState = {
  height: '400px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center'
};

export default App;
