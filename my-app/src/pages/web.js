// 1. for Loop
// Definition:
// "Fixed iterations ke liye best. Pehle counter set karo, condition check karo, code chalao, phir counter update karo."

// Example:

// javascript
// 1 se 5 tak numbers print karna
for (let i = 1; i <= 5; i++) {
  console.log(i); // 1, 2, 3, 4, 5
}

//----------------------
// while Loop
// Definition:
// "Jab tak condition true hai, code chalao. Pehle condition check hoti hai."

// Example:

// javascript
// 5 se 1 tak ulta count
let count = 5;
while (count >= 1) {
  console.log(count); // 5, 4, 3, 2, 1
  count--;
}
//----------------------

// do...while Loop - Easy Example (Roman Urdu)
// Definition:
// "Pehle code chalao, phir condition check karo.
// Agar condition false bhi ho, tab bhi code kam-az-kam ek baar to chalega."

// Example 1: Simple Counter
// javascript
let i = 1;

do {
  console.log(i); // 1, 2, 3, 4, 5
  i++;
} while (i <= 5);