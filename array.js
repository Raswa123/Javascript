let weekDay=["monday","tuesday","wednesday"]
console.log(typeof weekDay);
console.log(weekDay[1]);//access a specific data in arr
console.log(weekDay.length);//to get count of datas in array.
console.log(weekDay[weekDay.length-1]);//to get last element of array
console.log(weekDay);//to display all elements as array

// to access array datas:
//for 
for(let i=0;i<weekDay.length;i++){
    console.log(weekDay[i]);
    
}
console.log("-------------");

//for of
for(let day of weekDay){
    console.log(day);
    
}

//for in: to get index value
for(let i in weekDay){
    console.log(i);
    
}
//to access corresponding values in index
for(let i in weekDay){
    console.log(weekDay[i]);
    
}
//to add another data
weekDay[2]="Thursday"//removes the data already in the index position
console.log(weekDay);
//add to last of array
weekDay.push("Thursday","Saturday")
console.log(weekDay);
//add to start of array
weekDay.unshift("Sunday")
console.log(weekDay);
//to remove last element
weekDay.pop()
console.log(weekDay);
//to remove first element
weekDay.shift()
console.log(weekDay);






