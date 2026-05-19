const counterEle = document.querySelector('#counterEle');
const pBtn = document.querySelector('#pBtn');
const mBtn = document.querySelector('#mBtn');
let count = 0;
const myFunction = (val) => {
    count = count + val;
    counterEle.textContent = String(count);
    if (count >= 10) {
        pBtn.disabled = true;
    }
    else {
        pBtn.disabled = false;
    }
    //minus button
    if (count <= 0) {
        mBtn.disabled = true;
    }
    else {
        mBtn.disabled = false;
    }
};
pBtn.addEventListener(`click`, () => {
    myFunction(1);
});
mBtn.addEventListener(`click`, () => {
    myFunction(-1);
});
export {};
//# sourceMappingURL=index.js.map