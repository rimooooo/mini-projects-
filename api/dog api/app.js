// let url = "https://catfact.ninja/fact";

// btn.addEventListener("click", async () => {
//    //console.log("button was clicked");
//    let fact = await getFacts();
//    console.log(fact);
//    let p = document.querySelector("#result");
//    p.innerText = fact;
// });

// fetch(url)
// .then((response) => {
//    return response.json()
// })
// .then((data) => {
//    console.log("data1 = ", data.fact);
//    return fetch(url);
// })
// .then((res) => {
//    return res.json();
// })
// .then((data2) => {
//    console.log("data2 = ", data2.fact);
// })
// .catch((error) => {
//    console.error("error - ", error);
// })

// console.log("i am happyy!")

// async function getFacts() {
//    try{
//       let res = await fetch(url);
//       let data = await res.json();
//       console.log(data.fact);

//       let res2 = await fetch(url);
//       let data2 = await res2.json();
//       console.log(data2.fact);
//    } catch(e) {
//       console.log("error - ", e);
//    }
//    console.log("bye");
// }

// async function getFacts(){
//    try{
//       let res = await axios.get(url);
//       return res.data.fact;
//    } catch (e) {
//       console.log("error - ", e);
//       return "no fact found";
//    }
// }

// getFacts()

let url2 = "https://dog.ceo/api/breeds/image/random";

let btn = document.querySelector("button");

btn.addEventListener("click", async() => {
   let link = await getImage();
   //console.log(link);
   let img = document.querySelector("#result");
   img.setAttribute("src", link);
   console.log(link);
});

async function getImage(){
   try{
      let res = await axios.get(url2);
      return res.data.message;
   } catch (e) {
      console.log("error - ", e);
      return "no fact found";
   }
}