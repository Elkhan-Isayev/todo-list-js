//  Swap the sort button icon to reflect the next sort direction
const changeSortIcon = (sortButtonType) => {
    if(sortButtonType == BOTTOM_SORT_BUTTON) {
        SVG_WRAPPER.innerHTML = TOP_SORT_ICON;
    }
    else if(sortButtonType == TOP_SORT_BUTTON){
        SVG_WRAPPER.innerHTML = BOTTOM_SORT_ICON;
    }
}

//  Detect the current sort direction (returns true when sorting ascending / arrow down)
const getButtonType = () => {
    const svg = document.querySelector('.sort-button-wrapper svg');
    if(svg.id == 'polygon-bottom') {
        changeSortIcon(BOTTOM_SORT_BUTTON);
        return true;
    }
    else {
        changeSortIcon(TOP_SORT_BUTTON);
        return false;
    }
}

//  Collect the value of every task input into an array
const getListContentArray = (inputsList) => {
    const result = [];
    inputsList.forEach(element => { result.push(element.value) });
    return result;
}

//  Write the sorted values back into the task inputs
const addSortedArray = (inputs, sortedArray) => {
    let i = 0;
    inputs.forEach(element => { element.value = sortedArray[i++]; });
}

//  Handle a click on the sort button
const handleSortButtonClick = (e) => {
    const inputs        = document.querySelectorAll('.task-input-wrapper input');
    const isBottomSort  = getButtonType();
    const contentArray  = (getListContentArray(inputs)).sort();
    if(isBottomSort == true) {
        addSortedArray(inputs, contentArray);
    }
    else {
        addSortedArray(inputs, contentArray.reverse());
    }
}

//  Delete a task from the list
const deleteListItem = (e) => {
    let deleteButton  = e.target.parentElement;
    if(deleteButton.classList.contains('task-delete-icon')) {
        deleteButton = deleteButton.children[0];
    }
    const listItem = deleteButton.parentElement.parentElement.parentElement;
    deleteButton.removeEventListener('mousedown', deleteListItem);
    UL_LIST.removeChild(listItem);
}

//  Mark the item currently being dragged with the "dragging" class
const dragListItemStart = (e) => {
    const dragLi = e.target.parentElement.parentElement;
    dragLi.classList.add('dragging');
}

//  Remove the "dragging" class once the drag ends
const dragListItemEnd = (e) => {
    const dragLi = e.target.parentElement.parentElement;
    dragLi.classList.remove('dragging');
}

//  Find the list item closest below the cursor (clientY), or null if there is none
const getDragAfterElement = (clientY) => {
    const draggableListItems = [...UL_LIST.querySelectorAll('.list-item:not(.dragging)')];  //  All items that are not being dragged
    return draggableListItems.reduce((closest, child) => {                                  //  Walk through the static items
        const box = child.getBoundingClientRect();                                          //  Bounding box of the current item
        const offset = clientY - box.top - box.height / 2;                                  //  Distance from cursor to the item's middle
        if(offset < 0 && offset > closest.offset) {                                         //  Cursor is above this item and it is the closest so far
            return { offset: offset, element: child }                                       //  Make it the new closest element
        }
        else {                                                                              //  Otherwise
            return closest;                                                                 //  Keep the previous closest item
        }
    }, { offset: Number.NEGATIVE_INFINITY });                                               //  Start very low so the first match wins
}

//  Reposition the dragged item inside the list as the cursor moves
const dragOver = (e) => {
    e.preventDefault();                                                                     //  Allow dropping (fixes the cursor)
    const afterElement = getDragAfterElement(e.clientY).element;                            //  The item to insert before
    const draggingItem = document.querySelector('.dragging');                               //  The item being dragged

    if(afterElement == null) {                                                              //  No item below the cursor
        UL_LIST.appendChild(draggingItem);                                                  //  Append to the end of the list
    }
    else {                                                                                  //  Otherwise
        UL_LIST.insertBefore(draggingItem, afterElement);                                   //  Insert before the closest item
    }
}

//  Create a new task and append it to the list
const addListItem = (e) => {
    const listItem = document.createElement('li');                                                  //  Create the <li>
    listItem.classList.add('list-item');                                                            //  Add the list item class
    listItem.innerHTML = LIST_ITEM_CONTENT;                                                         //  Fill in the task markup
    listItem.querySelector('.drag-icon-wrapper').setAttribute('draggable', true);                   //  Make the drag handle draggable
    listItem.addEventListener('dragstart', dragListItemStart);                                      //  Wire up the drag start handler
    listItem.addEventListener('dragend', dragListItemEnd);                                          //  Wire up the drag end handler
    listItem.querySelector('.task-delete-icon svg').addEventListener('mousedown', deleteListItem);  //  Wire up the delete button
    UL_LIST.appendChild(listItem);                                                                  //  Append the task to the list
    setTimeout(()=> { UL_LIST.querySelector('li:last-child .task-input').focus(); }, 0);            //  Focus the new task's input
}

addListItem();                                                                                      //  Start with one empty task
document.querySelector('.sort-button-wrapper').addEventListener('click', handleSortButtonClick);    //  Sort button handler
document.querySelector('.add-button-wrapper button').addEventListener('mousedown', addListItem);    //  Add button handler
UL_LIST.addEventListener('dragover', dragOver);                                                     //  Drag-and-drop reordering handler
