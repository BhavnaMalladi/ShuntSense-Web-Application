const USERS_KEY = 'shuntsense_users';
const CURRENT_USER_KEY = 'shuntsense_current_user';

export const StorageService = {
    getUsers: () => {
        const users = localStorage.getItem(USERS_KEY);
        return users ? JSON.parse(users) : [];
    },

    saveUser: (user) => {
        const users = StorageService.getUsers();
        users.push(user);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    },

    findUser: (email) => {
        const users = StorageService.getUsers();
        return users.find(u => u.email === email);
    },

    login: (email, password) => {
        const user = StorageService.findUser(email);
        if (user && user.password === password) {
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
            return user;
        }
        return null;
    },

    logout: () => {
        localStorage.removeItem(CURRENT_USER_KEY);
    },

    getCurrentUser: () => {
        const user = localStorage.getItem(CURRENT_USER_KEY);
        return user ? JSON.parse(user) : null;
    }
};
