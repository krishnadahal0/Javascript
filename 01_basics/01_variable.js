const accountID = 144553;
let accountEmail = "ldfnsdfhu@google.com";
let accountPassword = "1234";
let accountCity = "Nepal";
let accountStates;
// accountID = 2; // Not allowed because accountID is const

accountEmail = "hc@hc.com";
accountPassword = "2121212";
accountCity = "Kathmandu";

console.log(accountID);
/*
Prefer not to use var
bcz of issue ib block scope and function scope
*/

console.table( [
  accountID, 
  accountEmail,
  accountPassword,
  accountCity,
  accountStates
] )
