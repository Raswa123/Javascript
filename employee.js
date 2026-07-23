let employee=[
    [1000,"Akhil","Analyst","Kochi",15000,3],
    [1001,"Neel","Developer","Kochi",16000,2],
    [1002,"Max","Tester","Kochi",25000,3],
    [1003,"Maxwell","QA","Kochi",50000,3],
    [1004,"Vyom","QA","Kochi",45000,3],
    [1005,"Lysha","Developer","Kochi",35000,3],
    [1006,"Ahan","Tester","Kochi",20000,3],
    [1007,"Nishan","QA","Kochi",50000,3],
    [1008,"Shyam","Developer","Kochi",35000,3]
]
//1.print all employee names
console.log(`------employee names-------`);

for(let emp of employee)  {
    console.log(emp[1]);
    
}      

// 2. print total number of employees   
console.log(`------total number-------`);

console.log(`total number of employees:${employee.length}`);
//3. print developer employee names  
console.log(`-----Developer employees-----`);

for(let emp of employee){
    if(emp[2]=="Developer"){
        console.log(emp[1]);
        
    }
}
//4. print details of employee laisha
console.log(`-----details of lysha-----`);

for(let emp of employee){
if(emp[1]=="Lysha"){
    console.log(emp);
    
}
}
//5. display employee name and salary based on their salary descending order
console.log("----employee name and salary in descending order----");
employee.sort((emp1,emp2)=>emp2[4]-emp1[4])
for(let emp of employee){
    console.log(emp[1],emp[4]);
   
}
//6. employee name and experience based on experience ascending order
console.log("----employee name and experience in ascending order----");
employee.sort((emp1,emp2)=>emp1[5]-emp2[5])
for(let emp of employee){
    console.log(emp[1],emp[5]);
   
}
//7. employee with minimum salary
console.log("----employee with min. salary----");
let min=employee[0]

for(let emp of employee){
    if(emp[4]<min[4]){
        min=emp
    }


}
console.log(`Employee:${min[1]}`);
console.log(`Salary:${min[4]}`);

//8. employee with maximum salary
console.log("----employee with max. salary----");
let max=employee[0][4]

for(let emp of employee){
    if(emp[4]>max){
        max=emp[4]
    }


}
for(let emp of employee){
    if(emp[4]==max){
        console.log(emp[1]);
        
    }
}
console.log(`Salary:${max}`);
//total sum of employee salary
console.log(`----sum of salary-----`);
let sum=0

for(let emp of employee){
    sum+=emp[4]
}
console.log(`Total sum of employee salary is:${sum}`);
