const input = document.getElementById("numInput");
input.addEventListener("keydown", function (e) {
    if (
        (e.key >= "0" && e.key <= "9") ||
        e.key === "Backspace" ||
        e.key === "Delete" ||
        e.key === "ArrowLeft" ||
        e.key === "ArrowRight"
    ) {
        return; 
    }

    e.preventDefault(); 
});

//prevent paste non-numeric characters
input.addEventListener("paste", function (e) {
    let pasteData = e.clipboardData.getData("text");

   if (!/^[0-9]+$/.test(pasteData)) {
    e.preventDefault();
}
});
