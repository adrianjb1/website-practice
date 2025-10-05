let numOfClicks = 0;

function clickHandler() {
    numOfClicks++;
    let myButton = document.getElementById("myButton")
    myButton.innerHTML = "You've clicked me " + numOfClicks + " times";
    consolelog(numOfClicks);
}