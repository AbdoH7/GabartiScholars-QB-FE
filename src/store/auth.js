import { reactive } from 'vue';

// This is a mcock api to simulate server responses
const mockApi = {
    signup: (name, email, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email === "existing@example.com") {
                    reject({ message: "An account with this email already exists." });
                } else {
                    const mockUser = { id: Date.now(), name, email };
                    // Create a fake JWT: header.payload.signature
                    const fakeJwt = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" })) + "." +
                                    btoa(JSON.stringify({ sub: mockUser.id, name: mockUser.name, iat: Math.floor(Date.now() / 1000) })) + "." +
                                    btoa("secret-signature");
                    resolve({ user: mockUser, token: fakeJwt });
                }
            }, 800);
        });
    },
    login: (email, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email === "user@example.com" && password === "password123") {
                    const mockUser = { id: 1, name: "Obay Rashad", email };
                    const fakeJwt = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" })) + "." +
                                    btoa(JSON.stringify({ sub: mockUser.id, name: mockUser.name, iat: Math.floor(Date.now() / 1000) })) + "." +
                                    btoa("secret-signature");
                    resolve({ user: mockUser, token: fakeJwt });
                } else {
                    reject({ message: "The email or password you entered is incorrect." });
                }
            }, 800);
        });
    }
};


export const authStore = reactive({
    isAuthenticated: !!localStorage.getItem('jwt_token'),
    user: null,
    
    checkAuth() {
        const token = localStorage.getItem('jwt_token');
        if (token) {
            try {
                const payload = JSON.parse(atob(token.split('.')[1]));
                this.isAuthenticated = true;
                this.user = { id: payload.sub, name: payload.name };
            } catch (e) {
                console.error("Invalid token:", e);
                this.logout();
            }
        }
    },
    
    async login(email, password) {
        const { user, token } = await mockApi.login(email, password);
        this.user = user;
        this.isAuthenticated = true;
        localStorage.setItem('jwt_token', token);
    },

    async signup(name, email, password) {
        const { user, token } = await mockApi.signup(name, email, password);
        this.user = user;
        this.isAuthenticated = true;
        localStorage.setItem('jwt_token', token);
    },

    logout() {
        this.isAuthenticated = false;
        this.user = null;
        localStorage.removeItem('jwt_token');
    }
});