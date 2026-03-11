document.getElementById('ftp').addEventListener('click', async () => {
    try {
        const response = await fetch('/ftp');
        const text = await response.text();
        alert(text);
    } catch (err) {
        alert('Error: ' + err.message);
    }
});

document.getElementById('telnet').addEventListener('click', async () => {
    try {
        const response = await fetch('/telnet');
        const text = await response.text();
        alert(text);
    } catch (err) {
        alert('Error: ' + err.message);
    }
});

document.getElementById('ssh').addEventListener('click', async () => {
    try {
        const response = await fetch('/ssh');
        const text = await response.text();
        alert(text);
    } catch (err) {
        alert('Error: ' + err.message);
    }
});

document.getElementById('ntp').addEventListener('click', async () => {
    try {
        const response = await fetch('/ntp');
        const text = await response.text();
        alert(text);
    } catch (err) {
        alert('Error: ' + err.message);
    }
});

document.getElementById('datetime').addEventListener('click', async () => {
    try {
        const response = await fetch('/datetime');
        const text = await response.text();
        alert(text);
    } catch (err) {
        alert('Error: ' + err.message);
    }
});

document.getElementById('gpio').addEventListener('click', async () => {
    try {
        const response = await fetch('/gpio');
        const text = await response.text();
        alert(text);
    } catch (err) {
        alert('Error: ' + err.message);
    }
});

document.getElementById('device').addEventListener('click', async () => {
    try {
        const response = await fetch('/device');
        const text = await response.text();
        alert(text);
    } catch (err) {
        alert('Error: ' + err.message);
    }
});

document.getElementById('rs232').addEventListener('click', async () => {
    try {
        const response = await fetch('/rs232');
        const text = await response.text();
        alert(text);
    } catch (err) {
        alert('Error: ' + err.message);
    }
});

document.getElementById('settings').addEventListener('click', async () => {
    try {
        const response = await fetch('/settings');
        const text = await response.text();
        alert(text);
    } catch (err) {
        alert('Error: ' + err.message);
    }
});

document.getElementById('backup').addEventListener('click', async () => {
    try {
        const response = await fetch('/backup');
        const text = await response.text();
        alert(text);
    } catch (err) {
        alert('Error: ' + err.message);
    }
});
