class Person{
    name:string;
    age:number;
    constructor(name:string,age:number){
        this.name=name;
        this.age=age;
    }
    introduce():void{
        console.log()
    }
}

class Student extends Person{
    studentId:number;
    constructor(name:string,age:number,studentId:number){
      super(name,age);
      this.studentId=studentId;  
    }
    study():void{
        console.log(`Student ${this.name} is studying.`);
    }

}