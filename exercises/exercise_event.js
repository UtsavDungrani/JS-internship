var button = document.getElementById("my-button1");

button.addEventListener("click", function() {
    alert("Button was clicked!");
});

var button2 = document.getElementById("my-button2");

button2.addEventListener("mouseover", function(){
    alert("button was mouse over");
});

var button3 = document.getElementById("my-button3");

button3.addEventListener("mouseout", function(){
    alert("button was mouse out");
});

document.addEventListener("keyup", (k)=>{
    var ko=k.key;
    document.getElementById("text").innerHTML="keyup: "+ko;
});