const college = {
    name : 'vnc',
    class : ['11', '12'],
    events : ['science fair' , 'bijoy dibos', '21 feb'],
    unique: {
        color: 'blue',
        result: {
            gpa: 5,
            merrit : 'top',
        }

    }

}   
    college.unique.result.merrit ='top top most'
    console.log(college.unique) //{ color: 'blue' }
    console.log(college.unique.color) // blue
    college.unique.result.merrit ='top top most'
    console.log(college.unique.result.merrit) //top //top top most
    college.events[1]= '16 december'
    console.log(college.events[1]) //bijoy dibos //16 december

   delete college.class;
   console.log(college);
