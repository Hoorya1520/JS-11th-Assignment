//              Question NO 1
let firstName = prompt("Enter your first name:");
let lastName = prompt("Enter your last name:");
let fullName = firstName + " " + lastName;
alert("Hello " + fullName + "! Welcome!");
//             Question NO 2
let mobileModel = prompt("Enter your favorite mobile phone model:");
let lengthOfInput = mobileModel.length;
document.write("Your favorite phone is: " + mobileModel + "<br>");
document.write("Length of input: " + lengthOfInput+"<br><br>");
//              Question NO 3
let country = "Pakistani";
let index = country.indexOf("n");
document.write("String: " + country + "<br>");
document.write("Index of 'n': " + index+"<br><br>");
//               Question NO 4
let message = "Hello World";
let lastIndex = message.lastIndexOf("l");
document.write("String: " + message + "<br>");
document.write("Last index of 'l': " + lastIndex+"<br><br>");
//               Question No 5
let countrie = "Pakistani";
let character = country.charAt(3);
document.write("String: " + countrie + "<br>");
document.write("Character at index 3: " + character+"<br><br>");
//              Question NO 6
let firsName = prompt("Enter your first name:");
let lasName = prompt("Enter your last name:");
let fulName = firsName.concat(" ", lasName);
alert("Hello " + fulName + "! Welcome!");
//             Question No 7
let city = "Hyderabad";
let newCity = city.replace("Hyder", "Islam");
document.write("City: " + city + "<br>");
document.write("After replacement: " + newCity+"<br><br>");
//            Question NO 8
let messag = "Ali and Sami are best friends. They play cricket and football together."
let updatedMessage = messag.replace(/and/g, "&");
document.write("Original message: " + messag + "<br>");
document.write("After replacement: " + updatedMessage+"<br><br>");
//           Question NO 9
let string = "472";
let number = Number(str);
document.write("Value: " + string + "<br>");
document.write("Type: " + typeof string + "<br><br>");
document.write("Value: " + number + "<br>");
document.write("Type: " + typeof number+"<br><br>");
//         Question NO 10
let userInput = prompt("Enter any word:");
let upperCaseInput = userInput.toUpperCase();
document.write("User input: " + userInput + "<br>");
document.write("Upper case: " + upperCaseInput+"<br><br>");
//        Question No 11
let userInp = prompt("Enter any word:");
let firstChar = userInp.slice(0, 1).toUpperCase();
let remainingChars = userInp.slice(1).toLowerCase();
let titleCase = firstChar + remainingChars;
document.write("User input: " + userInp + "<br>");
document.write("Title case: " + titleCase+"<br><br>");
//        Question NO 12
let num = 35.36;
let str = num.toString();
let result = str.replace(".", "");
document.write("Number: " + num + "<br>");
document.write("Result: " + result);
//          Question NO 13
let username = prompt("Enter your username:");
while (
  username.includes("@") ||
  username.includes(".") ||
  username.includes(",") ||
  username.includes("!")
) {
  alert("Invalid username! Special symbols (@ . , !) are not allowed.");
  username = prompt("Please enter a valid username:");
}
alert("Username accepted: " + username+"<br><br>");
//          Question No 14
let A = ["cake", "apple pie", "cookie", "chips", "patties"];
let userInputt = prompt("Welcome to ABC Bakery! What do you want to order?");
let searchItem = userInputt.toLowerCase();
let indexx = A.indexxOf(searchItem);
if (indexx !== -1) {
    alert(userInputt + " is available at index " + indexx + " in our bakery.");
} else {
    alert("We are sorry. " + userInputt + " is not available in our bakery."+"<br><br>");
}
//          Question No 15
let password = prompt("Enter your password:");
function isValidPassword(pass) {
    let hasAlphabet = /[a-zA-Z]/.test(pass);
    let hasNumber = /[0-9]/.test(pass);
    let notStartWithNumber = isNaN(pass.charAt(0));
    let minLength = pass.length >= 6;

    return hasAlphabet && hasNumber && notStartWithNumber && minLength;
}
while (!isValidPassword(password)) {
    alert("Invalid password!\n\nPassword must:\n• Contain letters and numbers\n• Not start with a number\n• Be at least 6 characters long");
    password = prompt("Please enter a valid password:");
}
alert("Password accepted!"+"<br><br>");
//             Question NO 16
let university = "University of Karachi";
let arr = university.split("");
for (let i = 0; i < arr.length; i++) {
    document.write(arr[i] + "<br>"+"<br><br>");
}
//         Question NO  17
let uuserInput = prompt("Enter any word:");
let lastChar = uuserInput.charAt(uuserInput.length - 1);
document.write("User input: " + uuserInput + "<br>");
document.write("Last character: " + lastChar+"<br><br>");
//         Question NO 18
let sentence = "The quick brown fox jumps over the lazy dog";
let lowerSentence = sentence.toLowerCase();
let words = lowerSentence.split(" ");
let count = 0;
for (let i = 0; i < words.length; i++) {
    if (words[i] === "the") {
        count++;
    }
}
document.write("Text: " + sentence + "<br>");
document.write("There are " + count + " occurrence(s) of word 'the'"+"<br><br>");
