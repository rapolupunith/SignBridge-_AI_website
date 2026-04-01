/**
 * SignBridge AI – API Service
 * Connects the React frontend to the Flask backend (http://localhost:5000)
 *
 * Endpoints consumed:
 *   POST /signup            – Create account
 *   POST /login             – Login
 *   POST /forgot-password   – Forgot password / send reset link
 *   POST /feedback          – Submit support / contact message
 *   GET  /posts/            – Community posts
 *   POST /posts/            – Create post
 *   DELETE /posts/<id>      – Delete post
 */

const BASE_URL = 'http://180.235.121.245:8010';

/** Generic fetch wrapper that always returns { data, error } */
async function request(path, options = {}) {
    try {
        const res = await fetch(`${BASE_URL}${path}`, {
            headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
            ...options,
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok) {
            return { data: null, error: json.error || `Request failed (${res.status})` };
        }
        return { data: json, error: null };
    } catch (err) {
        return { data: null, error: 'Cannot connect to server. Make sure the backend is running.' };
    }
}

// ─── Auth ────────────────────────────────────────────────────────────────────

export async function signup(payload) {
    return request('/signup', { method: 'POST', body: JSON.stringify(payload) });
}

/**
 * Get user by ID.
 * @param {number} userId
 */
export async function getUser(userId) {
    return request(`/users/${userId}`, { method: 'GET' });
}

/**
 * Update user profile.
 * @param {number} userId
 * @param {{ full_name: string, email: string }} payload
 */
export async function updateUser(userId, payload) {
    return request(`/users/${userId}`, { method: 'PUT', body: JSON.stringify(payload) });
}

/**
 * Login an existing user.
 * @param {{ email: string, password: string }} payload
 * @returns {{ data: { user_id, full_name, email, message }, error }}
 */
export async function login(payload) {
    return request('/login', { method: 'POST', body: JSON.stringify(payload) });
}

/**
 * Trigger the forgot-password flow.
 * @param {{ email: string }} payload
 */
export async function forgotPassword(payload) {
    return request('/forgot-password', { method: 'POST', body: JSON.stringify(payload) });
}

// ─── Feedback / Support ───────────────────────────────────────────────────────

/**
 * Submit a feedback / contact message.
 * @param {{ message: string, user_id?: number, user_name?: string, email?: string, category?: string, rating?: number }} payload
 */
export async function submitFeedback(payload) {
    return request('/feedback', { method: 'POST', body: JSON.stringify(payload) });
}

/**
 * Get all feedback entries.
 */
export async function getFeedback() {
    return request('/feedback', { method: 'GET' });
}

// ─── Posts ───────────────────────────────────────────────────────────────────

/**
 * Get all community posts.
 */
export async function getPosts() {
    return request('/posts/', { method: 'GET' });
}

/**
 * Create a new post.
 * @param {{ title: string, content: string, category: string, user_id: number, user_name: string }} payload
 */
export async function createPost(payload) {
    return request('/posts/', { method: 'POST', body: JSON.stringify(payload) });
}

/**
 * Delete a post by ID.
 * @param {number} postId
 */
export async function deletePost(postId) {
    return request(`/posts/${postId}`, { method: 'DELETE' });
}

// ─── Session helpers (localStorage) ──────────────────────────────────────────

const SESSION_KEY = 'signbridge_user';

/** Save logged-in user to localStorage */
export function saveSession(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

/** Read logged-in user from localStorage (returns null if not logged in) */
export function getSession() {
    try {
        const raw = localStorage.getItem(SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

/** Clear the session (logout) */
export function clearSession() {
    localStorage.removeItem(SESSION_KEY);
}
