    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('button');
    const historyDiv = document.getElementById('history');
    const clearHistoryBtn = document.querySelector('.clear-history');

    let currentInput = '';
    let history = JSON.parse(localStorage.getItem('History')) || [];

    updateHistory();

    
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            let value = btn.textContent;

            if (btn.classList.contains('clear')) {
                currentInput = '';
                display.textContent = '';
                showTemporaryMessage('Cleared!');
            }
            else if (btn.id === 'backspace') {
                currentInput = currentInput.slice(0, -1);
                display.textContent = currentInput;
            }
            else if (btn.id === 'equals') {
                try {
                    let result = eval(currentInput);
                    if (result !== undefined) {
                        display.textContent = result;
                        saveToHistory(`${currentInput} = ${result}`);
                        currentInput = result.toString();
                    }
                } catch {
                    display.textContent = 'Error';
                }
            }
            else if (!btn.classList.contains('clear-history')) {
                currentInput += value;
                display.textContent = currentInput;
            }
        });
    });

  
    document.addEventListener('keydown', e => {
        if (/[0-9+\-*/.]/.test(e.key)) {
            currentInput += e.key;
            display.textContent = currentInput;
        }
        else if (e.key === 'Enter') {
            e.preventDefault();
            try {
                let result = eval(currentInput);
                display.textContent = result;
                saveToHistory(`${currentInput} = ${result}`);
                currentInput = result.toString();
            } catch {
                display.textContent = 'Error';
            }
        }
        else if (e.key === 'Backspace') {
            currentInput = currentInput.slice(0, -1);
            display.textContent = currentInput;
        }
        else if (e.key.toLowerCase() === 'c') {
            currentInput = '';
            display.textContent = '';
            showTemporaryMessage('Cleared!');
        }
    });

 
    function saveToHistory(entry) {
        history.push(entry);
        if (history.length > 5) history.shift();
        localStorage.setItem('History', JSON.stringify(history));
        updateHistory();
    }

  
    function updateHistory() {
        historyDiv.innerHTML = history.join('<br>');
    }

  
    clearHistoryBtn.addEventListener('click', () => {
        history = [];
        localStorage.removeItem('History');
        updateHistory();
    });

 
    function showTemporaryMessage(msg) {
        let prev = display.textContent;
        display.textContent = msg;
        setTimeout(() => {
            display.textContent = prev;
        }, 800);
    }