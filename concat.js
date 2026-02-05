const first = "Abid";
const last = "Navid";
// const fullName = first + last; //AbidNavid
const fullName = first + ' ' + last ; // Abid Navid 
// console.log(fullName);

// concat ---->
const fullName2 = first.concat(' ').concat(last)
console.log(fullName2); //Abid Navid

// includes
console.log(last.includes("d")); // true
console.log(last.includes("x")); // false
