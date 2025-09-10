//DATA TYPES

// JS objects

//creating  an object
var p1 = { name:"Jamiu Adeleke" }; // object literal syntax 

var p2 = new Object(); // Object() constructor function
p2.name ="Jamiu Adeleke"; // property

var user = {
 firstName: "Jamiu ",
 lastName: "Adeleke", 
age: 15, 
getFullName: function () 
{ return this.firstName + ' ' + this.lastName } 

}; 

console.log(user['firstName'])
console.log(user.lastName)
console.log(user.getFullName() )

for(x in user){
console.log(x)	
}

console.log(user.skill)
if (user.hasOwnProperty("skill")){
	console.log(user.skill)
}
else
{
	console.log("no property named skill")
}




//ARRAYS
let fruits1 = ["Apple", "Orange", "Plum"];
let fruits2 = new Array("Apple", "Orange", "Plum","bannana");

console.log( fruits1[0] ); // Apple
console.log( fruits1[1] ); // Orange
console.log( fruits1[2] ); 
//loops

ttl=fruits1.length
j=0
j2=0
while(j<ttl){
	
console.log("+++++++",j,fruits1[j]); 	
j=j+1 //j++	
}



//do while loop
do {	
console.log("+++++++",j,fruits1[j]); 	
j2=j2+1 //j++	
}
while(j2<ttl)



for(let j3=0;j3<ttl;j3++){
	
console.log("+++++++",j,fruits1[j]); 	

}




function Check(x){
	return x.indexOf("A")
}


//result= fruits1.every(Check(x))
//console.log(result)
for(x in fruits1){
	console.log(fruits1[x])	
result= fruits1[x].indexOf("A")
console.log(result)	
	
}

//=============
const names = ["Yele", "Onome", "Ayo", "Bello"];

let text = names.toString();
console.log(text)

///function

function addit1(p1, p2) {	
	    let result= p1 + p2;
        return result
}
console.log(addit1(10,45))

function addit2() {
let p1=document.getElementById('value1').value	
 p1=parseFloat(p1)
let p2=document.getElementById('value2').value	
p2=parseFloat(p2)	
let result= p1 + p2;
	u=document.getElementById('rdsplay')
	u.innerHTML=`${p1} + ${p2} = ${result}`
}

function minus() {
let p1=document.getElementById('value1').value	
 p1=parseFloat(p1)
let p2=document.getElementById('value2').value	
p2=parseFloat(p2)	
let result= p1- p2;
	u=document.getElementById('rdsplay')
	u.innerHTML=`${p1} - ${p2} = ${result}`
}


let arfx=(a,b) => a+b
arfx(20,66)