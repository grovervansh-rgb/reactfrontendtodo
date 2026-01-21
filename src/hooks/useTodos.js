import { useTodoContext } from './useTodoContext';

export const useTodos = () => {
    const {
        filteredTodos,
        loading,
        toggleStatus,
        addTodo,
        filter,
        setFilter,
        searchQuery,
        setSearchQuery
    } = useTodoContext();

    return {
        todos: filteredTodos,
        isLoading: loading,
        toggleStatus,
        addTodo,
        currentFilter: filter,
        setFilter,
        searchQuery,
        setSearchQuery
    };
};
