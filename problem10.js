const nums = [8, 3, 10, 1, 5];
const small = nums.reduce((acc,curr) => acc < curr ? acc : curr )
console.log(small)