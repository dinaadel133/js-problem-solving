//Example 1
// 1. Personalized Greeting Easy
// Ask user for their name and age, then display a personalized message using console.log()
/*var userName = prompt("Please Enter Your Name ?");
var userAge = +prompt("Please Enter Your Age ?");
console.log(
  "Hello " +
    userName +
    "! You are " +
    userAge +
    " years old and you were born around " +
    (2026 - userAge),
);*/
//////////////////////////////////////////////////////////////
//Example 2
// 2. Currency Converter Easy
// Currency converter: get amount in EGP, convert to USD, EUR, GBP. USD=47.22, EUR=54.35, GBP=61.95
/*var egpAmount = Number(prompt("Enter Amount in EGP ?"));
var usd = egpAmount / 47.22;
var eur = egpAmount / 54.35;
var gbp = egpAmount / 61.95;
console.log(
  egpAmount +
    " EGP = $" +
    usd.toFixed(2) +
    " USD, €" +
    eur.toFixed(2) +
    " EUR, £" +
    gbp.toFixed(2) +
    " GBP",
);*/
/////////////////////////////////////////////////////////////
//Example 3
// 3. Even or Odd Checker Easy
// Get a number from user, check if it's even or odd, display result
/*var num = Number(prompt("Please Enter the Number You Want to Check ?"));
if (num % 2 == 0) {
  console.log(num + " is an even number");
} else {
  console.log(num + " is an odd number");
}*/
///////////////////////////////////////////////////////////////
//Example 4
// 4. Time of Day Greeting Easy
// Declare a variable hour and assign it a number between 0 and 23. Use an if-else if-else statement to log "Good morning!" (0-11), "Good
// afternoon!" (12-17), or "Good evening!" (18-23)
/*var hour = Number(prompt("Enter a number between 0 and 23 ?"));
if (hour >= 0 && hour <= 11) {
  console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
  console.log("Good afternoon!");
} else{
  console.log("Good evening!");
}*/
////////////////////////////////////////////////////////////////////
//Example 5
// 5. Average Score Calculator Easy
// Ask for three subject scores, calculate average and display pass/fail status (pass >= 50)
/*var subject_1 = Number(prompt("Enter Your Subject 1 Score ?"));
var subject_2 = Number(prompt("Enter Your Subject 2 Score ?"));
var subject_3 = Number(prompt("Enter Your Subject 3 Score ?"));
var average = (subject_1 + subject_2 + subject_3) / 3;
if (average >= 50) {
  console.log("Average: " + average.toFixed(2) + ", Status: Pass");
} else {
  console.log("Average: " + average.toFixed(2) + ", Status: Fail");
}*/
///////////////////////////////////////////////////////////////////////
//Example 6
// 6. Simple Calculator Easy
// Get two numbers and an operator (+,-,*,/), perform calculation and display result
/*var num1 = Number(prompt("Enter Number 1 ?"));
var num2 = Number(prompt("Enter Number 2 ?"));
var operator = prompt("Enter the arithmetic operator?");
switch (operator) {
  case "+":
    console.log(num1 + " + " + num2 + " = " + (num1 + num2));
    break;
  case "-":
    console.log(num1 + " - " + num2 + " = " + (num1 - num2));
    break;
  case "*":
    console.log(num1 + " * " + num2 + " = " + num1 * num2);
    break;
  case "/":
    console.log(num1 + " / " + num2 + " = " + num1 / num2);
    break;
  default:
    console.log("Invalid operator!");
    break;
}*/
////////////////////////////////////////////////////////////////
//Example 7
// 7. Multiplication Table Easy
// Get a number, print its multiplication table from 1 to 10 with formatting
/*var num = Number(prompt("Enter the Number ?"));
for (var i = 1; i <= 10; i++) {
  console.log(num + " * " + i + " = " + num * i);
}*/
/////////////////////////////////////////////////////////////////
//Example 8
// 8. Even Numbers Printer Easy
// Use a for loop to print even numbers from 2 to 10
/*for(var i = 2 ; i <= 10 ; i++){
    if(i % 2 == 0){
        console.log(i);
    }
}*/
////////////////////////////////////////////////////////////////
//Example 9
// 9. Factorial Calculator Easy
// Use a for loop to calculate the factorial of 5 (5*4*3*2*1). Log the final result, not the intermediate steps
/*var factorial = 1;
for (var i = 5; i >= 1; i--) {
  factorial *= i;
}
console.log(factorial);*/
/////////////////////////////////////////////////////////////////
//Example 10
// 10. Smallest Integer Finder Easy
// Use a while loop to find the smallest integer n such that n * n is greater than 50. Log n
/*var n = 1;
while (n * n <= 50) {
  n++;
}
console.log(n);*/
///////////////////////////////////////////////////////////////////
//Example 11
// 11. Value Swapper Intermediate
// Get two numbers from user, swap their values without using a third variable, display them after swapping
/*var num1 = Number(prompt("Enter Number 1 ?"));
var num2 = Number(prompt("Enter Number 2 ?"));
num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;
console.log("After Swapping: num1=" + num1 + ", num2=" + num2);*/
////////////////////////////////////////////////////////////////////
//Example 12
// 12. Movie Access Checker Easy
// Get user age and ticket status, determine if can enter movie (age >= 18 OR hasTicket)
/*var age = Number(prompt("Enter Your Age ?"));
var hasTicket = Boolean(Number(prompt("Has Ticket ?")));
if (age >= 18 || hasTicket) {
  console.log("Access granted: true");
} else {
  console.log("Access granted: false");
}*/
////////////////////////////////////////////////////////////////////
//Example 13
// 13. Largest Number Finder Easy
// Get three numbers, find and display the largest using nested if statements
/*var num1 = Number(prompt("Enter Number 1 ?"));
var num2 = Number(prompt("Enter Number 2 ?"));
var num3 = Number(prompt("Enter Number 3 ?"));

if (num1 > num2) {
  if (num1 > num3) {
    console.log("Largest number is: " + num1);
  } else {
    console.log("Largest number is: " + num3);
  }
} else {
  if (num2 > num3) {
    console.log("Largest number is: " + num2);
  } else {
    console.log("Largest number is: " + num3);
  }
}*/
//////////////////////////////////////////////////////////////
//Example 14
// 14. Salary Calculator Easy
// Ask for hours worked and hourly rate, calculate salary with overtime (>40 hrs = 1.5x rate)
/*var hours = Number(prompt("Enter How many Hours You Worked ?"));
var rate = Number(prompt("Enter the Rate of Hours ?"));
var salary = 0;
var overtime = 0;
var total = 0;
if (hours <= 40) {
  salary = hours * rate;
  overtime = 0;
  total = salary;
} else {
  salary = 40 * rate;
  overtime = (hours - 40) * (1.5 * rate);
  total = salary + overtime;
}
console.log(
  "Regular: $" + salary + ", Overtime: $" + overtime + ", Total: $" + total,
);*/
////////////////////////////////////////////////////////////////////////////
//Example 15
// 15. BMI Calculator Easy
// BMI Calculator: get weight(kg) and height(m), calculate BMI, categorize. Categories: Underweight(<18.5), Normal(18.5-24.9), Overweight(25-
// 29.9), Obese(30+)
/*var weight = Number(prompt("Enter the Weight in Kg ?"));
var height = Number(prompt("Enter the Height in m ?"));
var BMI = weight / (height * height);
if (BMI < 18.5) {
  console.log("BMI: " + BMI.toFixed(2) + " - Underweight");
} else if (BMI >= 18.2 && BMI <= 24.9) {
  console.log("BMI: " + BMI.toFixed(2) + " - Normal weight");
} else {
  console.log("BMI: " + BMI.toFixed(2) + " - Overweight");
}*/
/////////////////////////////////////////////////////////////////////////////
//Example 16
// 16. Shopping Cart Total Intermediate
// Get purchase amount, calculate tax (10%), discount if > $100 (5% off), final price
/*var amount = Number(prompt("Enter The Amount ?"));
var tax = amount * 0.1;
var finalPrice = 0;
var discount = 0;
if (amount > 100) {
  discount = amount * 0.05;
  finalPrice = amount + tax - discount;
} else {
  discount = 0;
  final = amount + tax;
}
console.log(
  "Subtotal: $" +
    amount +
    ", Tax: $" +
    tax +
    ", Discount: $" +
    discount +
    ", Final: $" +
    finalPrice
);*/
///////////////////////////////////////////////////////////////////////////
//Example 17
// 17. ATM Simulator Easy
// Create a simple ATM: get operation (1:Balance, 2:Withdraw, 3:Deposit) and amount, process it
/*var operation = prompt("Enter The Operation ?");
var currentBalance = Number(prompt("Enter Your Current Balance ?"));
switch (operation) {
  case "1":
    console.log("Your balance is: $" + currentBalance);
    break;
  case "2":
    var amount = Number(prompt("Enter The Amount ?"));
    currentBalance = currentBalance - amount;
    console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
    break;
  case "3":
    var amount = Number(prompt("Enter The Amount ?"));
    currentBalance = currentBalance + amount;
    console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
    break;
  default:
    console.log("Invalid Operation!");
    break;
}*/
//////////////////////////////////////////////////////////////////////////////
//Example 18
// 18. FizzBuzz Easy
// Print numbers 1-100, but for multiples of 3 print 'Fizz', for 5 print 'Buzz', for both print 'FizzBuzz'
/*for (var i = 1; i <= 100; i++) {
  if (i % 3 == 0 && i % 5 == 0) {
    console.log("FizzBuzz");
  } else if (i % 3 == 0) {
    console.log("Fizz");
  } else if (i % 5 == 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}*/
//////////////////////////////////////////////////////////////////////
//Example 19
// 19. Star Pattern Printer Hard
// The Left Triangular Star Pattern involves printing a series of stars in a left-aligned triangular shape. As you progress through the pattern, the
// number of stars per line increases incrementally, forming a triangular structure.

/*var rows = Number(prompt("Please Enter Number of Rows ?"));
var stars = "";
for (var i = 1; i <= rows; i++) {
  for (var j = 1; j <= i; j++) {
    stars += "*";
  }
  console.log(stars);
  stars = "";
}*/
////////////////////////////////////////////////////////////////////////
//Example 20
// 20. Sum of Digits Medium
// Get a number from the user and add up all of its digits.
// Use a loop to take the digits one by one, convert each to a number, keep a running total, then display the sum.
/*var num = prompt("Enter a Number ?");
var sum = 0;
for (var i = 0; i < num.length; i++) {
  sum += Number(num[i]);
}
console.log("Sum of digits: " + sum);*/
////////////////////////////////////////////////////////////////////////////
/*
// anothe solution ex 20
var num = Number(prompt("Enter a Number ?"));
var reminder = 0;
var sum = 0;
while (num > 0) {
  reminder = num % 10;
  sum += reminder;
  num = Math.floor(num / 10);
}
console.log("Sum of digits: " + sum);*/
