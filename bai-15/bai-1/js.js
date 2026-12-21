const prices = [120, 45, 300, 80, 15, 250, 60];

// 1. map
let priceIncrease = prices.map(price => price * 1.1);
console.log(priceIncrease);

// 2. filter
let priceOver100 = prices.filter(price => price >= 100);
console.log(priceOver100);

// 3. reduce
let total = prices.reduce((sum, price) => sum + price, 0);
console.log(total);

// 4. find
let firstPrice = prices.find(price => price < 50);
console.log(firstPrice);

// 5. findIndex
let index = prices.findIndex(price => price > 200);
console.log(index);

// 6. some
let hasOver500 = prices.some(price => price > 500);
console.log(hasOver500);

// 7. every
let allOver10 = prices.every(price => price > 10);
console.log(allOver10);

// 8. includes
let has80 = prices.includes(80);
console.log(has80);

// 9. sort
let sortedPrices = [...prices].sort((a, b) => a - b);
console.log(sortedPrices);

// 10. join
let priceString = prices.join(" - ");
console.log(priceString);