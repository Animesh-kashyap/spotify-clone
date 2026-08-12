const buttons = 
document.querySelectorAll(".play-btn");

buttons.forEach(button => {
    button.addEventlistener("click", () => {
        alert("Song Playing...");
    })
})