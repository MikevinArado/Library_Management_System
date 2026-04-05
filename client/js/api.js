const API_BASE_URL = 'http://localhost:5000/api';

async function request(url, options = {}) {
    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            const errorData = await response.json();
            return { error: errorData.error || 'Server Error' };
        }
        return await response.json();
    } catch (error) {
        console.error('Fetch error:', error);
        return { error: 'Cannot connect to the server. Is the backend running on port 5000?' };
    }
}

export const api = {
    // Books
    getBooks: () => request(`${API_BASE_URL}/books`),
    addBook: (data) => request(`${API_BASE_URL}/books`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }),
    updateBook: (id, data) => request(`${API_BASE_URL}/books/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }),
    deleteBook: (id) => request(`${API_BASE_URL}/books/${id}`, { method: 'DELETE' }),

    // Authors
    getAuthors: () => request(`${API_BASE_URL}/authors`),
    addAuthor: (data) => request(`${API_BASE_URL}/authors`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }),
    updateAuthor: (id, data) => request(`${API_BASE_URL}/authors/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }),
    deleteAuthor: (id) => request(`${API_BASE_URL}/authors/${id}`, { method: 'DELETE' }),

    // Members
    getMembers: () => request(`${API_BASE_URL}/members`),
    addMember: (data) => request(`${API_BASE_URL}/members`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }),
    updateMember: (id, data) => request(`${API_BASE_URL}/members/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }),
    deleteMember: (id) => request(`${API_BASE_URL}/members/${id}`, { method: 'DELETE' }),

    // Borrows
    getLoans: () => request(`${API_BASE_URL}/borrows`),
    borrowBook: (data) => request(`${API_BASE_URL}/borrows/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }),
    returnBook: (id) => request(`${API_BASE_URL}/borrows/return/${id}`, { method: 'PUT' })
};
