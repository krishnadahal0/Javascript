const accountID = 144553;
let accountEmail = "ldfnsdfhu@google.com";
let accountPassword = "1234";
let accountCity = "Nepal";

// accountID = 2; // Not allowed because accountID is const

accountEmail = "hc@hc.com";
accountPassword = "2121212";
accountCity = "Kathmandu";

console.log(accountID);

console.table( [
  accountID, 
  accountEmail,
  accountPassword,
  accountCity
] )
