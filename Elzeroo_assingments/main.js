function sayHello(theName, theGender) {

if (theGender === "Male") {
console.log(`Hello Mr ${theName}`);
}

else if (theGender === "Female") {
console.log(`Hello Miss ${theName}`);
}

else {
console.log(`Hello ${theName}`);
}

}
sayHello("Osama", "Male");
sayHello("Eman", "Female");
sayHello("Sameh");
/////////////////////////////////////////////////
function calculate(firstNum, secondNum, operation) {

if (secondNum === undefined) {
console.log("Second Number Not Found");
return;
}

if (operation === "add" || operation === undefined) {
console.log(firstNum + secondNum);
}

else if (operation === "subtract") {
console.log(firstNum - secondNum);
}

else if (operation === "multiply") {
console.log(firstNum * secondNum);
}

}
calculate(20);
calculate(20, 30);
calculate(20, 30, "add");
calculate(20, 30, "subtract");
calculate(20, 30, "multiply");
/////////////////////////////////////////////////
function ageInTime(theAge) {

if (theAge < 10 || theAge > 100) {
console.log("Age Out Of Range");
return;
}

console.log(`${theAge * 12} Months`);
console.log(`${theAge * 52} Weeks`);
console.log(`${theAge * 365} Days`);
console.log(`${theAge * 365 * 24} Hours`);
console.log(`${theAge * 365 * 24 * 60} Minutes`);
console.log(`${theAge * 365 * 24 * 60 * 60} Seconds`);

}
ageInTime(110); // Age Out Of Range
ageInTime(38); // Months Example => 456 Months
//////////////////////////////////////////////////
function checkStatus(a, b, c) {

let name;
let age;
let status;

if (typeof a === "string") {
name = a;
} else if (typeof a === "number") {
age = a;
} else {
status = a;
}

if (typeof b === "string") {
name = b;
} else if (typeof b === "number") {
age = b;
} else {
status = b;
}

if (typeof c === "string") {
name = c;
} else if (typeof c === "number") {
age = c;
} else {
status = c;
}

if (status === true) {
console.log(`Hello ${name}, Your Age Is ${age}, You Are Available For Hire`);
} else {
console.log(`Hello ${name}, Your Age Is ${age}, You Are Not Available For Hire`);
}

}
// Needed Output
checkStatus("Osama", 38, true); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
checkStatus(38, "Osama", true); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
checkStatus(true, 38, "Osama"); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
checkStatus(false, "Osama", 38); // "Hello Osama, Your Age Is 38, You Are Not Available For Hire"
//////////////////////////////////////////////////
function createSelectBox(startYear, endYear) {

document.write(`<select>`);

for (let i = startYear; i <= endYear; i++) {

document.write(`<option value="${i}">${i}</option>`);

}

document.write(`</select>`);

}
createSelectBox(2000, 2021);
/////////// //////////////////////////////////////
function multiply(...numbers) {

let result = 1;

for (let i = 0; i < numbers.length; i++) {

if (typeof numbers[i] === "string") {
continue;
}

result *= Math.floor(numbers[i]);

}

console.log(result);

}
multiply(10, 20); // 200
multiply("A", 10, 30); // 300
multiply(100.5, 10, "B"); // 1000
////////////////////////////////////////////
function getDetails(zName, zAge, zCountry) {

  function namePattern(zName) {
    let name = zName.split(" ");
    return `${name[0]} ${name[1][0].toUpperCase()}.`;
  }

  function ageWithMessage(zAge) {
    let age = zAge.split(" ")[0];
    return `Your Age Is ${age}`;
  }

  function countryTwoLetters(zCountry) {
    return `You Live In ${zCountry.slice(0,2).toUpperCase()}`;
  }

  function fullDetails() {
    return `Hello ${namePattern(zName)}, ${ageWithMessage(zAge)}, ${countryTwoLetters(zCountry)}`;
  }

  return fullDetails();
}
console.log(getDetails("Osama Mohamed", "38 Is My Age", "Egypt"));
// Hello Osama M., Your Age Is 38, You Live In EG

console.log(getDetails("Ahmed ali", "32 Is The Age", "Syria"));
// Hello Ahmed A., Your Age Is 32, You Live In SY
//////////////////////////////////////////////////////////
let itsMe = () => `Iam A Normal Function`;

console.log(itsMe());

let urlCreate = (protocol, web, tld) => `${protocol}://www.${web}.${tld}`;

console.log(urlCreate("https", "elzero", "org"));
///////////////////////////////////////////////////////////
let checker = (zName) => (status) => (salary) =>
  status === "Available"
    ? `${zName}, My Salary Is ${salary}`
    : `Iam Not Avaialble`;

    console.log(checker("Osama")("Available")(4000));
console.log(checker("Ahmed")("Not Available")());
////////////////////////////////////////////////////////
function specialMix(...data) {

let sum = 0;
let hasNumber = false;

for (let i = 0; i < data.length; i++) {

let num = parseInt(data[i]);

if (!isNaN(num)) {
sum += num;
hasNumber = true;
}

}

return hasNumber ? sum : "All Is Strings";

}

console.log(specialMix(10, 20, 30)); // 60


console.log(specialMix("10Test", "Testing", "20Cool")); // 30


console.log(specialMix("Testing", "10Testing", "40Cool")); // 50


console.log(specialMix("Test", "Cool", "Test")); // All Is Strings



