function add(a: number, b: number): number {
    return a+b;
}
    let result=add(5,10);
    console.log(`${result}`);

let substract: (a:number, b:number)=>number;
substract = (a,b)=>a-b;

 console.log(`${substract(5,4)}`);


  //arrow func
 let multiply= (a: number, b: number): number => a*b;
  console.log(`${multiply(5,4)}`);


  //optional and default parameters
  function greet(name: string, greeting?: string): string{
    return `${greeting ? greeting : "Hello"}, ${name}`;
  }
  console.log(greet("Chandu"));
  console.log("Chandu", "GM");

  //generics-- flexible way to use reusable components

  function myFunc<T>(arg: T): T{
    return arg;
  }
  let r=myFunc<number>(100);
  console.log(`${r}`);

    let r1=myFunc<string>("hi");
  console.log(`${r1}`);

   let r2 = myFunc<boolean>(true);
   console.log(`Generic Function Result: ${r2}`);

   let emp: {name:string, exp?: number}={
    name:"chandu",
    exp:3
   }
   console.log(emp);