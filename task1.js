// w.a.p to print 'FIZZ' when a number is divisible by 3. 'BUZZ' if number is divisible by 5 and 'FIZZBUZZ' if number is divisible by 15.

let a=30
if(a%15==0){
    console.log('FIZZBUZZ');
    
}
else if(a%3==0){
    console.log('FIZZ');
    
}
else if(a%5==0){
    console.log('BUZZ');
    }


//w.a.p to find second largest number among 3 numbers and display them in any sorted order.
let a=10
let b=12
let c=14
if(a>b && a>c){
    if(b>c){
    console.log('b');
    console.log('sorted order is a,b,c' );
}
else{
    console.log('c');
    console.log('sorted order is a,c,b' );
}
}
else if(b>c){
    if(a>c){
        console.log('a');
            console.log('sorted order is b,a,c' );   
    }
    else{
        console.log('c');
            console.log('sorted order is b,c,a' );

        
    }
}
else{
if(a>b){
    console.log();
    
}
}
