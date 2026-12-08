const btn = document.getElementById("btn")

btn.addEventListener("click", async () => {

    const username = document.getElementById("username").value
    const password = document.getElementById("password").value

    const response = await fetch(
        "http://localhost:3001/login",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username,
                password
            })
        }
    )

    const data = await response.json()

    console.log(data)

    if (response.ok) {

        document.getElementById("result").innerText =
            data.message

        // Save JWT token
        localStorage.setItem("token", data.token)

    } else {

        document.getElementById("result").innerText =
            data.message || data

    }
    alert("token Successfully stored")

})