
import './index.css';

const library=[]
let dialog=document.getElementById("dialog")
let data=document.getElementById("data")
let form=document.getElementById("form")

function display(){

data.innerHTML=''

library.forEach((book,index) =>{
    let di=document.createElement("div")
    di.className="div"
    let p=document.createElement("p")
    p.className="p"
    p.textContent=`Book Title:${book.title}`
    let p1=document.createElement("p")
    p1.className="text"
    p1.textContent=`Author:${book.author}`
    let p2=document.createElement("p")
    p2.textContent=`Pages:${book.pages}`
    let red=document.createElement("p")
    red.textContent=`Read:${book.status}`
    let deletebtn=document.createElement("button")
    deletebtn.className="btn"
    deletebtn.textContent="DELETE"

    di.appendChild(p)
    di.appendChild(p1)
    di.appendChild(p2)
    di.appendChild(red)
    di.appendChild(deletebtn)
    data.appendChild(di)
    deletebtn.onclick=function(){
        let div = this.parentElement;
        data.removeChild(div)
        library.splice(index,1)
        display()
    }
 
}
)
}

form.addEventListener("submit", function(event){

event.preventDefault();
const title=document.getElementById("title").value;
const author=document.getElementById("author").value;
const page=document.getElementById("page").value;
const stat=document.getElementById("stat").value;
const book={
    title: title,
    author: author,
    pages: page,
    status: stat
}

library.push(book);

display();
form.reset()
dialog.close()

})
document.getElementById("add").addEventListener("click",function(){

dialog.showModal()

})
document.getElementById("close").addEventListener("click",function(){

dialog.close()

})
