// Section B - Q9: Fetch and Display Company Information
fetch("https://jsonplaceholder.typicode.com/users/4")
    .then(response => response.json())
    .then(data => {
        console.log("Company Name:", data.company.name);
        console.log("Website:", data.website);
    })
    .catch(error => console.error("Error:", error));
