document.addEventListener("DOMContentLoaded", function() 
{
    // Add event listener for form submission
    
    var date=new Date();
    
    document.getElementById("display").innerHTML=date;
    
    document.getElementById("form").addEventListener("submit", function(event) 
    {
        event.preventDefault(); // Prevent form submission and page reload
        showDate();
    });

    // Add event listener for radio buttons
    var radioButtons=document.getElementsByName("date");
    
    for(var i=0; i<radioButtons.length; i++) 
    {
        radioButtons[i].addEventListener("change", function() 
        {
            // Show/hide month style options based on the selected date component
            if(this.value==="month") 
            {
                document.getElementById("style_month").style.display="block";
            } 
            else 
            {
                document.getElementById("style_month").style.display="none";
            }

            // Show/hide time style options based on the selected date component
            if(this.value==="time") 
            {
                document.getElementById("style_time").style.display="block";
            } 
            else 
            {
                document.getElementById("style_time").style.display="none";
            }

            // Show/hide date style options based on the selected date component
            if(this.value==="date") 
            {
                document.getElementById("style_date").style.display="block";
            } 
            else 
            {
                document.getElementById("style_date").style.display="none";
            }
        });
    }
});

// Function to get the value of the selected radio button
function getSelectedRadio(name) 
{
    var radios=document.getElementsByName(name);
    
    for(var i=0; i<radios.length; i++) 
    {
        if(radios[i].checked) 
        {
            return radios[i].value;
        }
    }
    return null;
}

// Function to display the selected date component
function showDate() 
{
    var date=new Date();
    var selectedRadio=getSelectedRadio("date");

    if(selectedRadio===null) 
    {
        alert("Please select a radio button to see the output.");
        return;
    }

    var displayText="";

    if(selectedRadio==="year") 
    {
        displayText="Year: " + date.getFullYear();
    } 
    else if(selectedRadio==="month") 
    {
        var monthStyle=getSelectedRadio("month_style");
        
        if(monthStyle==="numeric") 
        {
            displayText="Month: " + (date.getMonth() + 1); // getMonth() returns 0-based month
        } 
        else if(monthStyle==="string") 
        {
            displayText="Month: " + date.toLocaleString('default', { month: 'long' });
        } 
        else 
        {
            alert("Please select a month style.");
            return;
        }
    } 
    else if(selectedRadio==="day") 
    {
        displayText="Day: " + date.getDate();
    } 
    else if(selectedRadio==="hour") 
    {
        displayText="Hour: " + date.getHours();
    } 
    else if(selectedRadio==="minute") 
    {
        displayText="Minute: " + date.getMinutes();
    } 
    else if(selectedRadio==="second") 
    {
        displayText="Second: " + date.getSeconds();
    } 
    else if(selectedRadio==="time") 
    {
        var timeStyle=getSelectedRadio("time_style");
        
        if(timeStyle==="12hour") 
        {
            displayText="Time: " + display12HourTime();
        } 
        else if(timeStyle==="24hour") 
        {
            displayText="Time: " + display24HourTime();
        } 
        else 
        {
            alert("Please select a time style.");
            return;
        }
    } 
    else if(selectedRadio==="date") 
    {
        var dateStyle=getSelectedRadio("date_style");
        
        if(dateStyle==="numeric_month") 
        {
            displayText="Date: " + date.getDate() +" " + (date.getMonth() + 1) + " " + date.getFullYear();
        } 
        else if(dateStyle==="string_month") 
        {
            displayText="Date: " + date.getDate() +" " + date.toLocaleString('default', { month: 'long' }) + " " + date.getFullYear();
        }
        else if(dateStyle==="ddmmyyyy") 
        { 
            displayText="Date in DD/MM/YYYY: " + ("0" + date.getDate()).slice(-2) + "/" + ("0" + (date.getMonth() + 1)).slice(-2) + "/" + ("" + date.getFullYear());
        }
        else if(dateStyle==="mmddyyyy") 
        {
            displayText="Date in MM/DD/YYYY: " + ("0" + (date.getMonth() + 1)).slice(-2) + "/" + ("0" + date.getDate()).slice(-2) + "/" + ("" + date.getFullYear());
        } 
        else if(dateStyle==="yyyymmdd") 
        {
            displayText="Date in YYYY/MM/DD: " + ("" + date.getFullYear()) + "/" + ("0" + (date.getMonth() + 1)).slice(-2) + "/" + ("0" + date.getDate()).slice(-2);
        } 
        else if(dateStyle==="yyyyddmm") 
        {
            displayText="Date in YYYY/DD/MM: " + ("" + date.getFullYear()) + "/" + ("0" + date.getDate()).slice(-2) + "/" + ("0" + (date.getMonth() + 1)).slice(-2);
        }
        else 
        {
            alert("Please select a date style.");
            return;
        }
    }

    document.getElementById("display_date").innerHTML=displayText;
}

// Function to display 12-hour format time
function display12HourTime() 
{
    var date=new Date();
    var hours=date.getHours() % 12 || 12; // Convert 0 to 12
    var minutes=("0" + date.getMinutes()).slice(-2); // Add leading zero if needed
    var seconds=("0" + date.getSeconds()).slice(-2); // Add leading zero if needed
    var meridiem=date.getHours() >= 12 ? "PM" : "AM";
    return hours + ":" + minutes + ":" + seconds + " " + meridiem;
}

// Function to display 24-hour format time
function display24HourTime() 
{
    var date=new Date();
    var hours=("0" + date.getHours()).slice(-2); // Add leading zero if needed
    var minutes=("0" + date.getMinutes()).slice(-2); // Add leading zero if needed
    var seconds=("0" + date.getSeconds()).slice(-2); // Add leading zero if needed
    return hours + ":" + minutes + ":" + seconds;
}
