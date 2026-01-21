import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
export const TodoContext = createContext();
export const TodoProvider = ({ children }) => {
    const [todos, setTodos] = useState([]);
    const [filter, setFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTodoId, setSelectedTodoId] = useState(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://dummyjson.com/todos?limit=250')
            .then(res => res.json())
            .then(data => {
                console.log("Fetched 250 Todos (Context API):", data);
                // Safety check: ensure todos is an array
                if (data && Array.isArray(data.todos)) {
                    setTodos(data.todos);
                } else if (Array.isArray(data)) {
                    // In case the API changes structure
                    setTodos(data);
                } else {
                    console.error("Unexpected API response structure:", data);
                    setTodos([]);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch todos:", err);
                setTodos([]); // Fallback to empty array
                setLoading(false);
            });
    }, []);

    const filteredTodos = useMemo(() => {
        return todos.filter(todo => {
            const matchesSearch = todo.todo.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesFilter =
                filter === 'all' ? true :
                    filter === 'completed' ? todo.completed :
                        !todo.completed;
            return matchesSearch && matchesFilter;
        });
    }, [todos, filter, searchQuery]);

    const toggleStatus = (id) => {
        setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const addTodo = (text) => {
        const newTodo = {
            id: Math.max(0, ...todos.map(t => t.id)) + 1,
            todo: text,
            completed: false,
            userId: 1
        };
        setTodos([newTodo, ...todos]);
    };

    const [theme, setTheme] = useState('dark');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    const value = {
        todos,
        filteredTodos,
        filter,
        setFilter,
        searchQuery,
        setSearchQuery,
        selectedTodoId,
        setSelectedTodoId,
        isAddModalOpen,
        setIsAddModalOpen,
        loading,
        toggleStatus,
        addTodo,
        theme,
        toggleTheme
    };

    return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};
