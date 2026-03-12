const obj= {
    name:"Anmol",
    age:24,
    height:"5 3",
    weight:60
}

const obj1= {
    name:"Anmol",
    age:"24",
    height:"5 3",
    weight:"60"
}

// console.log(obj===obj1)

function deepEqual(obj1,obj2){
    if(obj1===obj2)return true;
    
    const keys1= Object.keys(obj1)
    
    const keys2= Object.keys(obj2)
    
    if(keys1.length !== keys2.length)return false;
    
    for(let key in obj1){
        if(!deepEqual(obj1[key], obj2[key]))return false
    }
    
return true;
}

console.log(deepEqual(obj,obj1))

