// Section B - Q10: Handle Errors Using Fetch API
function fetchUser(url) {
    return fetch(url)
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
}

// Valid URL (succeeds)
fetchUser("https://jsonplaceholder.typicode.com/users/1");

// Invalid URL (triggers HTTP 404 error handling)
fetchUser("https://jsonplaceholder.typicode.com/users/999");
