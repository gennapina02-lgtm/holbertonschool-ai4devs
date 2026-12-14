// Bug 2: Logical error
// Intended: Apply a 10% discount when the purchase is at least $100.

function calculateTotal(price) {
    let total = price;

    // The condition is reversed.
    if (price < 100) {
	total = price * 0.90;
    }
    return total;
}

const smallOrder = calculateTotal(45);
const largeOrfer = calculateTotal(150);

console.log("Small order:", smallOrder);
console.log("Large order:", largeOrder);
