function sendMsg() {
    let input = document.getElementById("chatInput");
    let box = document.getElementById("chatBox");

    if (input.value.trim() !== "") {
        box.innerHTML += `<p>${input.value}</p>`;
        input.value = "";
    }
}