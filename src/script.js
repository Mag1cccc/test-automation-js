function sum(a, b) {
  return Number(a) + Number(b);
}

console.log(sum("5", "7"));

function formatMoney(amount) {
  return `${amount.toFixed(2)}`;
}

console.log(formatMoney(100));
console.log(formatMoney(100.889));

function convertToBoolean(value) {
  return Boolean(value);
}

console.log(convertToBoolean(100)); // true
console.log(convertToBoolean(true)); // true
console.log(convertToBoolean("Some cool string")); // true
console.log(convertToBoolean(null)); // false
console.log(convertToBoolean(undefined)); // false
