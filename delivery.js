// Delivery.js - Counts the Delivery fee 
//Rules: 
// 1. Delivery for Premium Subscibers are free
// 2. Delivery for Orders more than 100 Gel is free
// 3. Delivery for less than 100 Gel is 5 + 0.5 per Km

// DATA -  the delivery distance, and whether the buyer has a monthly subscription

const orderTotal = 200;
const distanceKm = 15;
const isPremiumSubscriber = true;

//Calculation - Calculates the final delivery fee, 5 GEL set price plus each KM charges 0.5 Gel more.

const deliveryFee = 5 + 0.5 * distanceKm

// Decision - reads if the delivery should be free or no.
let isFree
let finalFee

if(isPremiumSubscriber === true) {isFree = true;}
else if (orderTotal > 100) {isFree = true}
else {(isFree = false)}

if(isFree) {finalFee = 0}
else{finalFee = deliveryFee}

//Result - shows Order amount, distance, reads if Subsctriber and gives final price including delivery.
console.log(`Order: ${orderTotal} Gel`)
console.log(`Distance: ${distanceKm} Km`)
console.log(`Premium Subscriber: ${isPremiumSubscriber ? "Yes" :"No"}`)
console.log(`Delivery Fee: ${finalFee}`)
console.log(`Final price including Delivery: ${orderTotal + finalFee}`)