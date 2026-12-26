
let copyTimer;

document.addEventListener("click", async (event) => {
    const button = event.target.closest(".copy button");

    if (!button) return;

    const code = button.closest(".copy").querySelector("code");

    try {
        await navigator.clipboard.writeText(code.textContent);

        // Reset all copy buttons
        document.querySelectorAll(".copy button").forEach(btn => {
            btn.textContent = "Copy";
        });

        button.textContent = "Copied!";

        clearTimeout(copyTimer);

        copyTimer = setTimeout(() => {
            button.textContent = "Copy";
        }, 5000);

    } catch (error) {
        button.textContent = "Copy failed";
    }
});
