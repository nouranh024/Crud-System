let phones = ["iphone 11", "iphone 12", "iphone 13", "iphone 14"];
let prices = ["500 $", "600 $", "700 $", "800 $"];
let qty = ["6 in stock", "9 in stock", "15 in stock", "18 in stock"];

function Showphones() {
  console.table(phones);
  console.table(prices);
  console.table(qty);
}

function Addphonenew() {
  let newphonename = prompt("please Enter your New Phone name");
  phones.push(newphonename);
  let newphoneprice = +prompt("please Enter your New Phone price");
  prices.push(newphoneprice + " $");
  let newphoneqty = +prompt("please Enter your New Phone stock quantity");
  qty.push(newphoneqty + " in stock");
  console.table(phones);
  console.table(prices);
  console.table(qty);
  Showphones();
}

function Updatephone() {
  let phoneindex = +prompt("please Enter your Phone index to Edit");
  let updatephonename = prompt("please Enter your New Name");
  phones.splice(phoneindex, 1, updatephonename);
  let updatephoneprice = +prompt("please Enter your New Price");
  prices.splice(phoneindex, 1, updatephoneprice + " $");
  let updatephoneqty = +prompt("please Enter your Current Quantity");
  qty.splice(phoneindex, 1, updatephoneqty + " in stock");
  console.table(phones);
  console.table(prices);
  console.table(qty);
  Showphones();
}

function Deletephone() {
  let phoneindex = +prompt("please Enter your Phone index to Delete");
  phones.splice(phoneindex, 1 );
  prices.splice(phoneindex, 1);
  qty.splice(phoneindex, 1);
  console.table(phones);
  console.table(prices);
  console.table(qty);
  Showphones();
}