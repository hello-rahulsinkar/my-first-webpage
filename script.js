// console.log("JavaScript is connected!");
// let userName = "Developer";
// console.log("Welcome, " + userName);

// userName = "Rahul";
// console.log("Welcome, " + userName);

// const websiteName = "My Personal Website";
// console.log(websiteName);

// const websiteName = "My Personal Website";
// let ownerName = "Rahul";
// let websiteYear = 2026;
// console.log("Website: " + websiteName);
// console.log("Owner: " + ownerName);
// console.log("Year: " + websiteYear);

// let userName = "Rahul";
// let age = 25;
// let isLearning = true;
// console.log(typeof userName);
// console.log(typeof age);
// console.log(typeof isLearning);

// let firstNumber = 10;
// let secondNumber = 5;
// console.log(firstNumber + secondNumber);
// console.log(firstNumber - secondNumber);
// console.log(firstNumber * secondNumber);
// console.log(firstNumber / secondNumber);

// let age1 = 20;
// if (age1 >= 18) {
//     console.log("You are an adult.");
// } else {
//     console.log("You are a minor.");
// }

// let age2 = 15;
// if (age2 >= 18) {
//     console.log("You are an adult.");
// } else {
//     console.log("You are a minor.");
// }

// function greetUser() {
//     console.log("Welcome to my personal website!");
// }
// greetUser();

// function greetUser(userName) {
//     console.log("Welcome, " + userName + "!");
// }
// greetUser("Rahul");
// greetUser("Developer");

// function addNumbers(firstNumber, secondNumber) {
//     return firstNumber + secondNumber;
// }
// let result = addNumbers(10, 20);
// console.log("The result is: " + result);

// const welcomeButton = document.getElementById("welcomeButton");
// function showWelcomeMessage() {
//     alert("Welcome to my personal website!");
// }
// welcomeButton.addEventListener("click", showWelcomeMessage);

const welcomeButton = document.getElementById("welcomeButton");
const welcomeMessage = document.getElementById("welcomeMessage");
function showWelcomeMessage() {
    welcomeMessage.textContent = "Welcome to my personal website!";
}
welcomeButton.addEventListener("click", showWelcomeMessage);

// const skills = ["HTML", "CSS", "JavaScript"];
// console.log(skills);
// console.log(skills[0]);
// console.log(skills[2]);
// console.log(skills.length);
// skills.push("React");
// console.log(skills);
// for (let i = 0; i < skills.length; i++) {
//     console.log(skills[i]);
// }

const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js"];
const skillsList = document.getElementById("skillsList");
for (let i = 0; i < skills.length; i++) {
    const listItem = document.createElement("li");
    listItem.textContent = skills[i];
    skillsList.appendChild(listItem);
}

const user = {
    name: "Rahul",
    age: 25,
    profession: "Full Stack Developer"
};
// console.log(user);
// console.log(user.name);
// console.log(user.age);
// console.log(user.profession);
user.age = 26;
// console.log(user.age);
// console.log(user);
user.city = "Nashik";
console.log(user.city);
console.log(user);

// const technologies = ["HTML", "CSS", "JavaScript", "React"];
// technologies.pop();
// console.log(technologies);
// technologies.push("Node.js");
// console.log(technologies);
// technologies.shift();
// console.log(technologies);
// technologies.unshift("HTML");
// console.log(technologies);
// console.log(technologies.includes("React"));
// console.log(technologies.includes("CSS"));
// console.log(technologies.indexOf("JavaScript"));
// console.log(technologies.indexOf("React"));
// console.log(technologies.join(", "));
// technologies.forEach(function(technology) {
//     console.log(technology);
// });
// const upperCaseTechnologies = technologies.map(function(technology) {
//     return technology.toUpperCase();
// });
// console.log(upperCaseTechnologies);
// console.log("Current array:", technologies);

// const longNames = technologies.filter(function(technology) {
//     return technology.length > 4;
// });
// console.log(longNames);

// for (let i = 1; i <= 5; i++) {
//     console.log(i);
// }

// let total = 0;
// for (let i = 1; i <= 5; i++) {
//     total = total + i;
// }
// console.log("Total:", total);

// let count = 1;
// while (count <= 5) {
//     console.log("Count:", count);
//     count++;
// }

// const fruits = ["Apple", "Banana", "Mango"];
// for (const fruit of fruits) {
//     console.log(fruit);
// }

// for (let i = 1; i <= 10; i++) {
//     if (i === 6) {
//         break;
//     }
//     console.log(i);
// }

// for (let i = 1; i <= 5; i++) {
//     if (i === 3) {
//         continue;
//     }
//     console.log(i);
// }

const aboutHeading = document.getElementById("aboutHeading");
aboutHeading.textContent = "About Me – Welcome!";

aboutHeading.style.color = "blue";
// aboutHeading.style.display = "none";
aboutHeading.style.display = "block";

const newParagraph = document.createElement("p");
newParagraph.textContent = "This paragraph was created using JavaScript!";
aboutHeading.after(newParagraph);

const aboutSection = document.getElementById("aboutSection");
const sectionParagraph = document.createElement("p");
sectionParagraph.textContent = "JavaScript can add content inside existing sections!";
aboutSection.appendChild(sectionParagraph);

newParagraph.remove();

const changeTextButton = document.getElementById("changeTextButton");
changeTextButton.addEventListener("click", function () {
    document.getElementById("aboutHeading").textContent = "Text Changed Successfully!";
});

const colorButton = document.getElementById("colorButton");
// colorButton.addEventListener("click", function() {
//     document.body.style.backgroundColor = "lightblue";
// });

colorButton.addEventListener("click", function () {
    if (document.body.style.backgroundColor === "lightblue") {
        document.body.style.backgroundColor = "white";
    } else {
        document.body.style.backgroundColor = "lightblue";
    }
});

const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    if (name.trim() === "") {
        alert("Please enter a valid name.");
        return;
    }
    const email = document.getElementById("email").value;
    // if (!email.includes("@") || !email.includes(".")) {
    //     alert("Please enter a valid email address.");
    //     return;
    // }
    // const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }
    console.log("Name:", name);
    console.log("Email:", email);

    alert("Form submitted successfully!");
    contactForm.reset();
});

// function greetUser() {
//     console.log("Welcome, Rahul!");
// }
// greetUser();

// function greetUser(name) {
//     console.log("Welcome, " + name + "!");
// }
// greetUser("Rahul");
// greetUser("Alex");

// function addNumbers(a, b) {
//     return a + b;
// }
// const result = addNumbers(10, 20);
// console.log(result);

// function calculateAge(birthYear) {
//     return 2026 - birthYear;
// }
// const age = calculateAge(2000);
// console.log("Your age is " + age);

// function calculateTotal(price1, price2) {
//     return price1 + price2;
// }
// const total = calculateTotal(500, 300);
// console.log("Total price: ₹" + total);

// const multiply = (a, b) => {
//     return a * b;
// };
// console.log(multiply(5, 4));

// function changeMessage() {
//     document.getElementById("message").textContent =
//         "Thanks for visiting my website!";
// }
// document.getElementById("changeBtn").addEventListener("click", changeMessage);

// let userName = "Rahul";
// function displayUser() {
//     console.log("Inside function:", userName);
// }
// displayUser();
// console.log("Outside function:", userName);

// function showMessage() {
//     let message = "Hello from inside the function!";
//     console.log(message);
// }
// showMessage();
// console.log(message);

// function showMessage() {
//     let secretText = "Hello from inside the function!";
//     console.log(secretText);
// }
// showMessage();
// // console.log(secretText);

// {
//     let city = "Nashik";
//     console.log("My city:", city);
// }
// console.log(city);

// {
//     var country = "India";
// }
// console.log("My country:", country);

// {
//     let language = "JavaScript";
//     var framework = "React";
// }
// console.log("Framework:", framework);
// console.log("Language:", language);

// {
//     const tool = "VS Code";
//     console.log("My tool:", tool);
// }
// console.log(tool);

// let name = "Rahul";
// {
//     let name = "Developer";
//     console.log("Inside block:", name);
// }
// console.log("Outside block:", name);

// const technologies = ["HTML", "CSS", "JavaScript", "React"];
// technologies.forEach(function(technology) {
//     console.log(technology);
// });

// const fruits = ["Apple", "Banana", "Mango"];
// fruits.forEach(function(fruit, index) {
//     console.log(index, fruit);
// });

// fruits.forEach((fruit, index) => {
//     console.log(`${index + 1}. ${fruit}`);
// });

// const skills1 = ["HTML", "CSS", "JavaScript"];
// skills1.forEach((skill) => {
//     console.log("I am learning " + skill);
// });

// const numbers = [1, 2, 3, 4, 5];
// const doubledNumbers = numbers.map(function(number) {
//     return number * 2;
// });
// console.log(doubledNumbers);

// const numbers = [1, 2, 3, 4, 5];
// const squaredNumbers = numbers.map(function(number) {
//     return number * number;
// });
// console.log(squaredNumbers);

// const prices = [100, 200, 300];
// const discountedPrices = prices.map(price => price * 0.9);
// console.log(discountedPrices);

// const names = ["rahul", "amit", "sneha"];
// const capitalizedNames = names.map(name => name.toUpperCase());
// console.log(capitalizedNames);

// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// const evenNumbers = numbers.filter(function(number) {
//     return number % 2 === 0;
// });
// console.log(evenNumbers);

// const numbers = [2, 4, 6, 8, 10];
// const bigNumbers = numbers.filter(function(number) {
//     return number > 5;
// });
// console.log(bigNumbers);

// const numbers = [2, 4, 6, 8, 10];
// const smallNumbers = numbers.filter(function(number) {
//     return number <= 5;
// });
// console.log(smallNumbers);

// const names = ["Rahul", "Amit", "Ravi", "Sneha", "Raj"];
// const longNames = names.filter(function(name) {
//     return name.length > 4;
// });
// console.log(longNames);

const students = [
    { name: "Rahul", marks: 85 },
    { name: "Amit", marks: 45 },
    { name: "Sneha", marks: 92 },
    { name: "Ravi", marks: 35 }
];
// const passedStudents = students.filter(function(student) {
//     return student.marks >= 50;
// });
const passedStudents = students.filter(student => { return student.marks >= 50 });
console.log(passedStudents);




















