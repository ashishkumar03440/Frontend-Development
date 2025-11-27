// Task 2 : E-Commerce Order Processing (JS):
// Build a mini order-processing system in JavaScript that:
// Takes user input for product price, quantity, and delivery day number (1–7).
// Converts all inputs to numbers (type conversion).
// Uses a switch to convert the delivery number into a day name.
// Uses a for loop to compute the total price for the given quantity.
// Applies discounts:
// 2000 → 15%
// 1000–2000 → 10%
// else → 0%
// Displays the final bill.
// Uses try–catch for errors:
// Throw error if price/quantity is not a number.
// Throw error if delivery day is not 1–7.
// Include a debugger statement to inspect calculations.

try {
    let price = prompt("Enter product price:");
    let qty = prompt("Enter quantity:");
    let deliveryNum = prompt("Enter delivery day number (1-7):");

    price = Number(price);
    qty = Number(qty);
    deliveryNum = Number(deliveryNum);

    if (isNaN(price) || isNaN(qty)) {
        throw new Error("Input Error: Price and Quantity must be numbers!");
    }

    if (deliveryNum < 1 || deliveryNum > 7) {
        throw new Error("Input Error: Delivery day must be between 1 and 7!");
    }

    let deliveryDay;
    switch (deliveryNum) {
        case 1: deliveryDay = "Monday"; break;
        case 2: deliveryDay = "Tuesday"; break;
        case 3: deliveryDay = "Wednesday"; break;
        case 4: deliveryDay = "Thursday"; break;
        case 5: deliveryDay = "Friday"; break;
        case 6: deliveryDay = "Saturday"; break;
        case 7: deliveryDay = "Sunday"; break;
        default: deliveryDay = "Invalid day"; break;
    }

    let total = 0;
    for (let i = 1; i <= qty; i++) {
        total += price;
    }

    debugger;  

    let discount = 0;

    if (total >= 2000) {
        discount = 0.15;   
    } else if (total >= 1000 && total < 2000) {
        discount = 0.10;   
    } else {
        discount = 0;  
    }

    let discountAmount = total * discount;
    let finalBill = total - discountAmount;


    console.log("---- Final Bill ----");
    console.log("Price per item:", price);
    console.log("Quantity:", qty);
    console.log("Total before discount:", total);
    console.log("Discount Applied:", discount * 100 + "%");
    console.log("Discount Amount:", discountAmount);
    console.log("Final Bill:", finalBill);
    console.log("Delivery Day:", deliveryDay);

} catch (err) {
    console.log("Error:", err.message);
}

// class task done i have done it myself  
