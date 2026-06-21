// ===========================
// DOM ELEMENTS
// ===========================

const taskTitle =
document.getElementById("taskTitle");

const priority =
document.getElementById("priority");

const dueDate =
document.getElementById("dueDate");

const addTaskBtn =
document.getElementById("addTaskBtn");

const taskList =
document.getElementById("taskList");

const searchInput =
document.getElementById("searchInput");

const totalTasks =
document.getElementById("totalTasks");

const completedTasks =
document.getElementById("completedTasks");

const pendingTasks =
document.getElementById("pendingTasks");

const completionRate =
document.getElementById("completionRate");

const themeBtn =
document.getElementById("themeBtn");

const toast =
document.getElementById("toast");

// ===========================
// SAMPLE DATA
// ===========================

const sampleTasks = [

{
id:1,
title:"Complete Portfolio Website",
priority:"High",
dueDate:"2026-06-25",
completed:true
},

{
id:2,
title:"Practice JavaScript DOM",
priority:"Medium",
dueDate:"2026-06-26",
completed:false
},

{
id:3,
title:"Update LinkedIn Profile",
priority:"Low",
dueDate:"2026-06-28",
completed:true
},

{
id:4,
title:"Build React Ecommerce App",
priority:"High",
dueDate:"2026-07-01",
completed:false
},

{
id:5,
title:"Read Clean Code Book",
priority:"Medium",
dueDate:"2026-06-23",
completed:true
},

{
id:6,
title:"Apply For Frontend Jobs",
priority:"High",
dueDate:"2026-06-24",
completed:false
},

{
id:7,
title:"Complete CSS Animation Course",
priority:"Medium",
dueDate:"2026-06-30",
completed:false
},

{
id:8,
title:"Daily Workout Session",
priority:"Low",
dueDate:"2026-06-22",
completed:true
}

];

// ===========================
// LOCAL STORAGE
// ===========================

let tasks =
JSON.parse(
localStorage.getItem("lifeosTasks")
);

if(!tasks){

tasks = sampleTasks;

localStorage.setItem(
"lifeosTasks",
JSON.stringify(tasks)
);

}

let currentFilter = "all";

// ===========================
// TOAST
// ===========================

function showToast(message){

if(!toast) return;

toast.innerText = message;

toast.classList.add("show");

setTimeout(()=>{

toast.classList.remove("show");

},3000);

}

// ===========================
// CLOCK
// ===========================

const clock =
document.getElementById("clock");

setInterval(()=>{

if(clock){

clock.innerText =
new Date().toLocaleTimeString();

}

},1000);

// ===========================
// QUOTES
// ===========================

const quoteText =
document.getElementById("quoteText");

const quotes = [

"The difference between successful people and everyone else is not talent or intelligence. It is their ability to remain consistent through boredom, uncertainty, setbacks, and long periods where progress is difficult to notice.",

"Success is built through hundreds of small decisions repeated consistently. Every productive day compounds into skills, opportunities, confidence, and results that become impossible to ignore over time.",

"Most people overestimate what they can accomplish in a week and underestimate what they can accomplish in a year. Stay patient, stay focused, and keep moving forward."

];

if(quoteText){

quoteText.innerText =
quotes[
Math.floor(
Math.random() * quotes.length
)
];

}

// ===========================
// SAVE TASKS
// ===========================

function saveTasks(){

localStorage.setItem(
"lifeosTasks",
JSON.stringify(tasks)
);

}

// ===========================
// ADD TASK
// ===========================

addTaskBtn?.addEventListener(
"click",
()=>{

const title =
taskTitle.value.trim();

if(title===""){

showToast(
"Please enter task title"
);

return;

}

tasks.push({

id:Date.now(),

title,

priority:
priority.value,

dueDate:
dueDate.value,

completed:false

});

saveTasks();

renderTasks();

updateStats();

taskTitle.value="";

showToast(
"Task Created Successfully"
);

});

// ===========================
// DELETE TASK
// ===========================

function deleteTask(id){

tasks =
tasks.filter(
task=>task.id!==id
);

saveTasks();

renderTasks();

updateStats();

showToast(
"Task Deleted"
);

}

// ===========================
// COMPLETE TASK
// ===========================

function toggleTask(id){

const task =
tasks.find(
t=>t.id===id
);

if(task){

task.completed =
!task.completed;

}

saveTasks();

renderTasks();

updateStats();

}

// ===========================
// EDIT TASK
// ===========================

function editTask(id){

const task =
tasks.find(
t=>t.id===id
);

if(!task) return;

const newTitle =
prompt(
"Update Task",
task.title
);

if(newTitle){

task.title =
newTitle;

saveTasks();

renderTasks();

updateStats();

showToast(
"Task Updated"
);

}

}

// Required for inline onclick

window.deleteTask =
deleteTask;

window.toggleTask =
toggleTask;

window.editTask =
editTask;
// ===========================
// FILTER TASKS
// ===========================

document.querySelectorAll(".filter-btn").forEach(btn=>{

 btn.addEventListener("click",()=>{

  document
  .querySelectorAll(".filter-btn")
  .forEach(b=>b.classList.remove("active"));

  btn.classList.add("active");

  currentFilter =
  btn.dataset.filter;

  renderTasks();

 });

});

// ===========================
// SEARCH
// ===========================

searchInput?.addEventListener(
"input",
renderTasks
);

// ===========================
// RENDER TASKS
// ===========================

function renderTasks(){

 if(!taskList) return;

 let filtered = [...tasks];

 const search =
 (searchInput?.value || "")
 .toLowerCase();

 filtered =
 filtered.filter(task=>
 task.title
 .toLowerCase()
 .includes(search)
 );

 if(currentFilter==="completed"){

  filtered =
  filtered.filter(
  t=>t.completed
  );

 }

 if(currentFilter==="pending"){

  filtered =
  filtered.filter(
  t=>!t.completed
  );

 }

 if(currentFilter==="high"){

  filtered =
  filtered.filter(
  t=>t.priority==="High"
  );

 }

 taskList.innerHTML="";

 filtered.reverse();

 filtered.forEach(task=>{

  const div =
  document.createElement("div");

  div.className =
  `task-card ${
  task.completed
  ? "completed"
  : ""
  }`;

  div.innerHTML = `

  <div class="task-info">

    <h3>${task.title}</h3>

    <div class="task-meta">

      <span class="badge ${task.priority.toLowerCase()}">
        ${task.priority}
      </span>

      <span>
        📅 ${task.dueDate || "No Date"}
      </span>

    </div>

  </div>

  <div class="task-actions">

    <button onclick="toggleTask(${task.id})">
      ${task.completed ? "Undo" : "Done"}
    </button>

    <button onclick="editTask(${task.id})">
      Edit
    </button>

    <button onclick="deleteTask(${task.id})">
      Delete
    </button>

  </div>

  `;

  taskList.appendChild(div);

 });

 updateGoal();

}

// ===========================
// STATS
// ===========================

function updateStats(){

 const total =
 tasks.length;

 const completed =
 tasks.filter(
 t=>t.completed
 ).length;

 const pending =
 total - completed;

 const rate =
 total
 ? Math.round(
 completed/total*100
 )
 : 0;

 if(totalTasks)
 totalTasks.innerText =
 total;

 if(completedTasks)
 completedTasks.innerText =
 completed;

 if(pendingTasks)
 pendingTasks.innerText =
 pending;

 if(completionRate)
 completionRate.innerText =
 rate + "%";

 updateChart(
 completed,
 pending
 );

}

// ===========================
// GOAL TRACKER
// ===========================

const goalBar =
document.getElementById(
"goalBar"
);

const goalText =
document.getElementById(
"goalText"
);

function updateGoal(){

 const total =
 tasks.length;

 const completed =
 tasks.filter(
 t=>t.completed
 ).length;

 const percent =
 total
 ? completed/total*100
 : 0;

 if(goalBar)
 goalBar.style.width =
 percent + "%";

 if(goalText)
 goalText.innerText =
 Math.round(percent)
 + "% Completed";

}

// ===========================
// CHART
// ===========================

let chart;

const chartCanvas =
document.getElementById(
"taskChart"
);

if(chartCanvas && window.Chart){

 chart =
 new Chart(chartCanvas,{

  type:"doughnut",

  data:{

   labels:[
    "Completed",
    "Pending"
   ],

   datasets:[{

    data:[0,0],

    borderWidth:0

   }]

  }

 });

}

function updateChart(
completed,
pending
){

 if(!chart) return;

 chart.data
 .datasets[0]
 .data = [
 completed,
 pending
 ];

 chart.update();

}

// ===========================
// DARK MODE
// ===========================

themeBtn?.addEventListener(
"click",
()=>{

 document.body
 .classList
 .toggle("light");

 themeBtn.innerText =
 document.body
 .classList
 .contains("light")
 ? "☀️"
 : "🌙";

});

// ===========================
// EXPORT
// ===========================

document
.getElementById(
"exportBtn"
)
?.addEventListener(
"click",
()=>{

 const blob =
 new Blob(
 [JSON.stringify(tasks,null,2)],
 {
 type:
 "application/json"
 }
 );

 const link =
 document
 .createElement("a");

 link.href =
 URL.createObjectURL(
 blob
 );

 link.download =
 "tasks.json";

 link.click();

 showToast(
 "Tasks Exported"
 );

});

// ===========================
// IMPORT
// ===========================

const fileInput =
document.getElementById(
"fileInput"
);

document
.getElementById(
"importBtn"
)
?.addEventListener(
"click",
()=>{

 fileInput?.click();

});

fileInput?.addEventListener(
"change",
(e)=>{

 const file =
 e.target.files[0];

 if(!file) return;

 const reader =
 new FileReader();

 reader.onload =
 function(event){

  try{

   tasks =
   JSON.parse(
   event.target.result
   );

   saveTasks();

   renderTasks();

   updateStats();

   showToast(
   "Tasks Imported"
   );

  }catch{

   showToast(
   "Invalid File"
   );

  }

 };

 reader.readAsText(
 file
 );

});

// ===========================
// POMODORO
// ===========================

const timerDisplay =
document.getElementById(
"timerDisplay"
);

const startTimer =
document.getElementById(
"startTimer"
);

const resetTimer =
document.getElementById(
"resetTimer"
);

let seconds = 1500;

let interval = null;

function updateTimer(){

 const mins =
 Math.floor(
 seconds/60
 );

 const secs =
 seconds % 60;

 if(timerDisplay){

  timerDisplay.innerText =
  `${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;

 }

}

startTimer?.addEventListener(
"click",
()=>{

 if(interval) return;

 interval =
 setInterval(()=>{

  seconds--;

  updateTimer();

  if(seconds<=0){

   clearInterval(
   interval
   );

   interval = null;

   showToast(
   "Pomodoro Finished!"
   );

  }

 },1000);

});

resetTimer?.addEventListener(
"click",
()=>{

 clearInterval(
 interval
 );

 interval = null;

 seconds = 1500;

 updateTimer();

});

// ===========================
// INIT
// ===========================

updateTimer();

renderTasks();

updateStats();