// loop through an object and print the key-value paris with their types
// input:
let myObject = {
    name: ' John Deo',
    age : 25,
    city : 'New York.',
    isStudent : true,
}
for (let key in myObject){
    console.log('key:', key, '| typeof :', typeof myObject[key]);

}

// output:
/*
key : name | type : string
key : age  | type : number
key : city | type : string
key : isStudent | type : boolean
*/