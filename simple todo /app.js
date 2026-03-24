let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");
let li = document.querySelectorAll("li");

btn.addEventListener("click", function(){
   let item = document.createElement("li");
   item.innerText = inp.value;

   let delbtn = document.createElement("button");
   delbtn.innerText = "Delete";
   delbtn.classList.add("delete")

   ul.appendChild(item);
   item.appendChild(delbtn);
   inp.value="";
});

ul.addEventListener("click", function(event){
   if(event.target.nodeName == "BUTTON"){
      let listItem = event.target.parentElement;
      listItem.remove();
      console.log("deleted");
   };
});


// ul.addEventListener("click", function(event){
//    console.log(event.target);
//    console.dir(event.target);
//    console.log("button clicked");
//    console.dir(event.target.nodeName);
// });

// let delbtns = document.querySelectorAll(".delete");
// for (delbtn of delbtns){
//    delbtn.addEventListener("click", function(){
//       let par = this.parentElement;
//       console.log (par);
//       par.remove();
//    });
// };