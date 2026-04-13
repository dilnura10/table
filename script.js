function generate() {
    const n = parseInt(document.getElementById('num').value);
    let html = '';
    for (let i = 1; i <= 10; i++) html += `${n} × ${i} = ${n * i}<br>`;
    document.getElementById('result').innerHTML = html;
}