const products = [
  { name: "Laptop", price: 1500, stock: 5 },
  { name: "Mouse", price: 25, stock: 50 },
  { name: "Keyboard", price: 70, stock: 20 },
  { name: "Monitor", price: 300, stock: 7 }
];

const container = document.getElementById("tableContainer");


const table = document.createElement("table");
table.style.borderCollapse = "collapse";
table.style.width = "400px";


const headerRow = document.createElement("tr");
const headers = ["Name", "Price", "Stock"];

headers.forEach(text => {
  const th = document.createElement("th");
  th.textContent = text;
  th.style.border = "1px solid black";
  th.style.padding = "8px";
  headerRow.appendChild(th);
});

table.appendChild(headerRow);


products.forEach(product => {
  const row = document.createElement("tr");

  Object.values(product).forEach(value => {
    const td = document.createElement("td");
    td.textContent = value;
    td.style.border = "1px solid black";
    td.style.padding = "8px";
    row.appendChild(td);
  });

  table.appendChild(row);
});


container.appendChild(table);
