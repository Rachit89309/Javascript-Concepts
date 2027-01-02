// alert("connected");

// Example 1: Changing paragraph text on button click

document
  .getElementById("changeTextButton")
  .addEventListener("click", function () {
    let paragraph = document.getElementById("myParagraph");
    paragraph.textContent = "The paragraph text has been changed!";
  });

// Example 2: Toggling the visibility of a div when a button is clicked

// what is addEventListener? It is a method that attaches an event handler to the specified element. It allows you to specify the type of event to listen for (e.g., 'click', 'mouseover', etc.) and the function to execute when that event occurs.
document
  .getElementById("highlightFirstCity")
  .addEventListener("click", function () {
    let citiesList = document.getElementById("citiesList");
    console.log(citiesList.firstElementChild.classList.add("highlight"));
  });

// Example 3: Changing the background color of a div when a button is clicked
document.getElementById("changeOrder").addEventListener("click", function () {
  let coffeeType = document.getElementById("coffeeType");
  coffeeType.textContent = "Espresso";
  coffeeType.style.backgroundColor = "brown";
  coffeeType.style.padding = "5px";
});

// Example 4: Adding a new item to a list when a button is clicked
document.getElementById("addNewItem").addEventListener("click", function () {
  let newItem = document.createElement("li");
  newItem.textContent = "Eggs";
  document.getElementById("shoppingList").appendChild(newItem);
});

// Example 5: Removing the last item from a list when a button is clicked
document
  .getElementById("removeLastTask")
  .addEventListener("click", function () {
    let taskList = document.getElementById("taskList");
    taskList.lastElementChild.remove();
  });
