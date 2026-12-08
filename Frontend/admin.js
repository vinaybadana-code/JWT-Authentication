 const btn = document.getElementById("btn");
const result = document.getElementById("result");

btn.addEventListener("click", async () => {

const token = localStorage.getItem("token");

const response = await fetch("http://localhost:3001/admin", {
    method: "GET",
    headers: {
        "Authorization":  `Bearer ${token}`
    }
});

const users = await response.json();

console.log(users);

result.innerHTML = "";

users.forEach((user) => {

    result.innerHTML += `
        <h3>${user.username}</h3>

        <button onclick="deleteUser('${user._id}')">
            Delete
        </button>

        <hr>
    `;

});

});

async function deleteUser(id) {

const token = localStorage.getItem("token");

const response = await fetch(`http://localhost:3001/admin/${id}`, {
    method: "DELETE",
    headers: {
        "Authorization":  `Bearer ${token}`
    }
});

const data = await response.json();

alert(data.message);

// Display the updated user list
btn.click();

}