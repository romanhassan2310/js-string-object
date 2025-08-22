const school = 'D-R High School.';
console.log(school);
console.log(school.toLowerCase());
console.log(school.toUpperCase());
// console.log(school);

// uppercase :  ABC EFG
// lowercase :  abc efg
const subject = 'Chemistry';
const book = 'ChemIsTry';

if (subject.toLowerCase() === book.toLowerCase()){
    console.log('I am reading book before in the exam.');
}
else{
    console.log('I do not reading book before in the exam.');
}



const drink = 'water';
const liquid = '       water';

if (drink.trim() === liquid.trim()){
    console.log('Another name of water is life.');
}
else{
    console.log('sumuder pani khaite pari na.');
}