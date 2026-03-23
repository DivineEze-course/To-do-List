const newTask = document.getElementById("input");
const addBtn = document.getElementById("add-btn");
const tasksContainer = document.querySelector(".tasks-container");
const listContainer = document.getElementById("task-list");
const clearBtn = document.getElementById("clear-btn");

const addTask = value => {
    if(!newTask.value){
    alert("Please give a task");
    }
    else {
        listContainer.innerHTML += `<li>${value}<span>×</span></li>`;
        newTask.value = "";
    }
    saveData();
}
const saveData = () => {
    localStorage.setItem("data", listContainer.innerHTML);
}
const showTask = () => {
    listContainer.innerHTML = localStorage.getItem("data");
}
showTask();


clearBtn.addEventListener("click", () => {
    listContainer.innerHTML = "";
    saveData();
})
listContainer.addEventListener("click", (e) => {
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
}, false)
addBtn.addEventListener("click", () => {
    const value = newTask.value;
    addTask(value); 
});

;
    
