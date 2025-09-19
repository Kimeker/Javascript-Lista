lista = document.getElementById("list");
add = document.getElementById("add");
clear = document.getElementById("remove");
data = document.getElementById("data");

let input = [];


function getData() {
    temp = data.value;
    //om man har skrivit någonting så körs koden
    if (temp) {  
        input.push(temp);  
        updateList();
        data.value = ""; 
        console.log(input);
    }
}

function updateList() {
    lista.innerHTML = ""; 
    //skapar li element för varje item
    input.forEach((item, index) => {
        const listItem = document.createElement("li"); 
        listItem.className = "list-group-item d-flex align-items-center"; 
        listItem.textContent = item;
        //skapar en div för att lägga dem i
        const buttonContainer = document.createElement("div");
        buttonContainer.style.display = "flex";
        //skapar knapparna för varje element
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.innerHTML = '<i class="fa-solid fa-pen-to-square" style="color: #28a745;"></i>';
        editButton.className = "btn btn-link btn-edit";
        editButton.onclick = () => editItem(index);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.innerHTML = '<i class="fas fa-times-circle" style="color: red;"></i>';
        deleteButton.className = "btn btn-link btn-delete";
        deleteButton.onclick = () => deleteItem(index);
        //lägger i dem
        buttonContainer.appendChild(editButton);
        buttonContainer.appendChild(deleteButton);


        buttonContainer.style.position = "absolute";
        buttonContainer.style.right = "10px"; 

        listItem.appendChild(buttonContainer);


        lista.appendChild(listItem);
    });
}
//uppdaterar det gamla värdet och jämför om nya värdet inte är lika det gamla
function editItem(index) {
    const oldValue = input[index];
    const newValue = prompt("Ange ett nytt värde:", oldValue);
    if (newValue && newValue !== oldValue) {
        input[index] = newValue; 
        updateList(); 
    }
}
//splice för att ta bort indexet man trycker på
function deleteItem(index) {
    input.splice(index, 1);  
    updateList();  
}
//tömmer arrayen för att nollställa den
function reset() {
    input = [];
    lista.innerHTML = "";
}



