function printPoem(){
    console.log("Twinkel Twinkle little star  ");
    console.log("how I wonder what you are ");

}
printPoem();
function dice(){
   let rand = Math.floor(Math.random()*6)+1;
   console.log(rand);
}
dice();

// function with arguments 
function sum(a,b)
{
    console.log(a+b);

}
sum(10,9);

//Create a function that gives us the average of 3 numbers
function avg(a,b,c)
{
    average=(a+b+c)/3;
    console.log(average);
}
avg(2,4,6);

// Create a funation that prints the multiplication table of a number
function table(n)
{  
    for(i=n;i<=n*10;i+=n)
    {
        console.log(i);
    }

   
}
table(2);
//create a function that will return the value from 1 to n
function getsum(n)
{
let sum =0;
for(let i=1;i<=n; i++)
    {
   sum =sum+i;
}
return sum;
}
finalsum= getsum(10);
console.log(finalsum);

// create a function that returns the concatenation of all strings in array

let str=["hi","hello","Bye","!"];
function concat(str){
  let add;
  for(let i=0;i<str.length; i++){
 add += str[i];}
return add;
}
console.log(concat(str));