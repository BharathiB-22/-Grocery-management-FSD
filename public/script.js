const apiUrl = "/api/groceries";

async function fetchGroceries() {
    const res = await fetch(apiUrl);
    const data = await res.json();
    const list = document.getElementById("groceryList");
    list.innerHTML = "";
    data.forEach(item => {
        list.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>${item.price}</td>
                <td>
                    <button class="edit" onclick="editItem('${item._id}')">✏</button>
                    <button class="delete" onclick="deleteItem('${item._id}')">🗑</button>
                </td>
            </tr>
        `;
    });
}

document.getElementById("groceryForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const quantity = document.getElementById("quantity").value;
    const price = document.getElementById("price").value;

    await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, quantity, price })
    });
    e.target.reset();
    fetchGroceries();
});

async function deleteItem(id) {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    fetchGroceries();
}

async function editItem(id) {
    const name = prompt("Enter new name:");
    const quantity = prompt("Enter new quantity:");
    const price = prompt("Enter new price:");
    if (name && quantity && price) {
        await fetch(`${apiUrl}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, quantity, price })
        });
        fetchGroceries();
    }
}

fetchGroceries();
