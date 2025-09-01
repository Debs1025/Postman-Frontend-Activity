const form = document.getElementById('userForm');
const messageDiv = document.getElementById('message');
const BACKEND_URL = window.APP_CONFIG.BACKEND_URL;

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    await createUser(username, password);
});

async function createUser(username, password) {
    try {
        const res = await fetch(`${BACKEND_URL}/users`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        console.log(data);
        if (res.ok) {
            messageDiv.textContent = 'Account Created';
            if (data.code) {
                localStorage.setItem('step2code', data.code);
                window.location.href = `step2.html?code=${data.code}`;
            }
        } else {
            messageDiv.textContent = data.message || 'Account creation failed.';
        }
    } catch (error) {
        console.error("Error:", error);
        messageDiv.textContent = 'Cannot create account.';
    }
}

async function fetchUser(code) {
    try {
        const res = await fetch(`${BACKEND_URL}/users/${code}`, {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });
        const data = await res.json();

        if (res.ok) {
            document.getElementById('output').innerHTML =
                `<p><strong>Code:</strong> ${code}</p>
                 <p><strong>ID:</strong> ${data.id}</p>`;
        } else {
            document.getElementById('output').textContent =
                data.message || "Failed to fetch user.";
        }
    } catch {
        document.getElementById('output').textContent = "Error fetching account data.";
    }
}

async function patchUser(id, username, password) {
    const res = await fetch(`${BACKEND_URL}/users/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });
    const data = await res.json();

    if (res.ok) {
        document.getElementById('output').innerHTML +=
            `<p class="success">User updated successfully.</p>`;
    } else {
        document.getElementById('output').innerHTML +=
            `<p class="error">Update failed.</p>`;
    }
}

async function fetchAllUser(code) {
    try {
        const res = await fetch(`${BACKEND_URL}/users`, {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });
        const data = await res.json();

        if (res.ok) {
            localStorage.setItem('allUsers', JSON.stringify(data)); 
            window.location.href = `step5.html?code=${code}`;
        } else {
            document.getElementById('output').innerHTML =
                `<p class="error">Failed to fetch users.</p>`;
        }
    } catch {
        document.getElementById('output').innerHTML =
            `<p class="error">Error fetching users.</p>`;
    }
}


async function deleteUser(id) {
    const res = await fetch(`${BACKEND_URL}/users/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" }
    });
    if (res.ok) {
        document.getElementById('output').innerHTML +=
            `<p class="success">User ${id} deleted successfully.</p>`;
    } else {
        document.getElementById('output').innerHTML +=
            `<p class="error">Failed to delete user.</p>`;
    }
}
