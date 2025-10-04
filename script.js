(function () {
  const hour = document.querySelector(".hour");
  const min = document.querySelector(".minute");
  const sec = document.querySelector(".second");
  const startBtn = document.querySelector(".start");
  const stopBtn = document.querySelector(".stop");
  const resetBtn = document.querySelector(".reset");

  let countdownTimer = null;

  startBtn.addEventListener("click", function () {
    if (
      (hour.value === "" || isNaN(hour.value)) &&
      (min.value === "" || isNaN(min.value)) &&
      (sec.value === "" || isNaN(sec.value))
    ) {
      alert("Please enter a valid time!");
      return;
    }

    startBtn.style.display = "none";
    stopBtn.style.display = "inline-block";

    countdownTimer = setInterval(timer, 1000);
  });

  function timer() {
    let h = parseInt(hour.value) || 0;
    let m = parseInt(min.value) || 0;
    let s = parseInt(sec.value) || 0;

    if (h === 0 && m === 0 && s === 0) {
      stopInterval();
      alert("Time’s up!");
      return;
    }

    if (s === 0) {
      if (m === 0) {
        if (h > 0) {
          h--;
          m = 59;
          s = 59;
        }
      } else {
        m--;
        s = 59;
      }
    } else {
      s--;
    }

    hour.value = h.toString().padStart(2, "0");
    min.value = m.toString().padStart(2, "0");
    sec.value = s.toString().padStart(2, "0");
  }

  function stopInterval(state) {
    startBtn.innerHTML = state === "pause" ? "Continue" : "Start";
    stopBtn.style.display = "none";
    startBtn.style.display = "inline-block";
    clearInterval(countdownTimer);
  }

  stopBtn.addEventListener("click", function () {
    stopInterval("pause");
  });

  resetBtn.addEventListener("click", function () {
    hour.value = "";
    min.value = "";
    sec.value = "";
    stopInterval();
  });
})();
