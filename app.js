   let btn1= document.querySelector(".btn");
   let btn2= document.querySelector(".btn1");
   let ul=document.querySelector("ul");
   let input=document.querySelector("input");
let li;


   btn1.addEventListener("click",()=>{

       if(input.value.trim()===""){

       }
       else{
       li= document.createElement("li");

          li.textContent=input.value;
          li.style.fontSize="20px";
          li.style.color="red";
       ul.appendChild(li)
       input.value="";

       }

       
   })

   btn2.addEventListener("click",()=>{
         ul.removeChild(li);
   })
