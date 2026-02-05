// Task-1
// Access the golden rod color value in output.

const colors = {
    red: "#ff0000",
    green: "#00ff00",
    blue: "#0000ff",
    "golden rod": '#daa520'
};
console.log(colors["golden rod"]);


/* Task-3
Display the physics marks as output.
 */
const student = {
    name: "Hamim Sakep",
    id: 5421,
    physics: {
        subject: "HSC Physics",
        author: "Shahjahan Tapan",
        marks: 30
    }
};
console.log(student.physics.marks);

/* Task-4
Count the number of properties.
 */
// Input:

let student2 = {
    name: 'Ariana Grande',
    age: 21,
    city: 'Gaibandha',
    isStudent: true
};
const propertyCount = Object.keys(student2).length
console.log(propertyCount);

/* Task-5 (Hard)
Loop through an object and print the key-value pairs with their types

Input: */

let myObject = {

name: 'John Doe',
age: 25,
city: 'Example City',
isStudent: true
};

for(prop in myObject){
    // console.log(prop);
    // console.log(typeof prop , ':',typeof myObject[prop]);
    console.log('key:', prop, '| value:', myObject[prop], '| type:', typeof myObject[prop]);
}
