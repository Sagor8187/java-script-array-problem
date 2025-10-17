// const nums = [12, 45, 67, 23, 89, 5];

// let maxnumber = Math.max(...nums)
// console.log(maxnumber)

// reduce
// const nums = [12, 45, 67, 23, 89, 5];  
// let max = nums.reduce((acc,current) => acc > current ? acc : current)
// console.log(max)


// use for loop
// const nums = [12, 45, 67, 23, 89, 5];
// let max = nums[0]
// console.log(max)

// for(let i = 1; i< nums.length; i++){
//     if(nums[i] > max){
//         max = nums[i]
//     }
// }
// console.log(max)

// use sort method 
 const nums = [12, 45, 67, 23, 89, 5];
 let max = nums.sort((a,b) => b-a)
 console.log(max[0])