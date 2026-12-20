function addition_function() {
var addition = 6 + 8;
var subtraction = 48 - 6;
var multiplication = 6 * 8;
var division = 48 / 6;
var remainder = 17 % 5;

var notTrue = !true;
var notFalse = !false;
var incrementNumber = 5;
incrementNumber++;

var decrementNumber = 5;
decrementNumber--;
var randomNumber = Math.random(Math.random() * 100);


document.getElementById("Math").innerHTML =
"6 + 8 = " + addition +
"<br>48 - 6 = " + subtraction +
"<br>6 * 8 = " + multiplication +
"<br>48 / 6 = " + division +
"<br>17 % 5 = " + remainder +
"<br>!true = " + notTrue +
"<br>!false = " + notFalse +
"<br>Increment: " + incrementNumber +
"<br>Decrement: " + decrementNumber +
"<br>Random number: " + randomNumber;
}