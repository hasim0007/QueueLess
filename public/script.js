const API = "/api/tokens";

// CREATE
async function createToken() {
    const customerName =
        document.getElementById("customerName").value;

    const service =
        document.getElementById("service").value;

    const response = await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ customerName, service })
    });

    const result = await response.json();

    alert(result.message || "Token created");

    document.getElementById("customerName").value = "";
    document.getElementById("service").value = "";

    loadTokens();
}

// READ
async function loadTokens() {
    const response = await fetch(API);
    const tokens = await response.json();

    const list = document.getElementById("tokenList");

    list.innerHTML = "";

    tokens.forEach(token => {
        list.innerHTML += `
            <tr>
                <td>${token.tokenNumber}</td>
                <td>${token.customerName}</td>
                <td>${token.service}</td>
                <td>
                    <select id="status-${token.id}">
                        <option ${token.status === "Waiting" ? "selected" : ""}>Waiting</option>
                        <option ${token.status === "Serving" ? "selected" : ""}>Serving</option>
                        <option ${token.status === "Completed" ? "selected" : ""}>Completed</option>
                    </select>
                </td>
                <td>
                    <button onclick="updateToken(${token.id})">Update</button>
                    <button onclick="deleteToken(${token.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}

// UPDATE
async function updateToken(id) {
    const status =
        document.getElementById(`status-${id}`).value;

    await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ status })
    });

    alert("Token updated successfully");
    loadTokens();
}

// DELETE
async function deleteToken(id) {
    if (!confirm("Are you sure you want to delete?")) return;

    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    alert("Token deleted successfully");
    loadTokens();
}

// Load records
loadTokens();