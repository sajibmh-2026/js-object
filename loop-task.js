const student = {
    name: 'Rakib',
    age: 22,
    city: 'Dhaka',
    university: 'DU',
    cgpa: 3.75,
    isGraduated: false
};

for(property in student){
    // console.log(property);
    // console.log(property,':',student[property])
}

for(property in student){
    if(typeof student[property] === 'string'){
        console.log(property,':',student[property])
}
}

for(property in student){
    if(typeof student[property] === 'string'){
        console.log(property.toUpperCase(),':',student[property])
}
}