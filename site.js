const scrollbarRoot = document.documentElement;
const scrollbarIdleDelay = 450;
let scrollbarIdleTimer;

function hideScrollbar() {
  scrollbarRoot.classList.add("scrollbar-idle");
}

hideScrollbar();
window.addEventListener("scroll", () => {
  scrollbarRoot.classList.remove("scrollbar-idle");
  clearTimeout(scrollbarIdleTimer);
  scrollbarIdleTimer = setTimeout(hideScrollbar, scrollbarIdleDelay);
}, { passive: true });

const localTime = document.querySelector("time");
const india = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit"
});
function updateTime() {
  const now = new Date();
  localTime.dateTime = now.toISOString();
  localTime.textContent = india.format(now) + " IST";
}
updateTime();
setInterval(updateTime, 15000);

// Seeded paper edge and decorative market line. These are not price data.
let seed = 53;
function random() {
  seed = seed * 16807 % 2147483647;
  return seed / 2147483647;
}
let edge = "M0 0H660V535";
for (let x = 660; x >= 0; x--) {
  const y = 554 + Math.sin(x/31)*6 + Math.sin(x/9)*2 + Math.cos(x/3) + random()*4 - Math.max(0,x-390)*.066;
  edge += "L" + x + " " + y.toFixed(1);
}
document.querySelector("#tear").setAttribute("d",edge + "Z");
const line = [[5,268],[33,250],[44,257],[62,198],[74,217],[93,197],[111,211],[148,144],[162,154],[214,117],[413,209],[457,157],[469,166],[496,111],[519,135],[536,110],[545,119],[571,67],[584,82],[610,25],[624,41],[648,12]];
let trace = "M5 268";
for(let i=1;i<line.length;i++) {
  const [x,y] = line[i-1], [end,high] = line[i];
  for(let n=x+2;n<end;n+=2) {
    trace += "L"+ n +" "+ (y+(high-y)*(n-x)/(end-x)+(random()-.5)*17).toFixed(1);
  }
  trace += "L" + end + " " + high;
}
document.querySelector("#trace").setAttribute("d",trace);
