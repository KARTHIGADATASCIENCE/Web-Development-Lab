function convertTemp(unit) {
    const c = document.getElementById('celsius');
    const f = document.getElementById('fahrenheit');
    const k = document.getElementById('kelvin');

    if (unit === 'c') {
        f.value = (parseFloat(c.value) * 9/5 + 32).toFixed(2);
        k.value = (parseFloat(c.value) + 273.15).toFixed(2);
    } else if (unit === 'f') {
        c.value = ((parseFloat(f.value) - 32) * 5/9).toFixed(2);
        k.value = (((parseFloat(f.value) - 32) * 5/9) + 273.15).toFixed(2);
    } else if (unit === 'k') {
        c.value = (parseFloat(k.value) - 273.15).toFixed(2);
        f.value = ((parseFloat(k.value) - 273.15) * 9/5 + 32).toFixed(2);
    }
}
