import { db } from "./firebase.js";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

var input = document.getElementById('taskInput');
var addBtn = document.getElementById('addBtn');
var list = document.getElementById('taskList');
var themeBtn = document.getElementById('themeBtn');

var editId = null;
var tasks = [];

function smartAnalyze(text) {
  var lower = text.toLowerCase();
  var priority = "Medium";
  var category = "General";

  if (lower.includes("exam") || lower.includes("urgent") || lower.includes("submit")) {
    priority = "High";
  } else if (lower.includes("buy") || lower.includes("call") || lower.includes("pay")) {
    priority = "Medium";
  } else {
    priority = "Low";
  }

  if (lower.includes("study") || lower.includes("exam")) {
    category = "Study";
  } else if (lower.includes("buy") || lower.includes("shopping")) {
    category = "Shopping";
  } else if (lower.includes("gym") || lower.includes("walk") || lower.includes("run")) {
    category = "Health";
  } else if (lower.includes("office") || lower.includes("work")) {
    category = "Work";
  }

  var cleanText = text.charAt(0).toUpperCase() + text.slice(1);

  return {
    text: cleanText,
    priority: priority,
    category: category
  };
}

async function fetchTasks() {
  tasks = [];
  const snapshot = await getDocs(collection(db, "tasks"));
  snapshot.forEach((docu) => {
    tasks.push({
      id: docu.id,
      text: docu.data().text,
      priority: docu.data().priority,
      category: docu.data().category
    });
  });
  render();
}

function render() {
  list.innerHTML = '';

  for (var i = 0; i < tasks.length; i++) {
    var li = document.createElement('li');
    li.className = 'flex items-center justify-between bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-lg mb-2';

    var text = document.createElement('span');
    text.className = 'text-gray-800 dark:text-white';
    text.innerHTML = tasks[i].text;

    var badge = document.createElement('small');
    badge.className = 'ml-2 px-2 py-1 text-xs rounded text-white';

    if (tasks[i].priority === "High") badge.classList.add('bg-red-500');
    else if (tasks[i].priority === "Medium") badge.classList.add('bg-yellow-400', 'text-black');
    else badge.classList.add('bg-green-500');

    badge.innerHTML = tasks[i].priority;

    var cat = document.createElement('small');
    cat.className = 'ml-2 text-gray-500';
    cat.innerHTML = "[" + tasks[i].category + "]";

    text.appendChild(badge);
    text.appendChild(cat);

    var actions = document.createElement('div');
    actions.className = 'flex gap-2';

    var editBtn = document.createElement('button');
    editBtn.className = 'text-sm px-2 py-1 rounded bg-yellow-400 text-black';
    editBtn.innerHTML = 'Edit';
    editBtn.dataset.id = tasks[i].id;

    var delBtn = document.createElement('button');
    delBtn.className = 'text-sm px-2 py-1 rounded bg-red-500 text-white';
    delBtn.innerHTML = 'Delete';
    delBtn.dataset.id = tasks[i].id;

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);
    li.appendChild(text);
    li.appendChild(actions);
    list.appendChild(li);
  }
}

addBtn.onclick = async function () {
  var value = input.value.trim();
  if (value === '') return;

  var smartData = smartAnalyze(value);

  if (editId === null) {
    await addDoc(collection(db, "tasks"), smartData);
  } else {
    await updateDoc(doc(db, "tasks", editId), smartData);
    editId = null;
    addBtn.innerHTML = 'Add';
  }

  input.value = '';
  fetchTasks();
};

list.onclick = async function (e) {
  var id = e.target.dataset.id;

  if (e.target.innerHTML === 'Delete') {
    await deleteDoc(doc(db, "tasks", id));
    fetchTasks();
  }

  if (e.target.innerHTML === 'Edit') {
    var task = tasks.find(t => t.id === id);
    input.value = task.text;
    editId = id;
    addBtn.innerHTML = 'Update';
  }
};

themeBtn.onclick = function () {
  document.documentElement.classList.toggle('dark');
};

fetchTasks();
