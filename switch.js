const prompt=require('prompt-sync')({signint:true})//setting signal interrupt: true is for the safe breaking of line with ctrl+c

let day=prompt('Enter a weekday:')
console.log(day);

switch(day){
     
    case 'Monday':console.log("This is a weekday");
    break
     case 'Tuesday':console.log("This is a weekday");
    break
     case 'Wednesday':console.log("This is a weekday");
    break
     case 'Thursday':console.log("This is a weekday");
    break
     case 'Friday':console.log("This is a weekday");
    break
     case 'Saturday':console.log("This is a weekday");
    break
     case 'Sunday':console.log("This is a Holiday!!!");
    break
    default: console.log("enter a valid day ");
    
    
}