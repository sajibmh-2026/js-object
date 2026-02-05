const person = {
    name: 'sodor uddin',
    age : 21,
    profession : 'devloper',
    salary : 25000,
    married : true,
    'fav places':['bandarban', 'saintmartin', 'kua kata']
}



person.salary = 30000; // salary update 25000 to 30000
person[ 'age'] = 26; // age 21 to 26
person['fav places'] = ['maldives', 'swizerland'];
// console.log(person); 

const propName = 'profession';
person[propName] = 'devops';
console.log(person);