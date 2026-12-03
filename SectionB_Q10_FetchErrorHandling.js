// Section B - Q10: Handle Errors Using Fetch API
fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => {
        if (!response.ok) {
            throw new Error("HTTP Error! Status: " + response.status);
        }
        return response.json();
    })
    .then(data => {
        console.log("User Details:", data);
    })
    .catch(error => {
        console.error("Failed to fetch user details:", error.message);
    });
