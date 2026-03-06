
let tasks = [
  "Quét nhà",
  "Giặt quần áo"
];


let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

function renderTasks(){
  taskList.innerHTML = "";
  tasks.forEach(function(task){
    let li = document.createElement("li");
    li.innerText = task;
    taskList.appendChild(li);
  });

}

addBtn.addEventListener("click", function(){
  let taskName = taskInput.value.trim();
  if(taskName === ""){
    alert("Vui lòng nhập tên công việc!");
    return;
  }
  tasks.push(taskName);
  renderTasks();
});

renderTasks();