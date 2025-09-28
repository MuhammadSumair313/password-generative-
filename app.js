//get user input
for (var run = true; run == true; ) {
  var userInput = prompt("Create User Password ",userInput);

  if (userInput == "") {
    alert("Please enter Your Password");

    run = true;
  } else if (userInput.length < 10) {
    alert("Please enter must be minmun 10 letter ");

    run = true;
  } else {
    var captialLetter = false;
    var smallLetter = false;
    var numberLetter = false;
    var specialLetter = false;

// ABC1234Ab@ //time

    //password check
    for (var i = 0; i < userInput.length; i++) {
      var currentCode = userInput.charCodeAt(i); //get every index find ascii code =>i =>index => by loop

      if ((currentCode >= 65 && currentCode <= 90) ) {
        captialLetter = true; //set ka capital letter present ha password
      } else if (currentCode >= 97 && currentCode <= 122) {
        smallLetter = true; //set ka small letter present ha password
      } else if (currentCode >= 48 && currentCode <= 57) {
        numberLetter = true;//set ka number letter present ha password
      } else {
        specialLetter = true; //set ka special letter present ha password
      }
    }

    var message = "Missing";

    if (
      captialLetter == true &&
      smallLetter == true &&
      numberLetter == true &&
      specialLetter == true
    ) {
      document.writeln("your password is strong or your password is  "+userInput);
      break;
    } else {
      if (captialLetter == false) {
        message += " Capital Letter";
      }  if (specialLetter == false) {
        message += " special Letter";
      }  if (smallLetter == false) {
        message += " small letter";
      }  if (numberLetter == false) {
        message += " Number letter";
      }
      alert(message)
    }
  }
}

// var password = "Abc1234@?!"
// for(var i=0;i<password.length;i++){
//     var code = password.charCodeAt(i)
//     console.log(code)

// }