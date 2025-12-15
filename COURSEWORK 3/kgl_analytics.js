/************************************
 Weekly Tonnage
************************************/

let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];

let totalTonnage = weeklyTonnage.reduce((sum, t) => sum + t, 0);
let averageTonnage = totalTonnage / weeklyTonnage.length;

console.log(`Total Tonnage: ${totalTonnage}`);
console.log(`Average Daily Tonnage: ${averageTonnage}`);


/************************************
 Credit Sales Count
************************************/

let salesRecords = [
  createSalesRecord("Beans", 300, "A", 100000),
  createSalesRecord("Maize", 400, "B", 150000),
  createSalesRecord("G-nuts", 200, "C", 120000),
  createSalesRecord("Soybeans", 600, "D", 300000),
  createSalesRecord("Cow peas", 250, "E", 110000)
];

salesRecords[1].isCreditSale = true;
salesRecords[3].isCreditSale = true;

let creditCount = 0;

for (let record of salesRecords) {
  if (!record.isCreditSale) continue;
  creditCount++;
}

console.log(`Total credit sales: ${creditCount}`);


/************************************
 Inventory Check
************************************/

let inventory = [
  { name: "Beans", tonnage: 500 },
  { name: "Maize", tonnage: 0 },
  { name: "G-nuts", tonnage: 300 }
];

for (let item of inventory) {
  if (item.tonnage === 0) {
    console.log(`Manager Alert: ${item.name} is out of stock`);
    break;
  }
}
