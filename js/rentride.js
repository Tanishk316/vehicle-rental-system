// RentRide JavaScript helpers
// Built only with JavaScript fundamentals from CSE326 Unit 4.

// 1. Rental settings
const gstRate = 0.18;
const lpuDiscountRate = 0.20;

// 2. Vehicle data (array of objects)
const vehicles = [
    { name: "Hyundai Creta", type: "Car", price: 2500, seats: 5, mileage: 17 },
    { name: "Maruti Swift", type: "Car", price: 1800, seats: 5, mileage: 22 },
    { name: "Honda City", type: "Car", price: 2200, seats: 5, mileage: 18 },
    { name: "Royal Enfield Classic 350", type: "Bike", price: 900, seats: 2, mileage: 35 },
    { name: "Honda Activa 6G", type: "Scooter", price: 500, seats: 2, mileage: 45 },
    { name: "TVS Jupiter", type: "Scooter", price: 450, seats: 2, mileage: 48 }
];

// 3. Calculate the rental amount
function calculateRentalPrice(price, days, isLPUStudent = false) {
    if (days <= 0) {
        return "Days must be greater than 0.";
    }

    let amount = price * days;

    if (isLPUStudent) {
        amount = amount - amount * lpuDiscountRate;
    }

    const gst = amount * gstRate;
    const total = amount + gst;

    return Number(total.toFixed(2));
}

// 4. Find vehicles by type
function findVehiclesByType(type) {
    const searchType = type.trim().toLowerCase();

    return vehicles.filter(function (vehicle) {
        return vehicle.type.toLowerCase() === searchType;
    });
}

// 5. Find vehicles within a budget
function findVehiclesUnderBudget(maxPrice) {
    return vehicles.filter(function (vehicle) {
        return vehicle.price <= maxPrice;
    });
}

// 6. Sort vehicles by daily price (low to high)
function sortVehiclesByPrice() {
    return vehicles.slice().sort(function (a, b) {
        return a.price - b.price;
    });
}

// 7. Search vehicles by name
function searchVehicle(name) {
    const searchName = name.trim().toLowerCase();

    return vehicles.filter(function (vehicle) {
        return vehicle.name.toLowerCase().includes(searchName);
    });
}

// 8. Format an amount in Indian Rupees
function formatRupees(amount) {
    return "₹" + amount.toFixed(2);
}

// 9. Display sample results in the browser Console
console.log("RentRide JavaScript helpers loaded.");
console.log("Vehicles under ₹1000/day:", findVehiclesUnderBudget(1000));
console.log("Cars:", findVehiclesByType("car"));
console.log("Vehicles sorted by daily price:", sortVehiclesByPrice());
console.log("Example rental total for 3 days:", formatRupees(calculateRentalPrice(1800, 3, true)));
