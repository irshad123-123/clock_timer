let cl = console.log;

const timerClock = ()=>{
    let clockContainer = document.getElementById('clockContainer')

    let d = new Date()
    // cl(d);
    let hr = d.getHours()
    // cl(hr)
    let session = hr >= 12 ? 'PM' : 'AM';

    if(hr>12){
        hr = hr - 12
    }
    
    if(hr<10){
        hr = `0`+ hr
    }else{
        hr = hr.toString()
    }

    let min = d.getMinutes()
    // cl(min)
    if(min<10){
        min = `0${min}`
    }
    let sec = d.getSeconds()
    // cl(sec)
    if(sec<10){
        sec = `0${sec}`
    }



    let result = `${hr}:${min}:${sec} ${session}`
    // cl(result)
    clockContainer.innerHTML = result;
    setTimeout(()=>{
        timerClock()
    }, 1000)
}
timerClock()