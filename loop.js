const mobile = {
    brand : 'sumsung',
    price : 26000,
    color : 'black',
    camera : '12mp',
    isNew : true

}
// for of : array
// for in : object 

for (const prop in mobile){
    // console.log(prop);
 /* 
brand
price
color
camera
isNew
 */ 
//    console.log(mobile[prop])
//  brand
// sumsung
// price
// 26000
// color
// black
// camera
// 12mp
// isNew
// true

}

const keys = Object.keys(mobile);
console.log(keys); //[ 'brand', 'price', 'color', 'camera', 'isNew' ]
for(const key of keys){
    console.log(key)
}




const student = {
    name: 'Rakib',
    age: 22,
    city: 'Dhaka',
    university: 'DU',
    cgpa: 3.75,
    isGraduated: false
};

for(property in student){
    console.log(property);
}