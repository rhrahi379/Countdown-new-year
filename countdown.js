let day = document.getElementById('day');
let hour = document.getElementById('hour');
let minute = document.getElementById('minute');
let second = document.getElementById('second');


function countdownFun() {
    let futureTime = new Date('jan 1, 2027 00:00:00').getTime();
    let nowTime = new Date().getTime();
    let gapTime = futureTime - nowTime;

    let s = 1000;
    let m = s * 60;
    let h = m * 60;
    let d = h * 24;

    
    let da = Math.floor(gapTime / d);
    let hou = Math.floor((gapTime % d) / h);
    let min = Math.floor((gapTime % h) / m);
    let sec = Math.floor((gapTime % m) / s);


    day.innerText = da;
    hour.innerText = hou;
    minute.innerText = min;
    second.innerText = sec;
}
countdownFun();
setInterval(countdownFun, 1000);