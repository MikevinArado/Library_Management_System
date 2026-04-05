import { api } from './api.js';

// Global variables to store data
let authors = [];
let books = [];
let members = [];
let loans = [];

// DOM Elements
const booksTableBody = document.getElementById('books-table-body');
const authorsTableBody = document.getElementById('authors-table-body');
const membersTableBody = document.getElementById('members-table-body');
const loansTableBody = document.getElementById('loans-table-body');

// Section Switching
window.showSection = (sectionName) => {
    document.querySelectorAll('.content-section').forEach(section => {
        section.style.display = 'none';
    });
    document.getElementById(`${sectionName}-section`).style.display = 'block';
    loadData(sectionName);
};

// Modal Management
window.openModal = (modalId) => {
    document.getElementById(modalId).style.display = 'block';
    
    // Reset titles and IDs if it's an "Add" operation (not triggered by edit button)
    if (modalId === 'bookModal') {
        populateAuthorSelect();
        if (!document.getElementById('book-id').value) {
             document.getElementById('bookForm').reset();
        }
    }
    if (modalId === 'authorModal') {
        if (!document.getElementById('author-id').value) {
            document.getElementById('author-modal-title').innerText = 'Add Author';
            document.getElementById('authorForm').reset();
        }
    }
    if (modalId === 'memberModal') {
        if (!document.getElementById('member-id').value) {
            document.getElementById('member-modal-title').innerText = 'Add Member';
            document.getElementById('memberForm').reset();
        }
    }
    if (modalId === 'loanModal') populateLoanSelects();
};

window.closeModal = (modalId) => {
    document.getElementById(modalId).style.display = 'none';
    // Clear hidden IDs when closing
    if (modalId === 'bookModal') document.getElementById('book-id').value = '';
    if (modalId === 'authorModal') document.getElementById('author-id').value = '';
    if (modalId === 'memberModal') document.getElementById('member-id').value = '';
};

// Data Loading
async function loadData(section) {
    try {
        let res;
        switch (section) {
            case 'books':
                res = await api.getBooks();
                if (res.error) alert(res.error);
                else {
                    books = res;
                    renderBooks(books);
                }
                break;
            case 'authors':
                res = await api.getAuthors();
                if (res.error) alert(res.error);
                else {
                    authors = res;
                    renderAuthors(authors);
                }
                break;
            case 'members':
                res = await api.getMembers();
                if (res.error) alert(res.error);
                else {
                    members = res;
                    renderMembers(members);
                }
                break;
            case 'loans':
                res = await api.getLoans();
                if (res.error) alert(res.error);
                else {
                    loans = res;
                    renderLoans(loans);
                }
                break;
        }
    } catch (error) {
        console.error('Error loading data:', error);
    }
}

// Rendering Functions
function renderBooks(booksList) {
    booksTableBody.innerHTML = booksList.map(book => `
        <tr>
            <td>${book.title}</td>
            <td>${book.author_name || 'N/A'}</td>
            <td>${book.published_year}</td>
            <td>${book.available_copies}/${book.total_copies}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editBook(${book.book_id})"><i class="fas fa-edit"></i></button>
                <button class="btn btn-danger btn-sm" onclick="deleteBook(${book.book_id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function renderAuthors(authorsList) {
    authorsTableBody.innerHTML = authorsList.map(author => `
        <tr>
            <td>${author.name}</td>
            <td>${author.bio || ''}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editAuthor(${author.author_id})"><i class="fas fa-edit"></i></button>
                <button class="btn btn-danger btn-sm" onclick="deleteAuthor(${author.author_id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function renderMembers(membersList) {
    membersTableBody.innerHTML = membersList.map(member => `
        <tr>
            <td>${member.full_name}</td>
            <td>${member.email}</td>
            <td>${new Date(member.join_date).toLocaleDateString()}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editMember(${member.member_id})"><i class="fas fa-edit"></i></button>
                <button class="btn btn-danger btn-sm" onclick="deleteMember(${member.member_id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function renderLoans(loansList) {
    loansTableBody.innerHTML = loansList.map(loan => `
        <tr>
            <td>${loan.book_title}</td>
            <td>${loan.member_name}</td>
            <td>${new Date(loan.loan_date).toLocaleDateString()}</td>
            <td>${new Date(loan.due_date).toLocaleDateString()}</td>
            <td><span class="status-${loan.status}">${loan.status}</span></td>
            <td>
                ${loan.status === 'borrowed' ? `<button class="btn btn-primary btn-sm" onclick="returnBook(${loan.loan_id})">Return</button>` : '<i class="fas fa-check-circle text-success"></i>'}
            </td>
        </tr>
    `).join('');
}

// Edit functions
window.editBook = (id) => {
    const book = books.find(b => b.book_id === id);
    if (book) {
        document.getElementById('book-id').value = book.book_id;
        document.getElementById('book-title').value = book.title;
        document.getElementById('book-year').value = book.published_year;
        document.getElementById('book-total').value = book.total_copies;
        // Author select will be populated by openModal
        openModal('bookModal');
        // Wait a bit for population or set it directly if already loaded
        setTimeout(() => {
            document.getElementById('book-author').value = book.author_id;
        }, 100);
    }
};

window.editAuthor = (id) => {
    const author = authors.find(a => a.author_id === id);
    if (author) {
        document.getElementById('author-id').value = author.author_id;
        document.getElementById('author-name').value = author.name;
        document.getElementById('author-bio').value = author.bio || '';
        document.getElementById('author-modal-title').innerText = 'Edit Author';
        openModal('authorModal');
    }
};

window.editMember = (id) => {
    const member = members.find(m => m.member_id === id);
    if (member) {
        document.getElementById('member-id').value = member.member_id;
        document.getElementById('member-name').value = member.full_name;
        document.getElementById('member-email').value = member.email;
        document.getElementById('member-modal-title').innerText = 'Edit Member';
        openModal('memberModal');
    }
};

async function populateAuthorSelect() {
    authors = await api.getAuthors();
    const select = document.getElementById('book-author');
    select.innerHTML = '<option value="">Select Author</option>' + 
        authors.map(a => `<option value="${a.author_id}">${a.name}</option>`).join('');
}

async function populateLoanSelects() {
    const booksList = await api.getBooks();
    const membersList = await api.getMembers();
    
    const bookSelect = document.getElementById('loan-book');
    const memberSelect = document.getElementById('loan-member');

    bookSelect.innerHTML = '<option value="">Select Book</option>' + 
        booksList.filter(b => b.available_copies > 0)
             .map(b => `<option value="${b.book_id}">${b.title} (${b.available_copies} left)</option>`).join('');
    
    memberSelect.innerHTML = '<option value="">Select Member</option>' + 
        membersList.map(m => `<option value="${m.member_id}">${m.full_name}</option>`).join('');
}

// Form Submissions
document.getElementById('bookForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('book-id').value;
    const data = {
        title: document.getElementById('book-title').value,
        author_id: document.getElementById('book-author').value,
        published_year: document.getElementById('book-year').value,
        total_copies: parseInt(document.getElementById('book-total').value)
    };

    let res;
    if (id) {
        // For updates, we need to handle available_copies logic or let backend do it
        // Simpler: Fetch current book to get available_copies difference if total changed
        const oldBook = books.find(b => b.book_id == id);
        const diff = data.total_copies - oldBook.total_copies;
        data.available_copies = oldBook.available_copies + diff;
        
        res = await api.updateBook(id, data);
    } else {
        res = await api.addBook(data);
    }

    if (res.error) alert('Error: ' + res.error);
    else {
        closeModal('bookModal');
        loadData('books');
        e.target.reset();
    }
});

document.getElementById('authorForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('author-id').value;
    const data = {
        name: document.getElementById('author-name').value,
        bio: document.getElementById('author-bio').value
    };

    let res;
    if (id) res = await api.updateAuthor(id, data);
    else res = await api.addAuthor(data);

    if (res.error) alert('Error: ' + res.error);
    else {
        closeModal('authorModal');
        loadData('authors');
        e.target.reset();
    }
});

document.getElementById('memberForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('member-id').value;
    const data = {
        full_name: document.getElementById('member-name').value,
        email: document.getElementById('member-email').value
    };

    let res;
    if (id) res = await api.updateMember(id, data);
    else res = await api.addMember(data);

    if (res.error) alert('Error: ' + res.error);
    else {
        closeModal('memberModal');
        loadData('members');
        e.target.reset();
    }
});

document.getElementById('loanForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
        book_id: document.getElementById('loan-book').value,
        member_id: document.getElementById('loan-member').value,
        due_date: document.getElementById('loan-due').value
    };
    const res = await api.borrowBook(data);
    if (res.error) alert('Error: ' + res.error);
    else {
        closeModal('loanModal');
        loadData('loans');
        e.target.reset();
    }
});

// Window-exposed functions for HTML handlers
window.deleteBook = async (id) => {
    if (confirm('Delete this book?')) {
        await api.deleteBook(id);
        loadData('books');
    }
};

window.deleteAuthor = async (id) => {
    if (confirm('Delete this author? This might affect books linked to them.')) {
        await api.deleteAuthor(id);
        loadData('authors');
    }
};

window.deleteMember = async (id) => {
    if (confirm('Delete this member?')) {
        await api.deleteMember(id);
        loadData('members');
    }
};

window.returnBook = async (id) => {
    if (confirm('Mark this book as returned?')) {
        const res = await api.returnBook(id);
        if (res.error) alert(res.error);
        else loadData('loans');
    }
};

// Initial Load
loadData('books');
