const person = {
    name: 'sodor uddin',
    age : 21,
    profession : 'devloper',
    salary : 2500,
    married : true,
    'fav places':['bandarban', 'saintmartin', 'kua kata']
}
// console.log(person);
console.log(person.married); //true
console.log(person.profession); //devloper
const income = person.salary;
console.log(income); //2500



//Bracket Notation
//Third bracket diye access kora 
console.log(person ['age']);
const boyos = person ['age']
console.log(boyos);
console.log(person['fav places'])

const keyName = 'profession';
console.log(person[keyName]);