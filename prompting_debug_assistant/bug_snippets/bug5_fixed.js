const prices = ["12.50", "8.25", "4.00"];

function calculateTotal(items) {
    const total = items.reduce((sum, price) => {
        return sum + Number(price);
    }, 0);

    return total;
}

const total = calculateTotal(prices);

console.log("Total:", total);
console.log("Is total a number?", typeof total === "number");

console.assert(total === 24.75);
console.assert(typeof total === "number");
console.assert(calculateTotal([]) === 0);
