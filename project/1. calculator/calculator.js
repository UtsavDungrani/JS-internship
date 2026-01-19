var no1;
var no2;
var operation;
var resultDisplayed = false;

function num(event) 
{
    if(resultDisplayed) 
    {
        document.getElementById("display").innerText = event.target.value;
        resultDisplayed = false;
        no1 = undefined;
        no2 = undefined;
        operation = undefined;
    } 
    else 
    {
        document.getElementById("display").innerText += event.target.value;
    }
    animateButton(event.target);
}

var numButtons = document.querySelectorAll("button[name='num']");
numButtons.forEach(button => {
    button.addEventListener("click", num);
});

function opr(event) 
{
    if(resultDisplayed) 
    {
        no1 = document.getElementById("display").innerText;
        resultDisplayed = false;
    } 
    else 
    {
        no1 = document.getElementById("display").innerText;
    }
    document.getElementById("display").innerText += event.target.value;
    operation = event.target.value;
    animateButton(event.target);
}

var oprButtons = document.querySelectorAll("button[name='opr']");
oprButtons.forEach(button => {
    button.addEventListener("click", opr);
});

function eql(event) 
{
    no2 = document.getElementById("display").innerText.replace(no1 + operation, '');
    var result;

    switch (operation) 
    {
        case '+':
            result = parseFloat(no1) + parseFloat(no2);
            break;
        case '-':
            result = parseFloat(no1) - parseFloat(no2);
            break;
        case '*':
            result = parseFloat(no1) * parseFloat(no2);
            break;
        case '/':
            if(parseFloat(no2) === 0) 
            {
                result = "Error";
            } 
            else 
            {
                result = parseFloat(no1) / parseFloat(no2);
            }
            break;
        default:
            result = "Error";
    }
    document.getElementById("display").innerText = result;
    resultDisplayed = true;
    animateButton(event.target);
}

var eqlButton = document.querySelector("button[name='eql']");
eqlButton.addEventListener("click", eql);

function clr(event) 
{
    document.getElementById("display").innerHTML = "";
    resultDisplayed = false;
    no1 = undefined;
    no2 = undefined;
    operation = undefined;
    animateButton(event.target);
}

var clrButtons = document.querySelectorAll("button[name='clr']");
clrButtons.forEach(button => {
    button.addEventListener("click", clr);
});

function animateButton(button) 
{
    button.classList.remove('animate');
    void button.offsetWidth;
    button.classList.add('animate');
}
