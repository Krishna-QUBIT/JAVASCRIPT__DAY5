var movie={
    name:"OG",
    year:2026,
    hero:"PAVAN KALYAN"
};
// for(var x in movie){
//     console.log(movie[x]);
// }
//var x={}
//var x=new Object()
movie["director"]="sujith";//adding the key-value pair to the object.
movie.hero="PSPK";//updating the value of the object.
for(var x in movie){
    console.log(movie[x]);
}
console.log(movie);
JSON.stringify(movie);//it converts the object into the string.
document.write(JSON.stringify(movie),"<br>")//it converts the object into the string and prints on the webpage.
document.write(movie);
console.log(JSON.stringify(movie));
console.table(movie);