// Global variable to store user information
var userInfo={
    name: '',
    standard: '',
    subject: '',
    group: ''
};


// Global array to show subject in form and result
var defaultSubjects=["Maths", "Science", "English", "Computer", "Gujarati"];
var scienceGroupA=["Maths", "Physics", "Chemistry", "Computer", "English"];
var scienceGroupB=[ "Physics", "Chemistry", "Biology", "English", "Sanskrit"];
var artsSubjects=["History", "Political Science", "Geography", "Economics", "English"];
var commerceSubjects=["Accounts", "Business Studies", "Economics", "Maths", "English"];


// Function to show result and hide form after filling information
function showResult(event) 
{
    event.preventDefault();

    // Validate form fields
    var name=document.getElementById("Name").value;
    var standard=document.getElementById("standardSelect").value;
    var subject=document.getElementById("subjectSelect").value;
    var group=document.getElementById("groupSelect").value;

    // Check if name is empty
    if(name.trim()==="") 
    {
        alert("Please enter your name.");
        document.getElementById("Name").focus();
        return;
    }

    // Check if standard is selected
    if(standard==="0") 
    {
        alert("Please select your standard.");
        document.getElementById("standardSelect").focus();
        return;
    }

    // Check if std 11 or 12 is selected
    if(standard==="11" || standard==="12") 
    {
        // Check if subject is selected
        if(subject==="0") 
        {
            alert("Please select your subject.");
            document.getElementById("subjectSelect").focus();
            return;
        }
        
        // Check if group is selected when subject is science
        if(subject==="science" && group==="0") 
        {
            alert("Please select your group.");
            document.getElementById("groupSelect").focus();
            return;
        }
    }

    // Store user information in the global variable
    userInfo.name=name;
    userInfo.standard=standard;
    userInfo.subject=(standard==="11" || standard==="12") ? subject : "N/A";
    userInfo.group=(subject==="science") ? group : "N/A";

    document.getElementById("dis_info").innerHTML='<span style="font-size: 1.10em;">Name : </span><span style="font-size: 1.17em; font-weight: bold;">' + userInfo.name + '</span><br>';
    document.getElementById("dis_info").innerHTML+='<span style="font-size: 1.10em;">Standard : </span><span style="font-size: 1.17em; font-weight: bold;">' + userInfo.standard+ '</span><br>';
        

    if(standard==="11" || standard==="12")
    {
        document.getElementById("dis_info").innerHTML+='<span style="font-size: 1.10em;">Field : </span><span style="font-size: 1.17em; font-weight: bold;">' + userInfo.subject + '</span><br>';
        if(subject==="science")
        {
            document.getElementById("dis_info").innerHTML+='<span style="font-size: 1.10em;">Group : </span><span style="font-size: 1.17em; font-weight: bold;">'+userInfo.group+'</span>';
        }
    }

    // Hide the information form
    document.getElementById("info").style.display="none";

    // Show the result section
    document.getElementById("rsu").style.display="block";

    updateSubjectLabels();

}

// Event listener for standardSelect dropdown
document.addEventListener("DOMContentLoaded", function() 
{
    document.getElementById("standardSelect").addEventListener("change", function() 
    {
        var selectedValue=this.value;

        // If the selected value is "11" or "12", show the subject selection row, otherwise hide it
        if(selectedValue==="11" || selectedValue==="12") 
        {
            document.getElementById("subjectRow").style.display="table-row";
        } 
        else 
        {
            document.getElementById("subjectRow").style.display="none";
            document.getElementById("groupRow").style.display="none"; // Hide group row if standard is not 11 or 12
        }
    });

    document.getElementById("subjectSelect").addEventListener("change", function() 
    {
        var selectedSubject=this.value;

        // If the selected subject is "science", show the group selection row, otherwise hide it
        if(selectedSubject==="science")
        {
            document.getElementById("groupRow").style.display="table-row";
        } 
        else 
        {
            document.getElementById("groupRow").style.display="none";
        }
    });
});


// Change subject label according to standars
function updateSubjectLabels() 
{
    var standard=userInfo.standard;
    var subjects=[];

    if(standard==="11" || standard==="12") 
    {
        var subject=userInfo.subject;
        var group=userInfo.group;

        if(subject==="science" && group==="A") 
        {
            subjects=scienceGroupA;
        } 
        else if(subject==="science" && group==="B") 
        {
            subjects=scienceGroupB;
        } 
        else if(subject==="arts") 
        {
            subjects=artsSubjects;
        } 
        else if(subject==="commerce") 
        {
            subjects=commerceSubjects;
        }
    } 
    else 
    {
        // For standards less than 11, use default subjects
        subjects=defaultSubjects;
    }

    // Update subject labels
    document.getElementById("sub_1").innerText=subjects[0]+":";
    document.getElementById("sub_2").innerText=subjects[1]+":";
    document.getElementById("sub_3").innerText=subjects[2]+":";
    document.getElementById("sub_4").innerText=subjects[3]+":";
    document.getElementById("sub_5").innerText=subjects[4]+":";

    document.getElementById("col_math").innerText=subjects[0];
    document.getElementById("col_sci").innerText=subjects[1];
    document.getElementById("col_eng").innerText=subjects[2];
    document.getElementById("col_com").innerText=subjects[3];
    document.getElementById("col_guj").innerText=subjects[4];
}

// Function to validate and process marks
function mark(event) 
{
    event.preventDefault();

        // Get input values
        var nOne=parseFloat(document.getElementById("math").value);
        var nTwo=parseFloat(document.getElementById("sci").value);
        var nThree=parseFloat(document.getElementById("eng").value);
        var nFour=parseFloat(document.getElementById("com").value);
        var nFive=parseFloat(document.getElementById("guj").value);

        // Validation for each subject mark
        if(isNaN(nOne) || nOne<0 || nOne>100) 
        {
            alert("Enter valid " + document.getElementById("col_math").innerText + " marks.");
            document.getElementById("math").focus();
            return;
        } 
        else if(isNaN(nTwo) || nTwo<0 || nTwo>100) 
        {
            alert("Enter valid " + document.getElementById("col_sci").innerText + " marks.");
            document.getElementById("sci").focus();
            return;
        } 
        else if(isNaN(nThree) || nThree<0 || nThree>100) 
        {
            alert("Enter valid " + document.getElementById("col_eng").innerText + " marks.");
            document.getElementById("eng").focus();
            return;
        } 
        else if(isNaN(nFour) || nFour<0 || nFour>100) 
        {
            alert("Enter valid " + document.getElementById("col_com").innerText + " marks.");
            document.getElementById("com").focus();
            return;
        } 
        else if (isNaN(nFive) || nFive<0 || nFive>100) 
        {
            alert("Enter valid " + document.getElementById("col_guj").innerText + " marks.");
            document.getElementById("guj").focus();
            return;
        }
        else
        {
            // Show the result section
            document.getElementById("result").classList.remove("hidden");

            // Calculate total, percentage, and grade
            var sum=nOne + nTwo + nThree + nFour + nFive;
            var per=Math.round((sum / 500) * 100);
            var grade;

            if(per===100) 
            {
                grade="A+";
            } 
            else if(per>=90 && per<100) 
            {
                grade="A";
            } 
            else if(per>=80 && per<90) 
            {
                grade="B";
            } 
            else if(per>=70 && per<80) 
            {
                grade="C";
            } 
            else if(per>=60 && per<70) 
            {
                grade="D";
            } 
            else if(per>=50 && per<60) 
            {
                grade="E+";
            } 
            else if(per>=37 && per<50) 
            {
                grade="E-";
            } 
            else 
            {
                grade="F";
            }
            
            
            // Display marks and results
            document.getElementById("rs_math").innerHTML=nOne;
            document.getElementById("rs_sci").innerHTML=nTwo;
            document.getElementById("rs_eng").innerHTML=nThree;
            document.getElementById("rs_com").innerHTML=nFour;
            document.getElementById("rs_guj").innerHTML=nFive;
            document.getElementById("rs_total").innerHTML=sum;
            document.getElementById("rs_per").innerHTML=per + "%";
            document.getElementById("rs_gra").innerHTML=grade;

            // Change colors based on total marks
            var color=(sum>182) ? "green" : "red";
            
            document.getElementById("col_total").style.color=color;
            document.getElementById("per").style.color=color;
            document.getElementById("gra").style.color=color;

            // Change color based on marks
            var color_math=(nOne>36) ? "green" : "red";
            
            document.getElementById("col_math").style.color=color_math;

            var color_sci=(nTwo>36) ? "green" : "red";
            document.getElementById("col_sci").style.color=color_sci;

            var color_eng=(nThree>36) ? "green" : "red";
            document.getElementById("col_eng").style.color=color_eng;

            var color_com=(nFour>36) ? "green" : "red";
            document.getElementById("col_com").style.color=color_com;

            var color_guj=(nFive>36) ? "green" : "red";
            document.getElementById("col_guj").style.color=color_guj;

        }
    // Clear the form after submission
    clearForm();
}

// Function to clear the form
function clearForm() 
{
    document.forms['myform'].reset();
}

// Function to hide the result section
function hideResult() 
{
    document.getElementById("result").classList.add("hidden");
}