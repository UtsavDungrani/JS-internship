document.addEventListener('DOMContentLoaded', () => {
    const itemForm=document.getElementById('crud-form');
    const itemInput=document.getElementById('name');
    const itemList=document.getElementById('tbl');

    let items=["Utsav","Mantra","Aryan","Vansh"];
    renderItems();
    itemForm.addEventListener('submit',(e) => {
        e.preventDefault();
        const newItem=itemInput.value.trim();
        if(newItem!="") 
        {
            addItem(newItem);
            itemInput.value='';
        }
    });

    function addItem(item) 
    {
        items.push(item);
        renderItems();
    }

    function renderItems() 
    {
        itemList.innerHTML='';
        items.forEach((item, index) => {

            const tr=document.createElement('tr');
            const td1=document.createElement('td');
            const td2=document.createElement('td');
            const td3=document.createElement('td');
            
            td1.textContent=item;
            td1.style.paddingLeft="10px";
            td1.style.width="140px";
            tr.appendChild(td1);

            const editButton=document.createElement('button');
            editButton.innerHTML='<img src="images/edit.png" style="height:18px;">';
            
            editButton.style.marginLeft="214px";
            editButton.style.height="35px";
            editButton.style.width="10%";
            editButton.style.borderRadius="10px";
            editButton.style.backgroundColor="rgb(255 239 220 / 92%)";
            editButton.style.border="1px solid rgb(255 239 220 / 92%)";
            editButton.style.color="white";
            editButton.classList.add('edit');
            
            editButton.addEventListener('click', () => editItem(index));

            const deleteButton=document.createElement('button');
            deleteButton.innerHTML='<img src="images/delete.png" style="height:18px;">';
            
            deleteButton.style.width="24px";
            deleteButton.style.marginLeft="18px";
            deleteButton.style.borderRadius="10px";
            deleteButton.style.backgroundColor="rgb(255 239 220 / 92%)";
            deleteButton.style.border="1px solid rgb(255 239 220 / 92%)";
            deleteButton.style.color="white";

            deleteButton.addEventListener('click', () => deleteItem(index));

            td2.appendChild(editButton);
            td3.appendChild(deleteButton);
            tr.appendChild(td2);
            tr.appendChild(td3);
            itemList.appendChild(tr);
        });
    }

    function editItem(index) {
        const newItem=prompt('Edit item:', items[index]);
        if (newItem!==null) {
            items[index]=newItem.trim();
            renderItems();
        }
    }

    function deleteItem(index) {
        items.splice(index, 1);
        renderItems();
    }
});