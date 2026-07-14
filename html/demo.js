// Introduction to JavaScript Demo

// Function to display output in HTML
function displayOutput(message) {
    const outputDiv = document.getElementById('output');
    if (outputDiv) {
        outputDiv.innerHTML += '<p>' + message + '</p>';
    }
}

// Basic console output
console.log("Hello, World! Welcome to JavaScript.");
displayOutput("Hello, World! Welcome to JavaScript.");

// Variables
let name = "Developer";
let age = 25;
console.log("Name: " + name + ", Age: " + age);
displayOutput("Name: " + name + ", Age: " + age);

// Simple function
function greetUser(userName) {
    return "Hello, " + userName + "! This is a JavaScript demo.";
}

console.log(greetUser(name));
displayOutput(greetUser(name));

// Array example
let languages = ["HTML", "CSS", "JavaScript"];
console.log("Languages: " + languages.join(", "));
displayOutput("Languages: " + languages.join(", "));

// Object example
let person = {
    firstName: "John",
    lastName: "Doe",
    fullName: function() {
        return this.firstName + " " + this.lastName;
    }
};

console.log("Full Name: " + person.fullName());
displayOutput("Full Name: " + person.fullName());

// Conditional statement
if (age >= 18) {
    console.log("You are an adult.");
    displayOutput("You are an adult.");
} else {
    console.log("You are a minor.");
    displayOutput("You are a minor.");
}

// Loop example
for (let i = 0; i < languages.length; i++) {
    console.log("Language " + (i + 1) + ": " + languages[i]);
    displayOutput("Language " + (i + 1) + ": " + languages[i]);
}

// Function to run demo on button click
function runDemo() {
    const outputDiv = document.getElementById('output');
    outputDiv.innerHTML = ''; // Clear previous output
    // Re-run the demo
    displayOutput("Hello, World! Welcome to JavaScript.");
    displayOutput("Name: " + name + ", Age: " + age);
    displayOutput(greetUser(name));
    displayOutput("Languages: " + languages.join(", "));
    displayOutput("Full Name: " + person.fullName());
    if (age >= 18) {
        displayOutput("You are an adult.");
    } else {
        displayOutput("You are a minor.");
    }
    for (let i = 0; i < languages.length; i++) {
        displayOutput("Language " + (i + 1) + ": " + languages[i]);
    }
}