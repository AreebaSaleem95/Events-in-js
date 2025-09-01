// let btn1=document.querySelector("#btn1");
// btn1.onclick=() => {
//     console.log("Button 1 clicked");
//     let q=24;
//     q++;
//     console.log(q);}
let btn1=document.querySelector("#btn1");
 btn1.onclick=(e) => {
   
    console.log(e);
    console.log(e.type);
    console.log(e.target);
    console.log(e.clientX, e.clientY);}
