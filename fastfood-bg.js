(function(){const cv=document.getElementById('ff');if(!cv)return;const cx=cv.getContext('2d'),E=['🍔','🍟','🍕','🌭','🥤','🍗','🌮','🧀'],I=[];let W,H,last=0;
const size=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};size();addEventListener('resize',size);
for(let i=0;i<22;i++)I.push({e:E[i%E.length],x:Math.random(),y:Math.random(),s:26+Math.random()*34,v:.00004+Math.random()*.00006,r:Math.random()*6,w:(Math.random()-.5)*.0006});
const draw=t=>{const dt=Math.min(50,t-last);last=t;cx.clearRect(0,0,W,H);cx.globalAlpha=.22;cx.textAlign='center';cx.textBaseline='middle';
I.forEach(o=>{o.y-=o.v*dt;o.r+=o.w*dt;if(o.y<-.1){o.y=1.1;o.x=Math.random()}cx.save();cx.translate(o.x*W,o.y*H);cx.rotate(o.r);cx.font=o.s+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';cx.fillText(o.e,0,0);cx.restore()})};
if(matchMedia('(prefers-reduced-motion:reduce)').matches){draw(16);return}
(function loop(t){draw(t);requestAnimationFrame(loop)})(0)})();
