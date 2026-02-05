const school = 'RAJ UK uttara high school';
console.log(school);
console.log(school.toLowerCase()); // ekon string e jai takuk sob small letter hoye jave 
//output asbe ------> raj uk uttara high school
console.log(school.toUpperCase()); // lower case er ulta kaj tai ekane hobe ...




const subject = 'Chemistry';
const book = 'chemistry';

if ( subject === book){
    console.log('I am reading book'); // ei condition ta mitte hoye jabe karon subject er chemistry c capital letter / book er chemistry small letter 
}
else{
    console.log('hudai hudai pista ultai ultai bose takbo');
}




const subject = 'Chemistry';
const book = 'cheMistry';

if ( subject.toLowerCase() === book.toLowerCase()){
    console.log('I am reading book'); // ekon eita sotti hobe karon toLowerCase deyay duita eki hoye gese ...
}
else{
    console.log('hudai hudai pista ultai ultai bose takbo');
}




const drink = 'water';
const liquid = '  water '
if ( drink === liquid){
    console.log('pani er opor nam jibon'); // eita o mittta hoye jabe karon drink ar liquid 2 ta same vabe lika na tai space takay eta count hobena 
}
else{
    console.log( 'somudrer pani kaite parina');

}