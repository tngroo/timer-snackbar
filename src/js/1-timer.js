import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";


import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

const input = document.querySelector("#datetime-picker");
const startBtn = document.querySelector("button[data-start]")   
startBtn.disabled = true;
let userSelectedDate = null;

const options = {
    enableTime: true,
    time_24hr: true,
    defaultDate: new Date(),
    minuteIncrement: 1,
    onClose(selectedDates) {
        console.log(selectedDates[0]);
        const pickedDate = selectedDates[0];
        const now = new Date();

    if (pickedDate <= now) {
        iziToast.error({
            title: 'Error',
            message: 'Please choose a date in the future',
            position: 'topRight',
        });
    userSelectedDate = null;
    return;
    }

    userSelectedDate = pickedDate;
    startBtn.disabled = false;
  },
};

flatpickr("#datetime-picker", options);

const tik = document.querySelector(".timer");

class Timer {
    constructor() {
    
    }
    
    start() {
        if (!userSelectedDate) {
            return;
        }
        input.disabled = true;
        startBtn.disabled = true;

        const targetTime = userSelectedDate.getTime();
        const timerId = setInterval(() => {
            const currentTime = Date.now();
            const deltaTime = targetTime - currentTime;

            if (deltaTime <= 0) {
            input.disabled = false;
            startBtn.disabled = true;

            clearInterval(timerId);
            return;
            }
            const time = this.convertMs(deltaTime);
            console.log(time);
            tik.innerHTML = `${time.days} : ${time.hours} : ${time.minutes} : ${time.seconds}`;
        }, 1000)
    }
    convertMs(ms) {
  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const days = this.pad(Math.floor(ms / day));
  const hours = this.pad(Math.floor((ms % day) / hour));
  const minutes = this.pad(Math.floor(((ms % day) % hour) / minute));
  const seconds = this.pad(Math.floor((((ms % day) % hour) % minute) / second));

  return { days, hours, minutes, seconds };
}

pad (value) {
    return String(value).padStart(2, '0');
}
}

const timer = new Timer();
startBtn.addEventListener("click", timer.start.bind(timer));

