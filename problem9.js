const numbers = [10, 15, 20, 25, 30];
const even = numbers.filter(a => a%2===0)
const multification = even.map(a => a*2)

console.log(multification)