// Assignment 1 //
console.log("------Assignment 1--------");
for (let i = 1; i <= 3; i++) {
  let i = "*****";
  console.log(i);
}
console.log("------Assignment 2--------");

//---------------------------------------------//
// Assignment 2 //
let star = " ";
for (let row = 1; row <= 5; row++) {
  star += "*";
  console.log(star);
}
console.log("------Assignment 3-------");

//---------------------------------------------//
// Assignment 3 //
for (let i = 5; i >= 1; i--) {
  let res = " ";
  for (let col = 5; col >= 1; col--) {
    res += "*";
  }
  console.log(res);
}

console.log("-----Assignment 4--------");
//---------------------------------------------//
// Assignment 4 //
for (let i = 5; i >= 1; i--) {
  let char = " ";

  if (i % 2 === 0) {
    char += " ";
  }

  for (let col = 5; col >= 1; col--) {
    char += "* ";
  }
  console.log(char);
}

console.log("-------Assignment 5 --------");

//---------------------------------------------//
// Assignment 5 //
let days = "7";
switch (days) {
  case "1":
    console.log("Sunday");
    break;
  case "2":
    console.log("Monday");
    break;
  case "3":
    console.log("Tuesday");
    break;
  case "4":
    console.log("Wednesday");
    break;
  case "5":
    console.log("Thursday");
    break;
  case "6":
    console.log("Friday");
    break;
  case "7":
    console.log("Saturday");
}
