export const getToken = (): string | null => localStorage.getItem('token');
export const setToken = (token: string): void => localStorage.setItem('token', token);
export const removeToken = (): void => localStorage.removeItem('token');
export const logoutUser = (): void => {
    removeToken();
    window.location.href = '/login';
};

// Mock login function
export const loginUser = async (email: string, password: string) => {
    // Replace this with an actual API call
    if (email === "test@example.com" && password === "password123") {
        const token = "mock-jwt-token";
        setToken(token);
        return { success: true, token };
    }
    return { success: false, message: "Invalid credentials" };
};

// Mock register function
export const registerUser = async (email: string, password: string) => {
    // Replace this with actual registration API logic
    return { success: true, message: "Registration successful" };
};