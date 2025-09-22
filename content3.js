import { mainEvents,selectedTool,selectedColor } from "./draw.js";

const undobtn=document.getElementById('undo')
const yesBtn=document.getElementById('yes')

// main eventListeners
mainEvents()

//drawing app
let isdrawing=false
let previousX,previousY,snapshot
let brushWidth=5
let history=[]


const canvas=document.getElementById('canvas')
const ctx = canvas.getContext("2d", { willReadFrequently: true });
const colorFiller=document.getElementById('color-filler')



window.addEventListener('load',()=>{
    // get display size in CSS pixels
    const width  = canvas.offsetWidth;
    const height = canvas.offsetHeight;

    // set actual pixel size of canvas
    canvas.width  = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;

    // scale drawing so 1 unit = 1 CSS pixel
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    //setting whole canvas background to white so the downloaded img background will be white
    ctx.fillStyle='#ffffff'
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle=selectedColor

})


const saveState=()=>{
  history.push(ctx.getImageData(0, 0, canvas.width, canvas.height))
}
const undo=()=>{
  if(history.length>0){
     let prevState=history.pop()
     ctx.putImageData(prevState,0,0)
  }
}
const startDrawing=(e)=>{
 isdrawing=true
 const condition1= document.querySelector('.icons').querySelector('.on').id=='shape'||document.querySelector('.icons').querySelector('.on').id=='brush'
 const condition2=document.querySelector('.icons').querySelector('.on').id=='eraser'
 previousX=e.offsetX
 previousY=e.offsetY
 ctx.beginPath()
//only on shape and brush section
if(condition1){
brushWidth=document.getElementById('pen-width').value
 ctx.lineWidth=brushWidth
 ctx.strokeStyle=selectedColor
 ctx.fillStyle=selectedColor
}
 if(condition2){
  brushWidth=document.getElementById('wpen-width').value
  ctx.lineWidth=brushWidth
  ctx.strokeStyle='#ffffff'
 }
 //
 snapshot=ctx.getImageData(0,0,canvas.width,canvas.height)
}

const draw=(e)=>{
if(!isdrawing)return;
ctx.putImageData(snapshot,0,0);
if(selectedTool=='brush'||selectedTool=='eraser'){
canvas.style.cursor="auto"
ctx.lineTo(e.offsetX,e.offsetY)
ctx.stroke()

}

else if(selectedTool=='shape'){
const shape= document.querySelector('.selected-image').querySelector('.selected')
canvas.style.cursor="move"
if(shape.classList.contains('circle')){
  drawCircle(e)
}

else if(shape.classList.contains('rectangle')){
  drawRectangle(e)
}

else if(shape.classList.contains('triangle')){
  drawTriangle(e) 
}

else if(shape.classList.contains('heart')){
  drawHeart(e)  
}

else if(shape.classList.contains('star')){
  drawStar(e)
}


}

}

const stopDrawing=()=>{
 isdrawing=false
 saveState()
}

const saveCanva=()=>{
  const condition= document.querySelector('.icons').querySelector('.on').id=='newCanvas';
  const link=document.createElement('a')
  link.download=`${Date.now()}.jpg`
  link.href= canvas.toDataURL()
  link.click()
  if(condition){
    ctx.clearRect(0,0,canvas.width,canvas.height)
    //setting whole canvas background to white so the downloaded img background will be white
    ctx.fillStyle='#ffffff'
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle=selectedColor
  }

  document.querySelector('.pop-up').classList.add('hidden')
  
}



// drawing event
canvas.addEventListener("pointerdown", startDrawing);
canvas.addEventListener("pointermove", draw);
canvas.addEventListener("pointerup", stopDrawing);
//undo fonctionality
undobtn.addEventListener('click',undo)
undobtn.addEventListener('touchstart',(e)=>{
  e.preventDefault()
  undo()
},{passive:false})


//draw shape
const drawCircle=(e)=>{
    ctx.beginPath()
    let radius=Math.sqrt( Math.pow((previousX-e.offsetX),2) + Math.pow((previousY-e.offsetY),2) )
    ctx.arc(previousX, previousY, radius, 0, 2*Math.PI)
    colorFiller.checked?ctx.fill():ctx.stroke();
}

const drawRectangle=(e)=>{
    ctx.beginPath()
    colorFiller.checked?ctx.fillRect(e.offsetX,e.offsetY,previousX-e.offsetX,previousY-e.offsetY):ctx.strokeRect(e.offsetX,e.offsetY,previousX-e.offsetX,previousY-e.offsetY)

}

const drawTriangle=(e)=>{
    ctx.beginPath()
    ctx.moveTo(previousX,previousY)
    ctx.lineTo(e.offsetX,e.offsetY)
    ctx.lineTo(previousX*2-e.offsetX,e.offsetY)
    ctx.closePath()
    colorFiller.checked?ctx.fill():ctx.stroke();
    
}

const drawHeart=(e)=>{
    let size=e.offsetX-previousX
    ctx.beginPath();
    ctx.moveTo(previousX, previousY - size / 2);
    ctx.bezierCurveTo(previousX + size/2, previousY - size, previousX + size, previousY, previousX, previousY + size);
    ctx.bezierCurveTo(previousX - size, previousY, previousX - size/2, previousY - size, previousX, previousY - size/2);
    ctx.closePath();
  
    colorFiller.checked?ctx.fill():ctx.stroke();
    
}

const drawStar=(e)=>{
  ctx.beginPath();
  for (let i = 0; i < 5 * 2; i++) {
    let angle = (i * Math.PI) / 5 - Math.PI / 2;
    let r = (i % 2 === 0) ? (e.offsetX-previousX) : (e.offsetX-previousX)/2;
    let px = previousX + r * Math.cos(angle);
    let py = previousY + r * Math.sin(angle);
    (i === 0) ? ctx.moveTo(px, py) : ctx.lineTo(px, py);}
    ctx.closePath();
    colorFiller.checked?ctx.fill():ctx.stroke();
}

// save drawing on Desktop
yesBtn.addEventListener('click',saveCanva)

// save drawing on Mobile
yesBtn.addEventListener('touchstart',(e)=>{
   e.preventDefault()
   saveCanva()
},{passive:false})

//canvas background

