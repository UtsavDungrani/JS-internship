// let stu=[];
// let tea=new Array();

let students=["mat","sci","jen","ice","jake","amelia","hugh"];

students[4]="nam";
students.pop();
console.log(students);
// document.getElementById("output").innerHTML=students[4];

console.log(students.length);

let loopcounter=0;

while(loopcounter<students.length)
{
    document.getElementById("output").innerHTML+=students[loopcounter]+"<br>";
    loopcounter++;    
}

let grade=[75, 88, 91, 100, 67, 79, 85, 81, 79];
grade.push(98);
grade.push(22);
let total=0;
console.log(grade);
for(let x=0;x<grade.length;x++)
{
    total=total+grade[x];
}
document.getElementById("output").innerHTML+=Math.round(total/grade.length);