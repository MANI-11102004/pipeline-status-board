const pingBtn = document.getElementById("ping-btn");
const statusOutput = document.getElementById("status-output");

if (pingBtn && statusOutput) {
  pingBtn.addEventListener("click", () => {
    const currentTime = new Date().toLocaleTimeString();
    statusOutput.textContent = `Container check OK at ${currentTime}`;
    statusOutput.classList.add("is-ok");
  });
}
