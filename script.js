// REGISTER

function register(){

let name=document.getElementById("name").value
let email=document.getElementById("regEmail").value
let password=document.getElementById("regPassword").value

let user={
name:name,
email:email,
password:password
}

localStorage.setItem(email,JSON.stringify(user))

alert("Registration Successful")

window.location="index.html"

}



// LOGIN

function login(){

let email=document.getElementById("email").value
let password=document.getElementById("password").value

let user=JSON.parse(localStorage.getItem(email))

if(user && user.password===password){

localStorage.setItem("loggedUser",email)

window.location="dashboard.html"

}
else{

alert("Invalid Login")

}

}



// POST ITEM

function postItem(){

let title=document.getElementById("itemTitle").value
let desc=document.getElementById("itemDesc").value
let wanted=document.getElementById("wantedItem").value

let item={

title:title,
desc:desc,
wanted:wanted

}

let items=JSON.parse(localStorage.getItem("items"))||[]

items.push(item)

localStorage.setItem("items",JSON.stringify(items))

showItems()

}



// SHOW ITEMS

function showItems(){

let items=JSON.parse(localStorage.getItem("items"))||[]

let list=document.getElementById("itemsList")

if(!list) return

list.innerHTML=""

items.forEach((item,index)=>{

list.innerHTML+=`

<div class="item">

<h3>${item.title}</h3>

<p>${item.desc}</p>

<p><b>Wanted:</b> ${item.wanted}</p>

<button onclick="requestItem()">Request Exchange</button>

</div>

`

})

}

showItems()



function requestItem(){

alert("Exchange Request Sent")

}