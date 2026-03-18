document.addEventListener('DOMContentLoaded', () => {
    let timerInterval = null;
    let timeRemaining = 25 * 60; // default 25 mins
    let isRunning = false;
    let currentMode = 'pomodoro';

    const modes = {
        pomodoro: 25 * 60,
        shortBreak: 5 * 60,
        longBreak: 15 * 60
    };

    const timeDisplay = document.getElementById('time');
    const startBtn = document.getElementById('startBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const resetBtn = document.getElementById('resetBtn');
    const modeBtns = document.querySelectorAll('.mode-btn');
    const timeCircle = document.getElementById('timeCircle');
    const title = document.querySelector('h1');

    function updateDisplay() {
        const minutes = Math.floor(timeRemaining / 60);
        const seconds = timeRemaining % 60;
        const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        timeDisplay.textContent = formattedTime;
        document.title = `${formattedTime} - ${currentMode === 'pomodoro' ? 'Focus' : 'Break'}`;
    }

    function switchMode(mode) {
        if (isRunning) pauseTimer();
        
        // Update state
        currentMode = mode;
        timeRemaining = modes[mode];
        
        // Update styles
        document.body.className = `mode-${mode}`;
        
        modeBtns.forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-mode="${mode}"]`).classList.add('active');

        // Update Text
        if (mode === 'pomodoro') title.textContent = 'Focus';
        else if (mode === 'shortBreak') title.textContent = 'Short Break';
        else title.textContent = 'Long Break';

        // Reset start btn
        startBtn.textContent = 'Start';
        updateDisplay();
    }

    function playBell() {
        // Fallback or actual sound can be added here
        // Using browser TTS as a simple calm notification
        if ('speechSynthesis' in window) {
            let msg = new SpeechSynthesisUtterance();
            msg.text = currentMode === 'pomodoro' ? "Focus session complete. Take a break." : "Break is over. Back to focus.";
            msg.volume = 0.5;
            window.speechSynthesis.speak(msg);
        }
    }

    function startTimer() {
        if (isRunning) return;
        isRunning = true;
        startBtn.style.display = 'none';
        pauseBtn.style.display = 'inline-block';
        timeCircle.classList.add('active');

        timerInterval = setInterval(() => {
            if (timeRemaining > 0) {
                timeRemaining--;
                updateDisplay();
            } else {
                pauseTimer();
                playBell();
                // Automatically switch to break if pomodoro finishes
                if(currentMode === 'pomodoro') {
                    switchMode('shortBreak');
                } else {
                    switchMode('pomodoro');
                }
            }
        }, 1000);
    }

    function pauseTimer() {
        isRunning = false;
        clearInterval(timerInterval);
        startBtn.style.display = 'inline-block';
        pauseBtn.style.display = 'none';
        startBtn.textContent = 'Resume';
        timeCircle.classList.remove('active');
    }

    function resetTimer() {
        pauseTimer();
        startBtn.textContent = 'Start';
        timeRemaining = modes[currentMode];
        updateDisplay();
    }

    // Event Listeners
    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetTimer);

    modeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const mode = e.target.getAttribute('data-mode');
            switchMode(mode);
        });
    });

    // Init
    updateDisplay();
});
