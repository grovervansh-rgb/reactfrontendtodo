import React from 'react';

const SearchBar = ({ value, onChange }) => {
    return (
        <div style={containerStyle}>
            <div style={inputWrapper} className="glass">
                <svg
                    style={iconStyle}
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input
                    type="text"
                    placeholder="Search tasks by title..."
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    style={inputStyle}
                />
            </div>
        </div>
    );
};

const containerStyle = {
    width: '100%',
    maxWidth: '400px',
    margin: '0 auto 2rem'
};

const inputWrapper = {
    display: 'flex',
    alignItems: 'center',
    padding: '0.2rem 1rem',
    borderRadius: '12px',
    transition: 'box-shadow 0.3s ease',
    border: '1px solid var(--border)'
};

const iconStyle = {
    color: 'var(--text-muted)',
    marginRight: '0.8rem'
};

const inputStyle = {
    flex: 1,
    padding: '0.8rem 0',
    background: 'transparent',
    border: 'none',
    outline: 'none',
    color: 'var(--text-main)',
    fontSize: '1rem',
    fontFamily: 'inherit'
};

export default SearchBar;
