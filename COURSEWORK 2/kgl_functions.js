/************************************
 Part A: Functions
************************************/

function calculateProcurementCost(tonnageInKg, pricePerKg) {
  if (
    typeof tonnageInKg !== "number" ||
    typeof pricePerKg !== "number" ||
    tonnageInKg < 0 ||
    pricePerKg < 0
  ) {
    return "Invalid input";
  }
  return tonnageInKg * pricePerKg;
}

// Arrow function
const validateBuyerName = (buyerName) =>
  buyerName.length >= 2 && buyerName !== "";

// Switch statement
function checkUserAuthorization(role) {
  switch (role) {
    case "Manager":
      return "procurement_and_sales";
    case "Sales Agent":
      return "sales_only";
    case "Director":
      return "view_aggregations";
    default:
      return "unauthorized";
  }
}


/************************************
 Part B: Objects
************************************/

function createSalesRecord(produceName, tonnage, buyerName, amountPaid) {
  return {
    id: Math.floor(Math.random() * 9000) + 1000,
    produceName,
    tonnageInKgs: tonnage,
    buyerName,
    amountPaid,
    saleDate: new Date(),
    isCreditSale: false
  };
}

// Create record
let sale = createSalesRecord("Beans", 500, "John Doe", 200000);

// Object manipulation
sale.branch = "Maganjo";
sale.isCreditSale = true;
sale["dueDate"] = new Date("2025-02-01");

console.log(Object.keys(sale));

// for...in loop
for (let key in sale) {
  console.log(`Property: ${key}, Value: ${sale[key]}`);
}
