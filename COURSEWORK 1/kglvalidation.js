/************************************
 Part A: Variable Declaration & Types
************************************/

const companyName = "Karibu Groceries LTD"; 
// const because the company name should never change

const minimumTonnage = 1000; 
// const because business rule value is fixed

let isOperational = true; 
// let because operational status can change

let managerName; 
// let because value will be assigned later

const closedBranches = null; 
// const because null represents a fixed known empty state

// Type checking
console.log(typeof companyName);     // string
console.log(typeof minimumTonnage);  // number
console.log(typeof isOperational);   // boolean
console.log(typeof managerName);     // undefined
console.log(typeof closedBranches);  // object


/************************************
 Part B: String Manipulation
************************************/

let dealerNameInput = " james BOND ";

// Remove spaces and convert to title case
let trimmedName = dealerNameInput.trim();

let cleanDealerName = trimmedName
  .toLowerCase()
  .split(" ")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

console.log(`Cleaned Dealer Name: ${cleanDealerName}`);

// Validation check
if (cleanDealerName.length >= 2 && cleanDealerName !== "") {
  console.log("Valid dealer name");
} else {
  console.log("Invalid dealer name");
}


/************************************
 Part C: Conditional Logic
************************************/

let userRole = "Sales Agent";
let procurementTonnage = 1500;
let costInUgx = "50000";

// Business rules
if (userRole === "Sales Agent") {
  console.log("Error: Sales agents are not allowed to record procurement.");
} else if (procurementTonnage < 1000) {
  console.log("Error: Minimum tonnage not met.");
} else if (Number(costInUgx) < 10000) {
  console.log("Error: Cost must be at least 5 digits.");
} else {
  console.log("Procurement record accepted.");
}

// AND operator check
let isValidProcurement =
  procurementTonnage >= 1000 && Number(costInUgx) >= 10000;

console.log(
  isValidProcurement
    ? "Procurement record valid"
    : "Procurement record invalid"
);


/************************************
 Part D: Arrays
************************************/

let kglProduce = ['Beans', 'Grain Maize', 'Cow peas', 'G-nuts', 'Soybeans'];

kglProduce.push("Green Peas");     // add to end
kglProduce.shift();               // remove first item

console.log(kglProduce.includes("G-nuts")); // check existence
console.log(kglProduce, kglProduce.length);

// Merge arrays
let branch2Produce = ['Maize', 'Beans'];
let allProduce = kglProduce.concat(branch2Produce);

console.log(allProduce);
