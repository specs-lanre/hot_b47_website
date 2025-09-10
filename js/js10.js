//DATA TYPES


var name="mr Tunde Nicholas"
console.log(name.length)

var sales=2500
console.log(sales.toLocaleString() ) 

var txt = "the quick brown fox !"
var txt2 = "jake"

var x = txt.charAt(5)
console.log(x)
var x = txt2.charAt(2)
console.log(x)

//concatenation
var string1="Welcome to class" ;
var string2="WebDesign" ;

 var x = string1.concat(string2)


//search a string for a substring
var string="Welcome to class" ;
var x = string.search("class")
console.log(x)

console.log("xter at position 2 : ",txt2[2])
console.log("xter at position 1 : ",txt2[1])

txt2[1]="ZZ"

var somestring="learnJavascript@Hiitplc.com"
substr="plc"
result = somestring.indexOf(substr,2)
console.log("found at : ",result)

//includes
pos=0
result= somestring.includes(substr, pos)
console.log("found at : ",result)


//regular expression


var stx = "App Widget withid.The Widget is used ."

result = stx.includes("Widget"); 
console.log("***found at : ",result)

result = stx.includes("widget"); 
console.log("***found at : ",result)

//define a pattern
let dpat1 = /widget/ig
let  dpat2 = new RegExp('welcome');

//using th test method
result =dpat1.test(stx)
console.log("1***==> : ",result)

//using the match method

result =stx.match(dpat1)
console.log("2***==> : ",result)


