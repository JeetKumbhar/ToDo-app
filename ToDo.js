let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

btn.addEventListener("click", function () {
    let item = document.createElement("li");
    item.innerText = inp.value;

    let delBtn = document.createElement("button");
    delBtn.innerText = "delete";
    delBtn.classList.add("delete");

    item.appendChild(delBtn);

    ul.appendChild(item);
    
    inp.value = "";   // To automatically clear input for new one
});

//Deleting a list item     works only with already existing elements 
// let delBtns = document.querySelectorAll(".delete");
// for (delBtn of delBtns) {
//     delBtn.addEventListener("click", function () {
//         let par = this.parentElement;
//         par.remove();
//     });
// };

//Event Delegation - Bubbling ==> give elementListener prop to parent instead of child

ul.addEventListener("click", function (event) {
    // console.log(event.target.nodeName);   // tells us who triggred the event
    if (event.target.nodeName == "BUTTON") {
        let listItem = event.target.parentElement;
        listItem.remove ();
        console.log("deleted")
    }
});