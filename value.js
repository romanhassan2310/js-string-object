const person = {
    name: 'Roman Hassan',
    age: 21,
    profession: 'Developer & Student',
    salary: 25000,
    married: false,
    'fav places': ['bandorban', 'saintmartin', 'kuakata'],
}

person.salary=30000;
person['age'] = 25;
person['fav places'] =['Cox bazar','Nepal','Sundorban'];

console.log(person);

const propName = 'profession';
person[propName]= 'devs';
console.log(person[propName]);