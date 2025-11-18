//2025.11.17

let employee = {
    Name:"Aruline",
    Age:19,
    Department:"IT department",
    Address:{
        city:"Jaffna",
        zipcode:40000,

    },
    skills:[
        "AI","Personal skills","Hard ware",

    ]   
}
console.log(employee.Address.city)
console.log(employee["Address"]["zipcode"]);

//3.Destructure object to extract name and department
const {Name,Department}=employee;
console.log(name);
console.log(Department);

employee.introduce=function(){
console.log(`hi,my name is ${this.name}and I work in ${this.department}.`)
};
employee.introduce();

let intro =()=>{
    console.log(`hi,my name is ${this.name}and I work in ${this.department}.`)
};
intro()

//loop through skills arrays
employee.skills.foreach(Aruline=>console.log(Aruline))
//loop literation saija vanum

let students=[
    {Name:"Aruline",score:90},
    {Name:"Renu",score:70},
    {Name:"pooja",score:60},
    {Name:"Ajee",score:50},
];
students.forEach(Aruline=>console.log(Aruline));


//2.create new array of scores using map()
const scores =students.map(students =>students.score);
console.log(scores);

//3.filter students who scored more than 80
const topstudents=students.filter(students=>students.score)
console.log(topstudents);


