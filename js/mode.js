const body = document.querySelector('body')
const darkBtn = document.getElementById('dark-btn')
const lightBtn = document.getElementById('light-btn')

let localStor = localStorage.getItem("mode")


function ToggleBtn (mode) {
    body.classList.toggle("dark-mode");
    darkBtn.classList.toggle("hidden");
    lightBtn.classList.toggle("hidden");
    localStorage.setItem("mode", mode)
}

if(localStor){ToggleBtn()}

darkBtn.addEventListener("click", () => ToggleBtn("dark"))
lightBtn.addEventListener("click", () => ToggleBtn(""))
