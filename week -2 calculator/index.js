function solve(val) {
    var v = document.getElementById("res");
    v.value += val;
}

function result() {
    var num1 = document.getElementById('res').value;
    try {
        var num2 = eval(num1.replace(/x/g, '*'));
        document.getElementById('res').value = num2;
    } catch {
        document.getElementById('res').value = 'error';
    }
}

function clear() {
    document.getElementById('res').value = '';
}

function back() {
    var ev = document.getElementById('res');
    ev.value = ev.value.slice(0, -1);
}

document.addEventListener('keydown', function(event) {
    const key = event.key;
    const validKeys = '0123456789+-*/.%';

    if (validKeys.includes(key)) {
        solve(key === '*' ? 'x' : key);
    } 
    else if (key === 'Enter') {
        result();
    } 
    else if (key === 'Backspace') {
        back();
    } 
    else if (key.toLowerCase() === 'c') {
        clear();
    }
});
