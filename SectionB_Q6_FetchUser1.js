// Section B - Q6: Write a Simple AJAX Fetch Request
fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => response.json())
    .then(data => {
        console.log("User Name:", data.name);
    })
    .catch(error => console.error("Error:", error));
