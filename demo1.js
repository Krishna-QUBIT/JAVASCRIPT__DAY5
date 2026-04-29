// (document.URL)
// (document.links)
// document.head
// document.body
// document.getElementById("special")
// document.getElementsByClassName("first")
// document.querySelector("li")
// document.querySelectorAll(".first")
// document.getElementsByTagName("h2")
var first=document.querySelector("body");
first.style.color="red";
first.style.backgroundColor="pink";
first.style.fontsize="50px";
first.style.textAlign="center";
first.style.borderRadius="20px";
first.style.padding="20px";
first.style.width="400px";
first.style.margin="0 auto";
var p=document.querySelector("p");
p.style.color="black";
p.textContent="this was overriden content";
p.style.lineHeight="2";
var a=document.querySelector("#special");
a.style.color="green";
a.style.fontsize="50px";
p.innerHTML="hello long time no see";
var b=document.querySelector("a");
b.setAttribute("herf","https://paruluniversity844.examly.io/login");
var c=document.createElement("p");
c.textContent="hi bro";
document.body.appendChild(c);
var d=document.createElement("img")
d.setAttribute("src","krishna.jpg")
d.setAttribute("alt","krishna")
document.body.appendChild(d)
var f1=document.querySelectorAll("li")
f1[0].style.color="purple";
f1[1].style.color="grey";