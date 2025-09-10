let studentName: string ="Alice";
let age: number=20;
let enrolled:boolean=true;
let courseNames:string[]=["Maths", "Science"];

function getStudentInfo(name:string, age:number, enrolled:boolean):string{
    return `Student ${studentName} is ${age} years old. Enrolled: ${enrolled}`;
}