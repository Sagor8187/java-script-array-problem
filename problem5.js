// const items = ["pen", "book", "pen", "eraser", "book"];

// const dupclicate = items.filter((name,index) =>{
//     return items.indexOf(name) !== index
// } )
// console.log(dupclicate)

const items = ["pen", "book", "pen","pen", "eraser", "book"];
 const dupclicate = items.filter((name,index) =>{
    return items.indexOf(name) !== index
 } )
const uniqueDuplicates = [...new Set(dupclicate)];

console.log(uniqueDuplicates);