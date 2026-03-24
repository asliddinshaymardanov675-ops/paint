const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 800;
canvas.height = 500;

let drawing = false;
let tool = "brush";
let color = "black";
let brushWidth = 5;
let startX,startY;
let selectedShape = null;

const sizeSlider = document.getElementById("sizeSlider");
const fillColor = document.getElementById("fillColor");

sizeSlider.oninput = ()=>{
brushWidth = sizeSlider.value;
};

document.getElementById("brush").onclick = ()=>{
tool="brush";
};

document.getElementById("eraser").onclick = ()=>{
tool="eraser";
};

document.querySelectorAll("input[name='shape']").forEach(r=>{
r.addEventListener("change",(e)=>{
tool="shape";
selectedShape=e.target.value;
});
});

document.querySelectorAll(".color").forEach(c=>{
c.addEventListener("click",()=>{
color=c.style.background;
});
});


canvas.addEventListener("mousedown",(e)=>{

drawing=true;
startX=e.offsetX;
startY=e.offsetY;

ctx.beginPath();
ctx.moveTo(startX,startY);

});

canvas.addEventListener("mousemove",(e)=>{

if(!drawing) return;

if(tool==="brush"){

ctx.strokeStyle=color;
ctx.lineWidth=brushWidth;

ctx.lineTo(e.offsetX,e.offsetY);
ctx.stroke();

}

if(tool==="eraser"){

ctx.strokeStyle="#e9e9e9";
ctx.lineWidth=brushWidth;

ctx.lineTo(e.offsetX,e.offsetY);
ctx.stroke();

}

});

canvas.addEventListener("mouseup",(e)=>{

drawing=false;

if(tool==="shape"){

let width=e.offsetX-startX;
let height=e.offsetY-startY;

ctx.strokeStyle=color;
ctx.fillStyle=color;
ctx.lineWidth=brushWidth;

if(selectedShape==="rectangle"){

if(fillColor.checked){
ctx.fillRect(startX,startY,width,height);
}else{
ctx.strokeRect(startX,startY,width,height);
}

}

if(selectedShape==="circle"){

let radius=Math.sqrt(width*width+height*height);

ctx.beginPath();
ctx.arc(startX,startY,radius,0,Math.PI*2);

fillColor.checked?ctx.fill():ctx.stroke();

}

if(selectedShape==="triangle"){

ctx.beginPath();
ctx.moveTo(startX,startY);
ctx.lineTo(startX+width,startY+height);
ctx.lineTo(startX-width,startY+height);
ctx.closePath();

fillColor.checked?ctx.fill():ctx.stroke();

}

}

});

document.getElementById("clearCanvas").onclick=()=>{
ctx.clearRect(0,0,canvas.width,canvas.height);
};

document.getElementById("saveImg").onclick=()=>{

let link=document.createElement("a");

link.download="drawing.png";
link.href=canvas.toDataURL();

link.click();

};