// 3.grade system

const prompt=require('prompt-sync')({signint:true})
let mark=prompt('enter your marks:')

if(mark>=90 && mark<=100){
    console.log("your grade is A");
    
}
else if(mark>=80 && mark<=89){
    console.log("your grade is B");

}
else if(mark>=70 && mark<=79){
    console.log("your grade is C");

}
else if(mark>=60 && mark<=69){
    console.log("your grade is D");

}
else if(mark<60){
    console.log("your grade is F");

}
else{
    console.log("Enter a valid mark");
    
}