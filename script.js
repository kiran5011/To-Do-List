let todoList=[
    {
        item:'',
        date:''
    }
];
function addTodo(){
    let inputElement=document.querySelector('#todo-input');
    let inputDate=document.querySelector('#todo-date');
    let todoItem=inputElement.value;
    let todoDate=inputDate.value;
    todoList.push({item:todoItem,date:todoDate});
    inputElement.value='';
    inputDate.value='';
    displayItems();
}
function displayItems(){
    let containerElement= document.querySelector('.todo-container');
    let newHtml ='';
    for(let i=0; i<todoList.length; i++){
        let{item,date}=todoList[i];
        newHtml+=`
        <span> ${item}</span>
        <span> ${date}</span>
        <button class="delete-btn" onclick="todoList.splice(${i},1);
        displayItems();"> Delete </button>
        `;
    }
    containerElement.innerHTML=newHtml;
}