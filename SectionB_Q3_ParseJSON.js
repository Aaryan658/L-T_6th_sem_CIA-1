// Section B - Q3: Convert JSON into JavaScript Object
let student = '{"name":"Ravi","age":24}';
let studentObj = JSON.parse(student);

console.log("Student Name:", studentObj.name);
