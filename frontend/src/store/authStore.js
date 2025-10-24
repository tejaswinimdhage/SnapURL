import { create } from 'zustand';
import api from '../api';
import { jwtDecode } from 'jwt-decode';

const getFreshToken = () => localStorage.getItem('token');

const getInitialState = () => {
    const token = getFreshToken();
    if (!token) {
        return {
            token: null,
            isAuthenticated: false,
            isLoading: false,
            user: null,
        };
    }

    try {
        const decodedUser = jwtDecode(token);
        return {
            token: token,
            isAuthenticated: true,
            isLoading: false,
            user: decodedUser.user,
        };
    } catch (error) {
        localStorage.removeItem('token');
        return {
            token: null,
            isAuthenticated: false,
            isLoading: false,
            user: null,
        };
    }
};

export const useAuthStore = create((set) => ({
    ...getInitialState(),


    login: async (email, password) => {
        const res = await api.post('/api/auth/login', { email, password });
        const token = res.data.token;

        localStorage.setItem('token', token);

        const decodedUser = jwtDecode(token);

        set({
            token: token,
            isAuthenticated: true,
            user: decodedUser.user,
        });
    },

    register: async (email, password) => {
        const res = await api.post('/api/auth/register', { email, password });
        const token = res.data.token;

        localStorage.setItem('token', token);

        const decodedUser = jwtDecode(token);

        set({
            token: token,
            isAuthenticated: true,
            user: decodedUser.user,
        });
    },

    logout: () => {
        localStorage.removeItem('token');

        set({
            token: null,
            isAuthenticated: false,
            user: null,
        });
    },
}));