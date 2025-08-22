const college ={
    name: 'Royel Media College',
    class: ['11', '12'],
    events: ['Science Fair','21 February', '16 December'],
    unique:{
        color: 'blue',
        result: {
            GPA: 5,
            merit: "Top",
  
        }

    }

}
// console.log(college.name)
college.unique.result.merit='top top top most result.';
console.log(college.unique.result.merit);
college.events[2]= '16 December Independent Day.';
console.log(college.events[2])
delete college.class;
console.log(college);