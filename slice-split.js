const address = 'andorkilla';
const part = address.slice(2,5); //eikane slice start hocce 2 teke 2 -> d ,, end hocce  5 -> k tai r e giye teme gese 
// output dekabe "dor"

const sentence = 'I am good and hardworking person';
console.log(sentence.split());

console.log(sentence.split('')); 
console.log(sentence.split(' ')); 

const friendStr = 'Rahim, kahim, fahim, dahim, lahim'
const friends = friendStr.split(',')
console.log(friends);    

//join 
const realFriend = [ 'Rahim','kahim','fahim','dahim','lahim' ];
console.log(realFriend.join());
// Rahim, kahim, fahim, dahim, lahim
console.log(realFriend.join("|"));
// Rahim| kahim| fahim| dahim| lahim
console.log(realFriend.join("-"));
// Rahim-kahim-fahim-dahim-lahim