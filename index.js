const hel=document.querySelector(".hour");
const mel=document.querySelector(".minute");
const sel=document.querySelector(".second");

function updateClock(params) {
    const cd=new Date();
    setTimeout(updateClock,1000);
    const hour=cd.getHours();
    const minute=cd.getMinutes();
    const second=cd.getSeconds();
    const hdeg=(hour/12)* 360;
    hel.style.transform=`rotate(${hdeg}deg)`;
    const mdeg=(minute/60)* 360;
    mel.style.transform=`rotate(${mdeg}deg)`;
    const sdeg=(second/60)* 360;
    sel.style.transform=`rotate(${sdeg}deg)`;
}

updateClock();