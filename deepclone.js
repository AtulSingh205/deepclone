let obj ={
    name: "Atul",
    age:26,
    address:{
        city:"Ballia"
    },
}
let obj2 = JSON.parse(JSON.stringify(obj))
console.log(obj2)