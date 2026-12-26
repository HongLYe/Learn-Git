
let timer;

function copyText(button) {
    const text = button.previousElementSibling.innerText;

    navigator.clipboard.writeText(text).then(() => {
        // Reset the previous button
        document.querySelectorAll(".copy button").forEach(btn => {
            btn.innerText = "Copy";
        });

        // Show copied status
        button.innerText = "Copied!";

        // Reset after 5 seconds
        clearTimeout(timer);
        timer = setTimeout(() => {
            button.innerText = "Copy";
        }, 5000);
    });
}
