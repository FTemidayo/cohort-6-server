// Step 1: Import Express module
const express = require('express');

// Step 2: Create an Express Application instance
const app = express();


//Body parsing
app.use(express.json())

const studentInfo = [
    { name: "Alice", age: 20, grade: "A" },
    { name: "Bob", age: 21, grade: "B" },
    { name: "Charlie", age: 22, grade: "C" }
];

app.get("/all-data", (req , res) => {
    res.json(studentInfo[2])
})

// Step 3: Define a Route handler for GET requests to /
app.get('/', function(req, res) {
    res.send('Hello, World! Welcome to Exppress.js!');
});

app.get("/about", (request , response) => {
    response.send("This is about page")
})

app.get("/contact", (request , response) => {
    response.send("This is contact page")
})

// Step 4: Start listening on port 3000
app.listen(3000, function() {
    console.log('Server is up and running');
});