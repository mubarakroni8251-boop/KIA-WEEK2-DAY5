
// Kiosk Inventory System

// Initial inventory
const items = [
    { name: "Rice", quantity: 20, price: 1500 },
    { name: "Sugar", quantity: 15, price: 1200 },
    { name: "Milk", quantity: 10, price: 2500 },
    { name: "Bread", quantity: 12, price: 800 }
];

// Function 1: Restock items
function restock(items, name, quantity) {

    if (quantity <= 0) {
        console.log("Quantity must be greater than zero.");
        return items;
    }

    const existingItem = items.find(
        item => item.name.toLowerCase() === name.toLowerCase()
    );

    if (existingItem) {
        existingItem.quantity += quantity;

        console.log(
            name + " restocked successfully."
        );

    } else {
        items.push({
            name: name,
            quantity: quantity,
            price: 0
        });

        console.log(name + " added to inventory.");
    }

    return items;
}

// Function 2: Sort items from cheapest to dearest
function sortByPrice(items) {

    return [...items].sort(
        (a, b) => a.price - b.price
    );
}

// Function 3: Display inventory
function displayInventory(items) {

    console.log("\n===== KIOSK INVENTORY =====");

    items.forEach((item, index) => {
        console.log(
            `${index + 1}. ${item.name} | Quantity: ${item.quantity} | Price: ₦${item.price}`
        );
    });
}

// Function 4: Display sorted inventory
function displayCheapestToDearest(items) {

    const sortedItems = sortByPrice(items);

    console.log("\n===== CHEAPEST TO DEAREST =====");

    displayInventory(sortedItems);
}

// Test the functions

console.log("INITIAL INVENTORY");
displayInventory(items);

// Restock existing item
restock(items, "Rice", 10);

// Add a new item
restock(items, "Beans", 25);

// Display updated inventory
console.log("\nUPDATED INVENTORY");
displayInventory(items);

// Sort and display items
displayCheapestToDearest(items);
