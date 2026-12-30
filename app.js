// setInterval(()=>{
//     let now = new Date();
//     document.getElementById('clock').textContent = new Date().toLocaleTimeString()
//     document.getElementById('Date').textContent = new Date().toLocaleDateString()
// } ,1000); 




function updateClock() {
    const now = new Date();

    document.getElementById('clock').textContent = now.toLocaleTimeString();

    document.getElementById('date').textContent = now.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });

    document.getElementById('day').textContent = now.toLocaleDateString('en-US', {
        weekday: 'long'
    });
}

updateClock();
setInterval(updateClock, 1000);