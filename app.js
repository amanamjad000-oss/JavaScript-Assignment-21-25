//Chapter 21-25(Q No 01)
//var firstName = prompt("Pakeeza:");
//var lastName = prompt("Noor:");
//var fullName = firstName + " " + lastName;
//alert("Hello, " + fullName +"!");
//console.log("The stored fullName is:" + fullName);

//Chapter 21-25(Q No 02)
//var phoneModel = "Samsung Glaxay S6 Edge Plus";
//var modelLength = phoneModel.length;
//document.write("My favourite phone is:" + phoneModel);
//document.write("<br> Length of string: " + modelLength );

//Chapter 21-25(Q No 03)
//var country = "Pakistani";
//var indexNum = country.indexOf("n");
//document.write("String:" + country);
//document.write("<br>Index of 'n':" + indexNum);

//Chapter 21-25(Q No 04)
//var text = "Hello World";
//var lastIndexNum = text.lastIndexOf("l");
//document.write("String:" + text);
//document.write("<br>lastIndexOf 'l':" + lastIndexNum);

//Chapter 21-25(Q No 05)
//var word = "Pakistani";
//var character = word.charAt(3);
//document.write("String:" + word);
//document.write("<br>Character at index 3:" + character);

//Chapter 21-25(Q No 06)
//var firstName = prompt("Pakeeza:");
//var lastName = prompt("Noor:");
//var fullName = firstName.concat(" " , lastName);
//alert("Hello, " + fullName +"!");
//console.log("Greeding: Hello," + fullName + "!");

//Chapter 21-25(Q No 07)
//var city = "Hydrabad";
//var updatedCity = city.replace("Hydra", "Islam");
//document.write("City:" + city);
//document.write("<br>After replacement:" + updatedCity)

//Chapter 21-25(Q No 08)
//var message = "Ali and Sami are best friend. They play cricket and football together.";
//var updatedMessage = message.replaceAll("and","&");
//document.write("<b>Original Mesage: </b>" + message);
//document.write("<br><b>After Replacement:</b>" + updatedMessage);

//Chapter 21-25(Q No 09)
//var valueAsString = "472";
//var valueAsNumber = Number(valueAsString);
//document.write("Value: " + valueAsString + "<br>");
//document.write("Type: " + typeof(valueAsString) + "<br>");

//document.write("Value: " + valueAsNumber + "<br>");
//document.write("Type: " + typeof(valueAsNumber));

//Chapter 21-25(Q No 10)
//var userInput = "peanuts";
//var upperCase = userInput.toUpperCase();
//console.log("user input:" + userInput);
//console.log("upper case: " + upperCase);

//Chapter 21-25(Q No 11)
//var userInput = "javascript";
//var titleCase = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();
//console.log("User input : " + userInput);
//console.log("Title case : " + titleCase);

//Chapter 21-25(Q No  12)
//var num = 35.36;
//var numStr = num.toString();
//var result = numStr.replace(".", "");
//document.write("Number : " + num + "<br>");
//document.write("Result : " + result);

//Chapter 21-25(Q No 14)
//var A = ["cake", "apple pie", "cookie", "chips", "patties"];
//var userInput = prompt("Welcome to our bakery! What do you want to order?");
//var searchOrder = userInput.toLowerCase();
//var found = false;
//var index = -1;

//for (var i = 0; i < A.length; i++) {
  //  if (A[i].toLowerCase() === searchOrder) {
    //    found = true;
      //  index = i;
       // break;
    //}
//}

//if (found) {
  //  alert(userInput + " is available at index " + index + " in our bakery.");
//} else {
  //  alert("We are sorry. " + userInput + " is not available in our bakery.");
//}

//Chapter 21-25(Q No 15)
//var password = "";
//var isValid = false;

//while (!isValid) {
  //  password = prompt("Enter your password:");
    //var hasAlphabet = false;
    //var hasNumber = false;
    //var startsWithNumber = false;
    //if (password.length < 6) {
     //   alert("Password must be at least 6 characters long.");
       // continue;
    //}
    //var firstChar = password.charCodeAt(0);
    //if (firstChar >= 48 && firstChar <= 57) {
      //  alert("Password cannot begin with a number. Please enter a valid password.");
        //continue;
    //}
    //for (var i = 0; i < password.length; i++) {
      //  var code = password.charCodeAt(i);
        //if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
          //  hasAlphabet = true;
        //} else if (code >= 48 && code <= 57) {
          //  hasNumber = true;
        //}
    //}

    //if (hasAlphabet && hasNumber) {
      //  isValid = true;
        //alert("Password is valid!");
    //} else {
     //   alert("Password must contain both alphabets and numbers.");
    //}
//}

//Chapter 21-25(Q No 16)
//var university = "University of Karachi";
//var universityArray = university.split("");
//for (var i = 0; i < universityArray.length; i++) {
  //  document.write(universityArray[i] + "<br>");
//}

//Chapter 21-25(Q No 17)
//var userInput = prompt("Enter some text:");
//var lastChar = userInput.charAt(userInput.length - 1);
//document.write("User input: " + userInput + "<br>");
//document.write("Last character of index: " + lastChar);

//Chapter 21-25(Q No 18)
//var str = "The quick brown fox jumps over the lazy dog";
//var lowerStr = str.toLowerCase();
//var count = lowerStr.split("the").length - 1;

//document.write("Text: " + str + "<br>");
//document.write("There are " + count + " occurrence(s) of word 'the'");