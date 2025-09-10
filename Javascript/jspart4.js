// for (let i=1; i<=5; i++)
//     {
//        console.log(i);
//     }
// for (let i=5; i>=1; i--)
// {
//     console.log(i);
// }
// print all odd  numbers between 1 to 1
// for (let i =1; i<=15;i++)
// {
//     if(i%2 !=0){
//         console.log(i)}
// }
// let i =1;
// while(i<=5)
// {
//     console.log(i);
//     i++;

// }
// let i=0;
// while(i<=20)
// {
//     console.log(i);
//     i++;
// }

// const favMovie ="avatar";
// let guess = prompt("guess my favorite movie");

// while((guess!= favMovie)&&(guess!="exit"))
// {
//     guess= prompt("wrong guess,please try again");
// }

// let fruits=["mango","apple","banana","litchi","orange"]
// fruits.push("pineapple");

// for (let i=0;i<fruits.length;i++)
// {
// console.log(i,fruits[i]);
// }
// Todo App Code 
let todo=[];
let req = prompt("please enter your request");
console.log(req);

while(true){
 
    if(req=="quit"){
        console.log("quitting app");
        break;
    }
  
    if(req=="list"){
        console.log("--------------------");
        for(let i=0; i<todo.length;i++) {
            console.log(i,todo[i]);
        }
        console.log("--------------------");
    }else if (req=="add"){
       let task = prompt("please enter the task you want to add");
       todo.push(task);
       console.log("task added");
    }
    else if(req=="delete")
    {
        let idx=  prompt("please enter the task index");
        todo.splice(idx,1);
        console.log("tsk deleted");
    }
    req = prompt("please enter your request");
}







































