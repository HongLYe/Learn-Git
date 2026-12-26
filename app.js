function copyText(button) {
    const text = button.previousElementSibling.innerText;

    navigator.clipboard.writeText(text)
        .then(() => {
            button.innerText = "Copied!";
        });
}