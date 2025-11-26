// Login -> redirect to dashboard
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        window.location.href = "dashboard.html";
    });
}

// Logout -> back to login
document.addEventListener("click", function (e) {
    if (e.target && e.target.matches(".btn-outline")) {
        if (e.target.textContent.trim().startsWith("Log out")) {
            window.location.href = "index.html";
        }
    }
});
