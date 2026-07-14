// JavaScript Iteration, Math, RegExp, and Data Types Demo

// --- Iteration Examples ---
console.log('--- Iteration Examples ---');
const arr = [10, 20, 30, 40];
// for loop
for (let i = 0; i < arr.length; i++) {
    console.log(`for loop: arr[${i}] = ${arr[i]}`);
}
// for...of
for (const value of arr) {
    console.log(`for...of: ${value}`);
}
// forEach
arr.forEach((value, idx) => {
    console.log(`forEach: arr[${idx}] = ${value}`);
});

// --- Math Examples ---
console.log('\n--- Math Examples ---');
console.log('Math.PI:', Math.PI);
console.log('Math.max(1, 5, 3):', Math.max(1, 5, 3));
console.log('Math.random():', Math.random());
console.log('Math.floor(4.7):', Math.floor(4.7));
console.log('Math.sqrt(16):', Math.sqrt(16));

// --- RegExp Examples ---
console.log('\n--- RegExp Examples ---');
const text = 'The rain in SPAIN stays mainly in the plain.';
const regex = /ain/gi;
const matches = text.match(regex);
console.log('Matches for /ain/gi:', matches);
const replaced = text.replace(/ain/g, '***');
console.log('Replace "ain" with "***":', replaced);
const testResult = /SPAIN/.test(text);
console.log('Does text contain "SPAIN"?', testResult);

// --- Data Types Examples ---
console.log('\n--- Data Types Examples ---');
const num = 42;
const str = 'hello';
const bool = true;
const obj = { a: 1 };
const arr2 = [1, 2, 3];
const func = function() { return 'I am a function'; };
const und = undefined;
const nul = null;
console.log('typeof num:', typeof num);
console.log('typeof str:', typeof str);
console.log('typeof bool:', typeof bool);
console.log('typeof obj:', typeof obj);
console.log('typeof arr2:', typeof arr2); // object
console.log('typeof func:', typeof func);
console.log('typeof und:', typeof und);
console.log('typeof nul:', typeof nul); // object (quirk)
