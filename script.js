
var input = document.getElementById('taskInput')
var addBtn = document.getElementById('addBtn')
var list = document.getElementById('taskList')
var themeBtn = document.getElementById('themeBtn')
var editIndex = null
var tasks = []

function render() {
list.innerHTML = ''
for (var i = 0; i < tasks.length; i++) {
var li = document.createElement('li')
li.className = 'flex items-center justify-between bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-lg'

var text = document.createElement('span')
text.className = 'text-gray-800 dark:text-white'
text.innerHTML = tasks[i]

var actions = document.createElement('div')
actions.className = 'flex gap-2'

var editBtn = document.createElement('button')
editBtn.className = 'text-sm px-2 py-1 rounded bg-yellow-400 text-black'
editBtn.innerHTML = 'Edit'
editBtn.setAttribute('data-index', i)

var delBtn = document.createElement('button')
delBtn.className = 'text-sm px-2 py-1 rounded bg-red-500 text-white'
delBtn.innerHTML = 'Delete'
delBtn.setAttribute('data-index', i)

actions.appendChild(editBtn)
actions.appendChild(delBtn)
li.appendChild(text)
li.appendChild(actions)
list.appendChild(li)
}
}

addBtn.onclick = function () {
var value = input.value.trim()
if (value === '') return
if (editIndex === null) {
tasks.push(value)
} else {
tasks[editIndex] = value
editIndex = null
addBtn.innerHTML = 'Add'
}
input.value = ''
render()
}

list.onclick = function (e) {
var index = e.target.getAttribute('data-index')
if (e.target.innerHTML === 'Delete') {
tasks.splice(index, 1)
render()
}
if (e.target.innerHTML === 'Edit') {
input.value = tasks[index]
editIndex = index
addBtn.innerHTML = 'Update'
}
}

themeBtn.onclick = function () {
document.documentElement.classList.toggle('dark')
}
