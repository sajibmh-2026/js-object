const division = "Dhaka";
const country = 'bangladesh';
const district = `habiganj`;
const thana = new String ('Demra');
console.log(typeof thana);


const number = [ 10, 55 , 78, 12, 66];
console.log(number);
console.log(number.length);
console.log( number[0]) //eikane array 0 index e 10 ace tai 10 print hobe 
number [1] = 66; // eikane amra index 1 er man change kore dilam 
console.log(number); // ekon output [ 10 , 66 , 78 , 12 , 66] 10 er pore 55 cilo but change koray 66 hoye gese 



// STRING is immutable ------> NOT CHANGEBALE
// ARRAY is mutaable -------> CHANGEBALE 
const capital = 'Dha ka';
console.log( capital.length);// eikane d h a k a character ace 5 ta but ekta space takay output asbe 6......length mane koyta borno ace seita na koyta jayga nise seita count hoy 
console.log(capital[0]);// eikane capital namok string e 0 index e ki ace oita dekabe eikane "D" ace tai D dekabe ....

capital [1] = 'k';  // string immutable eta chage kora jabena 
console.log(capital);
