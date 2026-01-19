document.addEventListener('DOMContentLoaded', () => {

    const form=document.getElementById("myform");
    const d_name=document.getElementById("name");
    const d_mobile_no=document.getElementById("mobile_no");
    const d_email=document.getElementById("email");
    const d_address=document.getElementById("address");
    const tableBody=document.getElementById("table-body");

    let ar_value=[];
    let editingIndex=null;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name=d_name.value.trim();
        const mobile_no=d_mobile_no.value.trim();
        const email=d_email.value.trim();
        const address=d_address.value.trim();

        if(name==="") 
        {
            alert("Enter name!!");
            d_name.focus();
            return;
        }
        if(mobile_no==="") 
        {
            alert("Enter mobile no!!");
            d_mobile_no.focus();
            return;
        } 
        else if(!validateMobileNumber(mobile_no)) 
        {
            alert("Enter a valid 10-digit mobile number!!");
            d_mobile_no.focus();
            return;
        }
        if(email==="") 
        {
            alert("Enter email!!");
            d_email.focus();
            return;
        } 
        else if(!emailIsValid(email)) 
        {
            alert("Enter valid email!!");
            d_email.focus();
            return;
        }
        if(address==="") 
        {
            alert("Enter address!!");
            d_address.focus();
            return;
        }

        const entry={
            name: name,
            mobile_no: mobile_no,
            email: email,
            address: address
        };

        if(editingIndex !== null) 
        {
            ar_value[editingIndex]=entry;
            editingIndex=null;
        } 
        else 
        {
            ar_value.push(entry);
        }

        render();
        form.reset();
    });

    function render() 
    {
        // Clear only tbody content
        tableBody.innerHTML='';

        ar_value.forEach((item, index) => {
            const tr=document.createElement('tr');
            const td1=document.createElement('td');
            const td2=document.createElement('td');
            const td3=document.createElement('td');
            const td4=document.createElement('td');
            const td5=document.createElement('td');
            const td6=document.createElement('td');

            td1.textContent=item.name;
            td2.textContent=item.mobile_no;
            td3.textContent=item.email;
            td4.textContent=item.address;

            const editButton=document.createElement('button');
            editButton.innerHTML='<img src="images/edit.png" style="height:20px;">';
            editButton.style.height="35px";
            editButton.style.width="24px";
            editButton.style.backgroundColor="#DCF0C7";
            editButton.style.border="1px solid #DCF0C7";
            editButton.style.color="white";
            editButton.classList.add('edit');
            editButton.addEventListener('click', () => editItem(index));

            const deleteButton=document.createElement('button');
            deleteButton.innerHTML='<img src="images/delete.png" style="height:20px;">';
            deleteButton.style.width="24px";
            deleteButton.style.backgroundColor="#DCF0C7";
            deleteButton.style.border="1px solid #DCF0C7";
            deleteButton.style.color="white";
            deleteButton.addEventListener('click', () => deleteItem(index));

            td5.appendChild(editButton);
            td6.appendChild(deleteButton);
            tr.appendChild(td1);
            tr.appendChild(td2);
            tr.appendChild(td3);
            tr.appendChild(td4);
            tr.appendChild(td5);
            tr.appendChild(td6);
            tableBody.appendChild(tr);
        });
    }

    function editItem(index) 
    {
        const item=ar_value[index];
        d_name.value=item.name;
        d_mobile_no.value=item.mobile_no;
        d_email.value=item.email;
        d_address.value=item.address;
        editingIndex=index;
    }

    function deleteItem(index) 
    {
        ar_value.splice(index, 1);
        render();
    }

    function validateMobileNumber(mobile_no) 
    {
        const mobileRegex=/^[0-9]{10}$/;
        return mobileRegex.test(mobile_no);
    }

    function emailIsValid(email) 
    {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
});
