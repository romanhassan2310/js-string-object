const mobile ={
    brand : 'Techno',
    color : 'blue',
    camera : '50mp',
    isNew: true,
    budget :{
        price : '16000 taka.',
    }
    
}
// console.log(mobile.budget['price']);
// delete mobile.brand
// console.log(mobile.brand);
// console.log(mobile)


//for of :  array.
// for in : object.
for (const prop in mobile){
    // console.log(prop)
    // console.log(mobile[prop]);
}


const keys = Object.keys(mobile);
console.log(keys);

for (const key of keys){
    console.log(key,':', mobile[key]);

}