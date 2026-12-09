const products = [
    {
        name: "Sugar",
        qty: 6,
        minQty: 5,
        costPrice: 500,
        sellingPrice: 800
    },
    {
        name: "Milk",
        qty: 10,
        minQty: 3,
        costPrice: 600,
        sellingPrice: 900
    },
    {
        name: "Juice",
        qty: 2,
        minQty: 5,
        costPrice: 400,
        sellingPrice: 700
    }
];

function getLowStockProducts() {
    return products.filter(p => p.qty < p.minQty);
}
function profitPerUnit(p) {
    return p.sellingPrice - p.costPrice;
}

console.log("STOCK REPORT");

console.log("Low stock products:");

console.log(getLowStockProducts());
console.log("Profit per unit:", profitPerUnit(products[0]));