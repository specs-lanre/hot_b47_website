console.log("connected !")


function pic1(){
	console.log("pic1 running ...")
	u=document.getElementById("imagx")
	u.src="images/s2.jpg"
}

function pic2(){
	console.log("pic2 running ...")
	u=document.getElementById("imagx")
	u.src="images/s3.jpg"
}


function pic3(){
	console.log("pi3 running ...")
	u=document.getElementById("imagx")
	u.src="images/3.jpg"
}

function pic4(){
	console.log("pic4 running ...")
	u=document.getElementById("imagx")
	u.src="http://127.0.0.1:8000/media/products/Screenshot_2025-07-31_164915.png"
}




function picx(){
	console.log("picx running ...")
	u=document.getElementById("imagx")
	u.src="images/bck1.jpeg"
}



//let x = setInterval(picx,2000)

function big_daddy(){
	console.log("big dady  running ...")
	let x1 = setTimeout(pic1,2000)
    let x2 = setTimeout(pic2,5000)
    let x3 = setTimeout(pic3,9000)
    let x4 = setTimeout(pic4,12000)
    let x5 = setTimeout(picx,16000)
	
}

let x = setInterval(big_daddy,18000)