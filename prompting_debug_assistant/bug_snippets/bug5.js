// Bug 5: Misuse of data types / library
// Intended: Add all item prices and print the numeric total.

const prices = ["12.50", "8.25", "4.00"];

function calculateTotal(items) {
    // reduce starts with a string, so + preforms concatenation.
    const total = items.reduce((sum, price)
        return sum + price;
    }, "");

    return total;
}

const total = calculateTotal(prices);

console.log("Total:", total);
concole.log("Is total a number?", typeof total === "number");
