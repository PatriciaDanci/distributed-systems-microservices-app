export function isAuthenticated() {
    return !!sessionStorage.getItem("token");
}

export function getCurrentUser() {
    return {
        username: sessionStorage.getItem("username"),
        role: sessionStorage.getItem("role"),
    };
}

export function logoutUser() {
    sessionStorage.clear(); // remove token, username, role
    window.location.href = "/login";
}
