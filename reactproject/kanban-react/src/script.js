function remove() {
    let list = document.getElementById("list");
    let last = list.lastElementChild
    list.removeChild(last)
}

function add() {
    let incoming = prompt("Name of new element")
    let new_element = document.createElement("li");
    new_element.innerHTML=incoming;
    list.appendChild(new_element)

}