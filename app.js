// // Q NO # 01:

// let Name = prompt("Enter Your Name?")
// let FName = prompt("Enter Your Father Name?")
// let rollN = prompt("Enter Your Roll Number ?")
// let sub1 = +prompt("enter your marks in english?")
// let sub2 = +prompt("enter your marks in urdu?")
// let sub3 = +prompt("enter your marks in maths?")
// const obtM = sub1 + sub2 + sub3 ;
// const  totalM = 300 ;
// const per = ( obtM / totalM ) * 100 ;
// let Grade ;


//  if ( isNaN(sub3) || isNaN(sub2) || isNaN(sub1) || (sub1 == "" || sub2 == "" || sub3 == "")){
//     alert("Invalid!")
// }
//   else if ((sub1 < 0 || sub2 < 0 || sub3 < 0) || (sub1 > 100 || sub2 > 100 || sub3 > 100 )){
//     alert("Please enter marks b/w 1 to 100 ! ")
// } else {
//     if (per >=80 && per <= 100){
//         Grade = "A+"
//     } 
//     else if (per >= 60 && per < 80){
//         Grade =  "A";
//     } 
//     else if (per >=40 && per < 60){
//     Grade = "B" ;
//     } else {
//         Grade = "Fail"
//     }
// }
// document.write(

//     `<h1>Marks Sheet :- </h1>

//         Name : ${Name}  <br>
//         S / O : ${FName}  <br>
//         Roll Number : ${rollN}  <br>
//         Total Mraks : ${totalM} <br>
//         Obtained Mraks : ${obtM} <br>
//         Grade : ${Grade}   <br>
//         Percentage : ${per.toFixed(2)}%</h3>

//     `

// )



// Q No # 03:

// let arr = [1,2,3,4,5]
// let left = 0 ;
// let right = arr.length-1 ;

// while (left < right){

//     let fval = arr[left]
//      arr[left] = arr[right ]
//      arr[right] = fval

//      left++
//      right--

// }
// console.log(arr);


// let arr = [1, 2, 3, 4, 5, 6]
// let left = 0;
// let right = arr.length - 1;
// for (let i = left; left < right; (left++, right--)) {
//     let cd = arr[right]; // 5
//     arr[right] = arr[left]
//     arr[left] = cd;
// }
// console.log(arr);

// Q No # 04:

// let arr1 = [1,2,3,4]
// let arr2 = [5,7,8]
// for(let i = 0; i < arr2.length; i++){
//     arr1.push(arr2[i])
// }
// console.log(arr1);



// Qno # 05:

// let word = "hello world war huzaifa".split(" ")
// let  res = "";
// console.log(word);
// for (let i = word.length-1; i >= 0; i--){
//     console.log(word[i]);
//     res += word[ i ] + " " ;
// }
// console.log(res);



// Qno # 06 : 

// if (userName == "ali"){
//     alert("correct username! ✅")
// }

// var userName = prompt("enter your name?")  

// if (user == "ali"){
//     alert("correct username! ✅")
// }

// const user = prompt("enter your name?")

// if (userN == "ali"){
//     alert("correct username! ✅")
// }

// let userN = prompt("enter your name?")


// Q no # 07:

// console.log(num);
// var num = 1; // output = Undefined kyu ke var per hoisting hoti he lekin is ki by default value undefine hoti hai..

// console.log(num1);
// let num1 = 2;  // output = Reference error kyu ke let per bhi hoisting hoti he lekin temporal dead me rehta hai  temporal dead zone variable initialize karne se pehle use nhi ka sakte ...

// console.log(num2);
// const num2 = 3;  // output wahi let ki tarah  reference error kyu ke ye hoist TDZ me rehta hai ...

// let res = hello("Hello")
// console.log(res);
// function hello(greet){
//    return greet
// }   // function declaration completely hoisting hoti hai function ko banane se pehle call kar sakte hai ...


// Q No # 02:

// let arr = [1,2,3,4,5,6]
// let red = arr.reduce(function (a,b){
//     return a+b ;
// },0)
// console.log(red)
// ;

// function red(arr , call , initial){

//     let accum ;
//     let firstInd ;

//     if (initial !== undefined){

//         accum = initial ;
//         firstInd = 0 ; 

//     } else{

//         accum = arr[0]
//         firstInd = 1 ;

//     }

//     for ( let i = firstInd ; i < arr .length; i++){
//         accum = call(accum , arr[i])
//     }

//     return accum ; 

// }
// let ans = red([1,2,3,4,5] , (acc , curr)=> acc + curr )
// console.log(ans)


// Q no # 08 :
// function email(userName , orderId , productName , emailType){

//     let type = emailType.toLowerCase().trim()

// if (isNaN(orderId)){
//     alert("Please enter Valid Order id !")
// } else{

//     if (type == "welcome"){
//         document.write(
//             `<b>Hello ${userName} <br>
//              Thanks for joining us ! </b>
//         `)
//     } else if (type == "confirmation"){
//          document.write(
//             `<b>Hello ${userName} Your order ID is ${orderId}  <br>
//             and Your Product is ${productName} <br> and  Your Order  
//             is Confirmed!
//            </b>
//         `)
//     } else {
//         alert("Invalid email type!")
//     }
// }
// }
// email(prompt("Enter Your user name !") , prompt("Enter Your order Id !") , prompt("Enter your Product Name!") , prompt("Enter Your product type welcome or confirmation!"))


// Q no # 09:

// function email(name){
 
//     for (let i = 1; i <= 10000; i++){
//         console.log(` ${i} Hello ${name} how are You! `);;
//     }

// }
// email("huzaifa")


