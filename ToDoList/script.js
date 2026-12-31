//jQuery is tailor-made for selecting HTML elements and performing some action on the element(s).


$(document).ready(function () {
  let task = JSON.parse(localStorage.getItem("task")) || [];
  // load the task from local storage

  //Document ready: wrap code in $(document).ready(function(){...}) so it runs only after the DOM is fully loaded

  //display task
  function displayTasks() {
    $("#taskList").empty();
    task.forEach(function (task) {
      $("#taskList").append(`<li class="list-group-item" id="task-${task.id}">
        ${task.title}
        <button class="btn btn-danger btn-sm removeBtn" data-id="${task.id}"> Remove </button>
        </li>`)
    });
  }

  //add new task
  $("#addBtn").click(function () {
    let taskTitle = $("#taskInput").val().trim();
    if (taskTitle === "") return alert("please enter the task first");
    
    let newTask={
        id:Date.now(),
        title: taskTitle
    }

    task.push(newTask);
    localStorage.setItem("task", JSON.stringify(task))
  
    $("#taskInput").val("");
      displayTasks();
  });

  //delete Task
  function deleteTask(id)
  {
   let newTaskList=[];
    for(let i=0; i<task.length; i++)
    {
        if(task[i].id!==id)
        {
            newTaskList.push(task[i]);
           

        }
    }
    task=newTaskList;
    //save
    localStorage.setItem("task",JSON.stringify(task))
     displayTasks();
   
  }

  $("#taskList").on("click", ".removeBtn", function()
{
    let id=$(this).data("id");
    deleteTask(id);
})
 displayTasks();

});
