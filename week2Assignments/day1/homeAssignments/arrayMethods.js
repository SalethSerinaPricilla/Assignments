// Write JavaScript programs using different array methods instead of loops.
/*
1 Use push() to add elements into an array
2 Use pop() to remove the last element
3 Use shift() to remove the first element
4 Use unshift() to add an element at the beginning
5 Use includes() to check whether an element exists
6 Use indexOf() to find the position of an element
7 Use join() to convert array into string
8 Use reverse() to reverse the array
9 Use sort() to sort the array
 */

//push() method to add 1 or more elements to end of the array
let array1 = ["saleth", 25, null, undefined];
array1.push("pricilla");
console.log(array1);

//pop() method to remove 1 element at the end of the array
let array2 = ["saleth", "ID123", null, undefined];
array2.pop();
console.log(array2);

//shift() method to removes 1 element at the start of the array
let array3 = ["saleth", 25, "ID123", "serina", null, undefined];
array3.shift();
console.log(array3);

//unshift() method to add 1 or more elements to start of the array
let array4 = ["saleth", 25, "ID123"];
array4.unshift("testleaf", "course");
console.log(array4);

//includes() method to Check value exists
let array5 = ["serina", "ID123", 60];
console.log(array5.includes("ID123"));

//indexOf() method to find the index
let array6 = ["serina", "ID123", 60];
console.log(array6.indexOf(60));

//join() method to convert array into string
let array7 = ["saleth", "serina"];
console.log(array7.join(" and "));

//reverse() method to reverse the array
let array8 = ["saleth", 25, "ID123"];
console.log(array8.reverse());

//sort()
let array9 = [9, 8, 3, 0, 2];
console.log(array9.sort());
