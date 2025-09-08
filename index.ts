let a: number=5;
let b: number=10;
//console.log(`The sum is: ${a=b}`);

let x: number | string = 100;
x="Now string";
//console.log(`${x}`);

let y: any=50;
y="now string";
y= 40;
y= false;
//console.log(`${y}`);

let z= y as number;
z=200;
console.log(`${z}`);

let obj={
    name:"chandu",
    role:"fresher",
    exp:1
}
console.log(obj.name);
console.log(obj);