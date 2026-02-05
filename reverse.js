const sentence = "I am learning web dev.";
const result = ".ved bew gninrael ma I";


let reverse = ''
for( letter of sentence){
    // console.log(letter);
    reverse = letter + reverse;
}
console.log(reverse); //.ved bew gninrael ma I

let rev = ''
for (let i = 0; i < sentence.length ; i++){
    // console.log(i);
    // console.log(sentence[i]);
    const letter = sentence[i];
    rev = letter + rev ;
}
console.log(rev);

//shortcut
const reversed = sentence.split('').reverse().join('');
console.log(reversed);