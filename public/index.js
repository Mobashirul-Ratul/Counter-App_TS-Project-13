const counterEle = document.querySelector("#counterEle");
const pBtn = document.querySelector("#pBtn");
const mBtn = document.querySelector("#mBtn");



let count = 0;


const myFunction = (val) =>{
 count = count + val;
    counterEle.textContent = count;

    if(count >= 10){
       pBtn.setAttribute('disabled' , true) 
    }else{
        pBtn.removeAttribute('disabled' , false) 
    }



     //minus button

    if(count <= 0){
       mBtn.setAttribute('disabled' , true) 
    }else{
        mBtn.removeAttribute('disabled' , false) 
    }


}
pBtn.addEventListener(`click`, ()=>{
   myFunction(1);
});
mBtn.addEventListener(`click`, ()=>{
 myFunction(-1);
});



