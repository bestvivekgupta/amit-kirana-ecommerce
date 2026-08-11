import API from "./api";

// ==========================
// Admin Login
// ==========================
export const loginAdmin = (data) => {
    return API.post("/auth/admin-login", data);
};