// DOM 
let todoCount = document.querySelector('.todo');
let txt = document.querySelector('.txt');
let btn = document.querySelector('.btn');
let list = document.querySelector('.list');
let del_All =document.querySelector('.del_All');

// 讀取 localStorage 
let data = JSON.parse(localStorage.getItem('listData')) || [];

// 綁定事件 
btn.addEventListener('click',addData);
list.addEventListener('click',del);
del_All.addEventListener('click',delAll);

// 按 Enter 新增
function addData(){
  const content =txt.value.trim();
  if(!content){
    alert('請寫出今天目標');
    return
  }
  //Date.now() 方法回傳自 1970/01/01 00:00:00 UTC 起經過的毫秒數。
    let today = new Date();
  let currentDateTime =`${today.getFullYear()}/${today.getMonth()+1}/${today.getDate()}`;
  let obj = {
    date: currentDateTime,
    content: content,
    id: Date.now(),
  }

  data.push(obj);
  renderData();
  saveData();
  txt.value = '';
}

//  渲染資料到畫面 
function renderData(){
  todoCount.innerHTML= `<p>目前有<span> ${data.length} </span>筆任務</p>`;

  let str = '';
  data.forEach((item) => {
    str += 
    `<li class="d-flex justify-content-between">
      <p class="d-flex">
        <span class="material-icons d-block">event_note</span>
        ${item.date}
      </p>
      <span class="ms-4">${item.content}</span>
      <p><i data-id="${item.id}" class="delete-btn fas fa-trash focus_task"></i></p>
    </li>`
  })
  list.innerHTML = str;
}

//  儲存到 localStorage 
function saveData(){
  localStorage.setItem('listData',JSON.stringify(data));
}
// 刪除單筆
function del(e){
  if(!e.target.classList.contains('delete-btn')){
    return
  }
  const id = Number(e.target.dataset.id);
  data = data.filter(item => item.id !== id);
  saveData();
  renderData();
}
function delAll(){
  data = [];
  saveData();
  renderData();
}

function init(){
  renderData();
}
init();