// Wait for DOM
document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("toast-container")) {
        const container = document.createElement("div");
        container.id = "toast-container";
        document.body.appendChild(container);
    }
});

function displayAlert(message, type = "success") {
    const container = document.getElementById("toast-container");

    // 🔥 fallback (important)
    if (!container) {
        console.warn("Toast container not ready, retrying...");
        
        setTimeout(() => {
            displayAlert(message, type);
        }, 100);
        
        return;
    }

    const toast = document.createElement("div");
    toast.classList.add("toast");

    let icon = "";

    switch (type) {
        case "success":
            toast.classList.add("toast-success");
            icon = "✅";
            break;
        case "error":
            toast.classList.add("toast-error");
            icon = "❌";
            break;
        case "warning":
            toast.classList.add("toast-warning");
            icon = "⚠️";
            break;
        default:
            toast.classList.add("toast-success");
            icon = "ℹ️";
    }

    toast.innerHTML = `${icon} ${message}`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}


async function logout() {
    const response = await fetch(`${API_URL}auth/logout`, {
        method: 'POST'
    });
    const data = await response.json();
    if (data.status === 'success') {
        localStorage.clear()
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1000);
    }
}

function formattedDate(date){
    const createdAt = new Date(date);
    const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    let hour = createdAt.getHours();
    const am_pm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12 || 12; // convert 0 to 12
    const formattedDate = `${createdAt.getDate()} ${monthNames[createdAt.getMonth()]} ${createdAt.getFullYear().toString().slice(-2)} @ ${hour}:${createdAt.getMinutes() < 10 ? '0' : ''}${createdAt.getMinutes()} ${am_pm}`;
    return formattedDate
}