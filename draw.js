export let selectedTool='brush'
export let selectedColor='#000000'
export const mainEvents=()=>{
const popUp=document.querySelector('.pop-up')
const canvas=document.getElementById('canvas')
const shape=document.getElementById('shape')
const brush=document.getElementById('brush')
const color=document.getElementById('color')
const undo=document.getElementById('undo')
const eraser=document.getElementById('eraser')
const newCanvas=document.getElementById('newCanvas')
const save=document.getElementById('save')
const colorFiller=document.getElementById('color-filler')
const fillStatus=document.getElementById('fill-status')
const noBtn=document.getElementById('no')
const colorPickerContainer=document.querySelector('.color-picker-container')
const shapeContainer=document.querySelector('.shape-container')
const pencilContainer=document.querySelector('.pencil-container')
const eraserContainer=document.querySelector('.eraser-container')
const saveContainer=document.querySelector('.save-container')
const selectedImage=document.querySelector('.selected-image')
const shapeOptions=document.querySelector('.shape-options')
const penWidth=document.getElementById('pen-width')
const wpenWidth=document.getElementById('wpen-width')
const pen=document.getElementById('pen')
const wpen=document.getElementById('wpen')
const colorOptions=document.querySelector('.palette').querySelectorAll('.color')
const ctx = canvas.getContext("2d", { willReadFrequently: true });
let pressTimer

document.addEventListener('DOMContentLoaded', () => {
    // The main function to initialize Tippy.js
    tippy('[data-tippy-content]','[data-tippy-theme]','[data-tippy-animation]','[data-tippy-placement]', {
    allowHTML: true, // Needed for HTML content
 });});

 const hidePopUp=(e)=>{
    popUp.classList.add('hidden')
}

const showContent=(e)=>{
    if(e.target===color){
      colorPickerContainer.classList.remove('hidden')
      shapeContainer.classList.add('hidden')
      pencilContainer.classList.add('hidden')
      eraserContainer.classList.add('hidden')
      saveContainer.classList.add('hidden')
     }
    else if(e.target===shape){
      shapeContainer.classList.remove('hidden')
      colorPickerContainer.classList.add('hidden')
      pencilContainer.classList.add('hidden')
      eraserContainer.classList.add('hidden')
      saveContainer.classList.add('hidden')
     }
    else if(e.target===brush){
      pencilContainer.classList.remove('hidden')
      colorPickerContainer.classList.add('hidden')
      shapeContainer.classList.add('hidden')
      eraserContainer.classList.add('hidden')
      saveContainer.classList.add('hidden')
     }

    else if(e.target===eraser){
      eraserContainer.classList.remove('hidden')
      pencilContainer.classList.add('hidden')
      colorPickerContainer.classList.add('hidden')
      shapeContainer.classList.add('hidden')
      saveContainer.classList.add('hidden')
    }
    else if(e.target===save||e.target===newCanvas){
      saveContainer.classList.remove('hidden')
      colorPickerContainer.classList.add('hidden')
      shapeContainer.classList.add('hidden')
      pencilContainer.classList.add('hidden')
      eraserContainer.classList.add('hidden')
    }
    else{
    colorPickerContainer.classList.add('hidden')
    shapeContainer.classList.add('hidden')
    pencilContainer.classList.add('hidden')
    eraserContainer.classList.add('hidden')
    saveContainer.classList.add('hidden')
    }
}

document.querySelector('.icons').querySelectorAll('i').forEach((icon)=>{
icon.addEventListener('pointerover',(e)=>{
    if(icon==undo)return;
    icon.addEventListener('pointerout',hidePopUp)
    popUp.classList.remove('hidden')
    showContent(e)
    if(icon==save||icon==newCanvas){
      saveContainer.querySelector('.canvas-copy').remove()
      const copy=new Image()
      copy.classList.add('canvas-copy')
      copy.src=canvas.toDataURL()
      saveContainer.prepend(copy)
    }

})
icon.addEventListener('pointerout',hidePopUp)

// Desktop
icon.addEventListener('click',(e)=>{
document.querySelector('.icons').querySelector('.on')?.classList.remove('on')
icon.classList.add('on')
selectedTool=icon.id
if(icon==undo)return;
popUp.classList.remove('hidden')
showContent(e)
icon.removeEventListener('pointerout',hidePopUp)

})

//Mobile

icon.addEventListener('touchstart',(e)=>{
e.preventDefault()
document.querySelector('.icons').querySelector('.on')?.classList.remove('on')
icon.classList.add('on')
selectedTool=icon.id
if(icon==undo)return;
popUp.classList.remove('hidden')
showContent(e)
icon.removeEventListener('pointerout',hidePopUp)

},{passive:false})


})

// Desktop
canvas.addEventListener('click',()=>{
  popUp.classList.add('hidden')
  const condition= document.querySelector('.icons').querySelector('.on')!=shape&&document.querySelector('.icons').querySelector('.on')!=eraser
  if(condition)setBackDrawing()

})
//Mobile
canvas.addEventListener('touchstart',(e)=>{
  e.preventDefault()
  popUp.classList.add('hidden')
  const condition= document.querySelector('.icons').querySelector('.on')!=shape&&document.querySelector('.icons').querySelector('.on')!=eraser
  if(condition)setBackDrawing()},
{passive:false})

colorFiller.addEventListener('change',(e)=>{
   if(e.target.checked){
      shapeContainer.classList.add('filled')
      fillStatus.textContent='plein'
   }
   else{
     shapeContainer.classList.remove('filled')
     fillStatus.textContent='creux'
   }
})

// Mobile
const printSelectedShapePhone=(e)=>{
    e.preventDefault()
    printSelectedShape(e)
  }
// Desktop
const printSelectedShape=(e)=>{
  const target=e.currentTarget
  
  //if(target.classList.contains('selected'))target.classList.remove('selected')
  target.removeEventListener('click',printSelectedShape)
  target.removeEventListener('touchstart',printSelectedShapePhone)

  shapeOptions.querySelector('.selected')?.classList.remove('selected')
  //selectedImage.querySelector('.selected')?.classList.remove('selected')

  target.classList.add('selected')
 
  const parent1=target.parentNode
  const parent2=selectedImage.querySelector('.selected').parentNode
  
  
  //swap selectedImage.querySelector('.selected') and target
  const temp=document.createTextNode('')
  parent2.insertBefore(temp,selectedImage.querySelector('.selected'))
  parent1.insertBefore(selectedImage.querySelector('.selected'),target)

  parent2.insertBefore(target,temp)
  parent2.removeChild(temp)
  //
  shapeOptions.querySelectorAll('svg').forEach((svg)=>svg.addEventListener('click',printSelectedShape))
  shapeOptions.querySelectorAll('svg').forEach((svg)=>svg.addEventListener('touchstart',printSelectedShapePhone,{passive:false}))
  popUp.classList.add('hidden')
}



 shapeOptions.querySelectorAll('svg').forEach((svg)=>svg.addEventListener('click',printSelectedShape))
 shapeOptions.querySelectorAll('svg').forEach((svg)=>svg.addEventListener('touchstart',printSelectedShapePhone,{passive:false}))
 
 const penResize=(e)=>{
   const size=180 
   const value=Number(e.currentTarget.value)

   if(e.target===penWidth){
      if(value>5)pen.style.fontSize=`${size+value*7}px`
      else if(value===5)pen.style.fontSize=`180px`
      else if(value<5)pen.style.fontSize=`${size-value*7}px`
   }
   else if(e.target===wpenWidth){
      if(value>5)wpen.style.fontSize=`${size+value*7}px`
      else if(value===5)wpen.style.fontSize=`180px`
      else if(value<5)wpen.style.fontSize=`${size-value*7}px`
   }
   
 }

 const setColor=(e)=>{
  selectedColor=window.getComputedStyle(e.target).backgroundColor
  pen.style.color=selectedColor
 
 }

 
 penWidth.addEventListener('input',penResize)
 wpenWidth.addEventListener('input',penResize)
 colorOptions.forEach((option)=>option.addEventListener('click',setColor))

 class ColorPicker{
   constructor(root){
    this.root=root
    this.colorjoe=colorjoe.rgb(this.root.querySelector('.joe-picker'))
    this.selectedColor=null
    this.savedColors=this.getSavedColors()
    this.colorjoe.show();
    this.setSelectedColor("#00ffbf")
    this.colorjoe.on("change",color=>{
    this.setSelectedColor(color.hex(),true); 
    selectedColor=this.selectedColor
    pen.style.color=selectedColor
    
    });

    this.root.querySelectorAll('.saved-color .color').forEach((el,i)=>{
      //get  color from localStorage and display it
      this.showSavedColor(el,this.savedColors[i])
      // Desktop
      el.addEventListener("mousedown", ()=>this.startPress(el,i));
      el.addEventListener("mouseup", ()=>this.cancelPress(el));
      
      // Mobile
      el.addEventListener("touchstart", ()=>this.startPress(el,i), { passive: true });
      el.addEventListener("touchend", ()=>this.cancelPress(el));
      el.addEventListener("touchcancel", ()=>this.cancelPress(el));


    })
    
  
  }

  setSelectedColor(color,skipCjUpdate=false){
    this.selectedColor=color;
    this.root.querySelector('.header.current').textContent=color;
    this.root.querySelector('.color.current').style.backgroundColor=color;

    if(!skipCjUpdate) this.colorjoe.set(color);
  }

  getSavedColors(){
    const saved=JSON.parse(localStorage.getItem("colorpicker-saved")||"[]")
    return new Array(4).fill('#ffffff').map((defaultColor,i)=>{return saved[i]||defaultColor})
  }

  showSavedColor(el,color){
     el.style.backgroundColor=color;
     el.dataset.color=color;
  }

  saveColor(color,i){
   this.savedColors[i]=color;
   localStorage.setItem("colorpicker-saved",JSON.stringify(this.savedColors))
  }


  startPress(el,i){

    pressTimer = setTimeout(() => {
      console.log('double-click/tap');
      // save the color to localStorage on click
      this.saveColor(this.selectedColor,i)
      this.showSavedColor(el,this.selectedColor)

    }, 500); // hold mouse for 500ms to save

  }

  cancelPress(el){
    clearTimeout(pressTimer);
    console.log('click/tap');
    this.setSelectedColor(el.dataset.color,true);
  }

 
 }

 const setBackDrawing=()=>{
  // set back to drawing
    document.querySelector('.icons').querySelector('.on')?.classList.remove('on')
    const brush= document.getElementById('brush')
    brush.classList.add('on')
    selectedTool=brush.id
 
} 

const exit=()=>{
  const condition= document.querySelector('.icons').querySelector('.on').id=='newCanvas';
  document.querySelector('.pop-up').classList.add('hidden')
  if(condition){
    ctx.clearRect(0,0,canvas.width,canvas.height)
    //setting whole canvas background to white so the downloaded img background will be white
    ctx.fillStyle='#ffffff'
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle=selectedColor
  }
  setBackDrawing()
}
// add colorJoe color picker
const cp=new ColorPicker(document.querySelector('.color-picker-container'))
// save drawing on Desktop
noBtn.addEventListener('click',exit)
// save drawing on Mobile
noBtn.addEventListener('touchstart',(e)=>{
  e.preventDefault()
  exit()
},{passive:false})
}






