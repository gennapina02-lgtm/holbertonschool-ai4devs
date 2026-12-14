function calculateTotal(price) {
    let total = price;

    if (price >= 100) {
        total = price * 0.90;
    }

    return total;
}

const smallOrder = calculateTotal(45);
const largeOrder = calculateTotal(150);
const exactThreshold = calculateTotal(100);

console.log("Small order:", smallOrder);
console.log("Large order:", largeOrder);
console.log("Exact threshold:", exactThreshold);

console.assert(smallOrder === 45);
console.assert(largeOrder === 135);
console.assert(exactThreshold === 90);
