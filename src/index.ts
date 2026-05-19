const counterEle = document.querySelector('#counterEle') as HTMLElement;
const pBtn = document.querySelector('#pBtn') as HTMLButtonElement;
const mBtn = document.querySelector('#mBtn') as HTMLButtonElement;

let count:number = 0;

const myFunction = (val:number)=> {
  count = count + val;
  counterEle.textContent = String(count);

  if (count >= 10) {
    pBtn.disabled= true;
  } else {
    pBtn.disabled= false;
  }

  //minus button

  if (count <= 0) {
    mBtn.disabled= true;
  } else {
    mBtn.disabled= false;
  }
};
pBtn.addEventListener(`click`, () => {
  myFunction(1);
});
mBtn.addEventListener(`click`, () => {
  myFunction(-1);
});
