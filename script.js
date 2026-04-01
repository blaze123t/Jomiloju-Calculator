// Append number/operator
function appendValue(value) {
    document.getElementById("display").value += value;
}

// Clear display
function clearDisplay() {
    document.getElementById("display").value = "";
}

// Delete last character
function deleteLast() {
    let current = document.getElementById("display").value;
    document.getElementById("display").value = current.slice(0, -1);
}

// Calculate
function calculate() {
    let display = document.getElementById("display");
    let input = display.value;

    // 🔥 Blaze Mode
    if (input === "999") {
        display.value = "🔥 BLAZE MODE ACTIVATED 🔥";

        document.body.classList.add("blaze-bg");
        document.querySelector(".calculator").classList.add("shake");
        display.classList.add("fire");

        // Play sound
        let audio = new Audio("blaze.mp3");
        audio.currentTime = 0;
        audio.volume = 1.0;
        audio.play().catch(e => console.log("Audio failed:", e));

        // Remove effects after 3s
        setTimeout(() => {
            document.body.classList.remove("blaze-bg");
            document.querySelector(".calculator").classList.remove("shake");
            display.classList.remove("fire");
        }, 3000);

        return;
    }

    // Normal calculation
    try {
        display.value = eval(input);
    } catch {
        display.value = "Error";
    }
}