const box=document.querySelector(".box");
const btn=document.querySelector("button");
const h1=document.querySelector("h1");

btn.addEventListener('click',function(){

    let c1=Math.floor(Math.random()*256);
    let c2=Math.floor(Math.random()*256);
    let c3=Math.floor(Math.random()*256);

console.log(box.style.backgroundColor=`rgb(${c1},${c2},${c3})`);
console.log(h1.style.color=`rgb(${c1},${c2},${c3})`);
});