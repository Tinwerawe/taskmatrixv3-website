(() => {
'use strict';
const $ = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));
const glyphs = {
  walk:'<rect x="11.6" y="2" width="4" height="4"/><path d="m7 21 3.6-5 1-7.7 2.8 4.2 4.6 1M6 13l1.3-3.5 4.3-1.8m-.7 6.1 4 2.1 1.4 5.1"/>',
  book:'<path d="M12 6 2 4v14l10 2 10-2V4L12 6v14"/>',
  water:'<path d="M12 2 5 13v4l4 4h6l4-4v-4zM8 14v2l2 2"/>',
  stretch:'<rect x="10" y="2.7" width="4" height="4"/><path d="M3 7.6 12 10l9-2.4M12 10v4.4m-5.3 7L12 14l5.3 7.4"/>',
  study:'<path d="M2 9 12 4l10 5-10 5zM6 11v6l6 3 6-3v-6M22 9v7"/>',
  desk:'<rect x="2" y="4" width="20" height="13.5"/><path d="M12 17.5V21m-4 0h8"/>',
  target:'<rect x="2.5" y="2.5" width="19" height="19"/><rect x="6.5" y="6.5" width="11" height="11"/><rect x="10.5" y="10.5" width="3" height="3"/>',
  workout:'<path d="M2 10v4m20-4v4M8 12h8"/><rect x="4" y="6" width="4" height="12"/><rect x="16" y="6" width="4" height="12"/>',
  coffee:'<path d="M3 9h14v8l-3 3H6l-3-3zM17 9h4v6h-4M6 3v3m4-3v3m4-3v3"/>',
  code:'<path d="M7 7 2 12l5 5M17 7l5 5-5 5M14 4l-4 16"/>',
  leaf:'<path d="M4 19V9l5-4 11-2-1 12-5 4zM2 22 15 9"/>',
  pen:'<path d="m4 15 13-13 5 5L9 20l-6 1zM14 5l5 5"/>',
  moon:'<path d="M21 15h-7l-5-5V3L3 9v7l5 5h7Z"/>',
  home:'<path d="m2 11 10-8 10 8m-18-1v11h6v-7h4v7h6V10"/>',
  briefcase:'<path d="M2 7h20v14H2zM8 7V4h8v3M2 13h20m-10-2v5"/>',
  star:'<path d="m12 2 3.2 6.6 7.1 1-5.1 5 .95 7.1L12 18.3l-6.3 3.4 1.2-7.1-5.2-5 7.1-1z"/>',
  today:'<rect x="8" y="8" width="8" height="8"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  list:'<path d="M10 6h11M10 12h11M10 18h11M3 6l1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2"/>',
  gear:'<path d="m10 2-.6 2.3-2 .9-2.2-.9-2.4 4 1.8 1.6v3.8l-1.8 1.7 2.4 4 2.2-.7 2 1L10 22h4l.6-2.3 2-1 2.2.7 2.4-4-1.8-1.7V10l1.8-1.7-2.4-4-2.2.9-2-.9L14 2z"/><rect x="8.5" y="8.5" width="7" height="7"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', x:'<path d="M6 6l12 12M18 6 6 18"/>',
  panels:'<rect x="3" y="4" width="18" height="16"/><path d="M3 8h18M3 16h18"/>',
  expand:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
  collapse:'<path d="M9 4v5H4m11-5v5h5M4 15h5v5m11-5h-5v5"/>',
  prev:'<path d="m15 6-6 6 6 6"/>',next:'<path d="m9 6 6 6-6 6"/>',
  search:'<rect x="3" y="3" width="14" height="14"/><path d="m15.5 15.5 5.5 5.5"/>',
  sort:'<path d="M4 6h16M4 12h11M4 18h6"/>',
  clock:'<rect x="3" y="3" width="18" height="18"/><path d="M12 7v5l3.5 2"/>',
  checklist:'<rect x="3" y="3" width="18" height="18"/><path d="m7.8 12 2.9 3 5.7-6"/>',
  focus:'<path d="M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M8 8h8v8H8Z"/>',
  reset:'<path d="M4 10V7l4-4h9l4 4v10l-4 4H8l-4-4M4 4v6h6"/>',
  repeat:'<path d="M16 2l4 4-4 4M4 11V6h16M8 22l-4-4 4-4m12-1v5H4"/>',
  speaker:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9v6m4-10v14"/>',
  mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',
  pin:'<path d="m15 3 6 6-2.5.5-4 4-.5 4-7.5-7.5 4-.5 4-4zM3 21l7-7"/>',
  edit:'<path d="m4 15 13-13 5 5L9 20l-6 1zM14 5l5 5"/>',
  trash:'<path d="M3 6h18M9 6V3h6v3M5 6l1.3 15h11.4L19 6m-9 4v7m4-7v7"/>',
  check:'<path d="m5 12 4.5 4.5L19 7"/>'
};
glyphs.minus='<path d="M5 12h14"/>';glyphs.downMark='<path d="m6 9 6 6 6-6"/>';
glyphs.recenter='<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/>';
glyphs.globe='<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>';
glyphs.news='<path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h4"/>';
const choices=Object.keys(glyphs).slice(0,16);
function icon(key){return `<svg viewBox="0 0 24 24" class="ico" aria-hidden="true">${glyphs[key] || glyphs.target}</svg>`}
all('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
function action(el,key,label=''){
  if(el.dataset.symbol===key+label)return;
  el.innerHTML=icon(key);
  if(label) el.append(document.createTextNode(label));
  el.dataset.symbol=key+label;
}
function tool(el,key,label){action(el,key);el.dataset.tip=label;el.setAttribute('aria-label',label)}
function put(el,value){if(el.textContent!==String(value))el.textContent=value}
function el(tag,cls,content){const e=document.createElement(tag);e.className=cls;if(content!==undefined)e.textContent=content;return e}
function button(cls,key,title,click){
  const b=el('button',cls);
  b.type='button';
  if(key)tool(b,key,title);
  b.onclick=click;
  return b;
}

const key='orbit-circle-checklist.v2';
const samples=[
 ['Morning walk',25,'walk'],['Read 10 pages',20,'book'],['Drink water',5,'water'],
 ['Stretch',10,'stretch'],['Study 30 min',30,'study'],['Tidy desk',15,'desk']
];
const motionPref=matchMedia('(prefers-reduced-motion: reduce)');
const pad=n=>String(n).padStart(2,'0');
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function stamp(ms=Date.now()){
  const d=new Date(ms);
  return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-');
}
function nextDay(ms){
  const d=new Date(ms);
  return new Date(d.getFullYear(),d.getMonth(),d.getDate()+1).getTime();
}
function format(ms){
  const t=Math.max(0,Math.ceil(ms/1000));
  return pad(Math.floor(t/60))+':'+pad(t%60)
}
function matchIcon(name){
  const word=name.toLowerCase();
  return samples.find(v=>v[0].toLowerCase()===word)?.[2] || choices.find(k=>word.includes(k)) || 'target';
}
const duration=t=>t.durationMin*60000;
const remaining=(t,now=Date.now())=>t.done?0:clamp(t.running?t.endAt-now:t.remainingMs,0,duration(t));
const status=t=>t.done?'done':t.running?'running':t.remainingMs<duration(t)?'paused':'ready';
const uid=()=>globalThis.crypto?.randomUUID?.()||'t'+Date.now()+Math.random();
const week=[1,2,3,4,5,6,0];
const patterns={daily:week,weekdays:week.slice(0,5),weekends:week.slice(5)};
const weekdayNames=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const shortDay=n=>weekdayNames[n].slice(0,3);
const patternOf=days=>Object.keys(patterns).find(k=>String(patterns[k])===String(days))||'custom';
const timeRE=/^([01]\d|2[0-3]):[0-5]\d$/;
function localTime(time){
  if(!time||state.prefs.twentyfour)return time;
  const [h,m]=time.split(':');
  return (+h%12||12)+':'+m+(+h<12?' AM':' PM');
}
function repeatText(plan){
  const label={daily:'Every day',weekdays:'Weekdays',weekends:'Weekends'}[patternOf(plan.days)];
  return (label||plan.days.map(shortDay).join(', '))+(plan.at?' · '+localTime(plan.at):'');
}
// Use local calendar days, including on daylight saving transitions.
function nextOccurrence(plan,now=Date.now()){
  const d=new Date(now),[h,m]=(plan.at||'00:00').split(':').map(Number);
  for(let i=0;i<=7;i++){
    const date=new Date(d.getFullYear(),d.getMonth(),d.getDate()+i,h,m);
    if(plan.days.includes(date.getDay())&&stamp(date)!==plan.issued)return date.getTime();
  }
  return Infinity;
}
function nextLabel(plan,now=Date.now()){
  const due=nextOccurrence(plan,now);
  if(due<=now)return 'Available today';
  const day=stamp(due)===stamp(now)?'today':stamp(due)===stamp(nextDay(now))?'tomorrow':
    new Date(due).toLocaleDateString('en',{weekday:'short',month:'short',day:'numeric'});
  return 'Next · '+day+(plan.at?' at '+localTime(plan.at):'');
}
let storageReadable=true;
function read(){
  try{
    const value=JSON.parse(localStorage.getItem(key)||localStorage.getItem('orbit-circle-checklist.v1')||'null');
    if(value!==null&&!Array.isArray(value.tasks))throw Error('Invalid checklist');
    storageReadable=true;
    return value;
  }
  catch{storageReadable=false;$('#nosave').hidden=false;return null}
}
function load(raw){
  const now=Date.now();
  const tasks=Array.isArray(raw?.tasks)?raw.tasks:samples.map(([name,durationMin,icon])=>({name,durationMin,icon}));
  const prefs={galaxy:true,transparency:20,volume:45,moving:!motionPref.matches,twentyfour:true,sounds:true,...raw?.prefs};
  prefs.transparency=Number.isFinite(prefs.transparency)?clamp(Math.round(prefs.transparency),0,100):20;
  prefs.volume=Number.isFinite(prefs.volume)?clamp(Math.round(prefs.volume),1,100):45;
  prefs.handDps=Number.isFinite(prefs.handDps)?clamp(prefs.handDps,50,200):100;
  delete prefs.daily;
  const schedules=Array.isArray(raw?.schedules)?raw.schedules.filter(p=>p?.id&&typeof p.name==='string'&&Array.isArray(p.days))
    .map(p=>({...p,durationMin:clamp(Math.round(Number(p.durationMin)||25),1,240),
      icon:choices.includes(p.icon)?p.icon:matchIcon(p.name),notes:typeof p.notes==='string'?p.notes:'',
      days:week.filter(n=>p.days.map(Number).includes(n)),at:timeRE.test(p.at)?p.at:''})).filter(p=>p.days.length):[];
  // One persisted occurrence per schedule and local day. Keep a completed
  // copy in preference to a duplicate pending copy after storage recovery.
  const unique=new Map();
  for(const task of tasks){
    if(typeof task?.name!=='string'||!task.name.trim())continue;
    const id=task.scheduleId?'plan:'+task.scheduleId:task.id?'task:'+task.id:Symbol();
    const previous=unique.get(id);
    if(!previous||task.done||(!previous.done&&task.running))unique.set(id,task);
  }
  return {
    day:raw?.day||stamp(),prefs,schedules,
    history:Array.isArray(raw?.history)?raw.history.filter(row=>typeof row?.day==='string'&&Number.isFinite(row.ms)):[],
    tasks:[...unique.values()].filter(t=>t&&typeof t.name==='string'&&t.name.trim()).map((t,i)=>{
      const min=clamp(Math.round(Number(t.durationMin)||25),1,240);
      const endAt=Number.isFinite(new Date(Number(t.endAt)).getTime())?Number(t.endAt):0;
      const savedMs=Number(t.remainingMs??(t.remainingSec==null?min*60000:t.remainingSec*1000));
      const running=!t.done&&t.running===true&&endAt>0;
      return {id:String(t.id||'task-'+(i+1)),scheduleId:t.scheduleId||null,name:t.name.trim(),durationMin:min,
        notes:typeof t.notes==='string'?t.notes:'',pinned:!!t.pinned,icon:choices.includes(t.icon)?t.icon:matchIcon(t.name),
        remainingMs:t.done?0:clamp(Number.isFinite(savedMs)?savedMs:min*60000,0,min*60000),
        done:!!t.done,running,endAt:running?endAt:0,
        startedAt:running?(Number(t.startedAt)||Math.max(endAt-min*60000,Math.min(now,endAt))):0};
    })
  };
}
let state=load(read());
let view='orbit',filter='today',selected=null,editing=null,editingPlan=null,chosen='target';
const priority=(a,b)=>Number(b.pinned)-Number(a.pinned);
const list=()=>state.tasks.filter(t=>!t.done).sort(priority);
const current=()=>state.tasks.find(t=>t.id===selected);
const byId=id=>state.tasks.find(t=>t.id===id);
const planById=id=>state.schedules.find(p=>p.id===id);
const occurrence=id=>state.tasks.find(t=>t.scheduleId===id);
function pendingToday(now=Date.now()){
  if(!state.schedules.length)return [];
  const day=new Date(now).getDay(),today=stamp(now);
  const issued=new Set(state.tasks.map(t=>t.scheduleId));
  return state.schedules.filter(p=>p.at&&p.days.includes(day)&&p.issued!==today&&!issued.has(p.id))
    .sort((a,b)=>a.at.localeCompare(b.at));
}
function dailyCounts(){
  const done=state.tasks.reduce((n,t)=>n+Number(t.done===true),0);
  return {done,total:state.tasks.length};
}
const saver=$('#saver');
// Fetch original PCM independently so the clock can start without audio downloads.
const foley={}, pendingClips=new Map();
const clipBytes={countdown:529200,pulse:88200,ending:1211868,drag:1076040};
function loadClip(name,count){
  if(foley[name]||pendingClips.has(name))return;
  pendingClips.set(name,true);
  async function download(){
    for(let attempt=0;attempt<3;attempt++){
      const controller=new AbortController();
      const timeout=setTimeout(()=>controller.abort(),15000);
      try{
        const embedded=document.getElementById('clip-'+name);
        let buffer;
        if(embedded){
          const raw=atob(embedded.textContent);
          const bytes=new Uint8Array(raw.length);
          for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
          buffer=bytes.buffer;
        }else{
          const response=await fetch(name+'.bin',{signal:controller.signal,cache:attempt?'reload':'default'});
          if(!response.ok)throw Error('Audio unavailable');
          buffer=await response.arrayBuffer();
        }
        if(buffer.byteLength!==clipBytes[name])throw Error('Incomplete audio');
        const length=buffer.byteLength/(2*count);
        foley[name]=Array.from({length:count},(_,i)=>new Int16Array(buffer,i*length*2,length));
        if(name==='drag')ringTimer.resumeDrag();
        else if(foley.pulse&&foley.ending)ringTimer.syncSound();
        return;
      }catch{
        if(!navigator.onLine)return;
      }finally{clearTimeout(timeout)}
      if(attempt<2)await new Promise(resolve=>setTimeout(resolve,500*(attempt+1)));
    }
  }
  download().finally(()=>pendingClips.delete(name));
}
window.addEventListener('online',warmAudio);
function warmAudio(){
  loadClip('countdown',2);
  loadClip('pulse',1);
  loadClip('ending',2);
  loadClip('drag',2);
}
// A restored timer requests its samples immediately via syncSound.
window.addEventListener('load',()=>{
  if('requestIdleCallback' in window)requestIdleCallback(warmAudio,{timeout:2500});
  else setTimeout(warmAudio,500);
},{once:true});
function unpackClip(raw){
  const data=new Float32Array(raw.length);
  for(let i=0;i<data.length;i++)data[i]=raw[i]/32768;
  return data;
}
// Decode the original GarageBand files once, including on offline file:// launches.
const uiClips=new Map(),uiVoices=new Map();
function prepareUIClip(name,ctx){
  if(uiClips.has(name))return uiClips.get(name);
  const pending=(async()=>{
    const embedded=$('#ui-'+name);
    if(embedded){
      const raw=atob(embedded.textContent),bytes=new Uint8Array(raw.length);
      for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
      return bytes.buffer;
    }
    const res=await fetch('ui-'+name+'.mp3');
    if(!res.ok)throw Error('Unavailable audio');
    return res.arrayBuffer();
  })().then(bytes=>ctx.decodeAudioData(bytes)).then(buffer=>{
    // Skip the silent lead-in without changing pitch or cutting the reverb tail.
    const left=buffer.getChannelData(0),right=buffer.getChannelData(buffer.numberOfChannels-1);
    let i=0;
    while(i<left.length&&Math.max(Math.abs(left[i]),Math.abs(right[i]))<.002)i++;
    return {buffer,offset:Math.max(0,i/buffer.sampleRate-.008)};
  }).catch(()=>{uiClips.delete(name);return null});
  uiClips.set(name,pending);
  return pending;
}
try{
  const Decoder=window.OfflineAudioContext||window.webkitOfflineAudioContext;
  if(Decoder){
    const decoder=new Decoder(2,1,44100);
    prepareUIClip('click',decoder);
    window.addEventListener('load',()=>{
      if(state.prefs.sounds)prepareUIClip('red-on',decoder);
    },{once:true});
  }
}catch{/* Fall back to decoding in the playback context on first use. */}
let audioContext;
function getAudio(Context){
  if(audioContext && audioContext.state!=='closed')return audioContext;
  if(audioContext){
    clockSound.stop();
    uiVoices.clear();
  }
  const ctx=audioContext=new Context();
  ctx.addEventListener('statechange',()=>{
    if(ctx===audioContext&&ctx.state==='running')ringTimer.syncSound();
  });
  return ctx;
}
function unlockAudio(){
  if(!state.prefs.sounds||document.hidden)return;
  const Context=window.AudioContext||window.webkitAudioContext;
  if(!Context)return;
  try{
    const ctx=getAudio(Context);
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
  }catch{}
}
for(const type of ['pointerdown','touchend','keydown','click']){
  document.addEventListener(type,unlockAudio,{capture:true,passive:true});
}
function restoreAudio(){
  if(!document.hidden&&audioContext){
    unlockAudio();
    ringTimer.syncSound();
  }
}
window.addEventListener('pageshow',restoreAudio);
document.addEventListener('visibilitychange',restoreAudio);
function fadeUI(name){
  const previous=uiVoices.get(name);
  if(!previous)return;
  uiVoices.delete(name);
  const {source,gain}=previous,now=gain.context.currentTime;
  gain.gain.setTargetAtTime(0,now,.006);
  source.stop(now+.05);
}
let soundGeneration=0;
function hush(){
  soundGeneration++;
  for(const name of uiVoices.keys())fadeUI(name);
}
async function cue(name='click'){
  const Context=window.AudioContext||window.webkitAudioContext;
  if(!Context||!state.prefs.sounds||document.hidden)return;
  const generation=soundGeneration;
  try{
    const ctx=getAudio(Context);
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
    const clip=await prepareUIClip(name,ctx);
    if(!clip||generation!==soundGeneration||document.hidden||!state.prefs.sounds||ctx!==audioContext)return;
    fadeUI(name);
    const source=ctx.createBufferSource(),gain=ctx.createGain();
    source.buffer=clip.buffer;
    gain.gain.value=Math.pow(state.prefs.volume/100,1.5)*(name==='click' ? .1 : 1);
    source.connect(gain).connect(ctx.destination);
    uiVoices.set(name,{source,gain});
    source.onended=()=>{
      if(uiVoices.get(name)?.source===source)uiVoices.delete(name);
      source.disconnect();gain.disconnect();
    };
    source.start(ctx.currentTime,clip.offset);
  }catch{/* Sound is optional when audio output is unavailable. */}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()});

// Circular water surface. Height and velocity advance at fixed intervals,
// independent of display refresh rate. Only active touches request frames.
(()=>{
  const button=$('#water'),canvas=$('#waves'),ctx=canvas.getContext('2d');
  const clock=$('#core .clock-block'),bend=$('#wave-bend'),map=$('#wave-map');
  const N=300,mid=N/2,radius=mid-1,count=N*N;
  const pixels=ctx?.createImageData(N,N);
  const surface=new Float32Array(count),velocity=new Float32Array(count);
  const damping=new Float32Array(count),rim=new Float32Array(count);
  const left=new Int32Array(count),right=new Int32Array(count),up=new Int32Array(count),down=new Int32Array(count);
  const starts=new Int32Array(N),ends=new Int32Array(N);
  const texture=document.createElement('canvas'),M=100;
  texture.width=texture.height=M;
  const maps=texture.getContext('2d'),normals=maps.createImageData(M,M);
  const sample=new Int32Array(M*M);
  const taps=[],drops=[];
  let raf=0,previous=0,until=0,accumulator=0,lastMap=0;
  for(let y=1;y<N-1;y++){
    const half=Math.sqrt(Math.max(0,radius*radius-(y-mid)**2));
    starts[y]=y*N+Math.ceil(mid-half);ends[y]=y*N+Math.floor(mid+half);
    for(let i=starts[y];i<=ends[y];i++){
      const d=Math.hypot(i%N-mid,y-mid)/radius;
      rim[i]=Math.max(0,(d-.944)/.056);
      damping[i]=.9945-.064*rim[i]**2;
    }
  }
  for(let i=N;i<count-N;i++){
    left[i]=damping[i-1]?i-1:i;right[i]=damping[i+1]?i+1:i;
    up[i]=damping[i-N]?i-N:i;down[i]=damping[i+N]?i+N:i;
  }
  // The clock spans 100% of the core, the outer water surface spans 106%.
  for(let i=0;i<M*M;i++){
    const at=x=>Math.round(mid+((x+.5)/M-.5)*N/1.06);
    sample[i]=at(i%M)+N*at(Math.floor(i/M));
    normals.data.set([128,128,0,255],4*i);
  }
  function advance(){
    for(let y=1;y<N-1;y++)for(let i=starts[y];i<=ends[y];i++){
      const lap=surface[left[i]]+surface[right[i]]+surface[up[i]]+surface[down[i]]-4*surface[i];
      velocity[i]=(velocity[i]+.443*lap)*damping[i];
    }
    for(let i=N;i<count-N;i++)surface[i]+=velocity[i];
  }
  function impulse(cx,cy,strength,width){
    const range=width*3;
    for(let j=Math.max(1,Math.floor(cy-range));j<=Math.min(N-2,cy+range);j++){
      for(let k=Math.max(1,Math.floor(cx-range));k<=Math.min(N-2,cx+range);k++){
        const i=j*N+k;if(!damping[i])continue;
        const d=((k-cx)**2+(j-cy)**2)/(width*width);
        // The displaced volume forms a raised lip around the depression.
        velocity[i]+=strength*(1-d)*Math.exp(-d);
      }
    }
  }
  // Sample both sky planes under this particular clock at impact. A change
  // of slope shifts the sampled starlight, leaving still regions transparent.
  const sky=document.createElement('canvas');sky.width=sky.height=N;
  const skyCtx=sky.getContext('2d',{willReadFrequently:true});
  let layers,lightField;
  function prepareSky(){
    if(!layers&&state.prefs.galaxy&&state.prefs.transparency<100){
      layers=all('#space div').map(layer=>{
        const img=new Image();
        img.src=getComputedStyle(layer).backgroundImage.slice(5,-2);
        return {layer,img};
      });
    }
  }
  if(window.requestIdleCallback)requestIdleCallback(prepareSky,{timeout:2500});
  else window.addEventListener('load',prepareSky,{once:true});
  function captureSky(box){
    lightField=null;
    if(!state.prefs.galaxy||state.prefs.transparency===100)return;
    prepareSky();
    skyCtx.clearRect(0,0,N,N);
    for(const {layer,img} of layers){
      if(!img.naturalWidth)continue;
      const b=layer.getBoundingClientRect();
      const scale=Math.max(b.width/img.naturalWidth,b.height/img.naturalHeight);
      const w=img.naturalWidth*scale,h=img.naturalHeight*scale,ratio=N/box.width;
      skyCtx.globalCompositeOperation='screen';
      skyCtx.drawImage(img,(b.left-box.left+(b.width-w)/2)*ratio,
        (b.top-box.top+(b.height-h)/2)*ratio,w*ratio,h*ratio);
    }
    try{lightField=skyCtx.getImageData(0,0,N,N).data}
    catch(error){if(error.name!=='SecurityError')throw error}
  }
  function refract(fade){
    const data=normals.data;
    for(let i=0;i<sample.length;i++){
      const p=sample[i];
      data[i*4]=128+fade*395*(surface[right[p]]-surface[left[p]]);
      data[i*4+1]=128+fade*395*(surface[down[p]]-surface[up[p]]);
    }
    maps.putImageData(normals,0,0);
    map.setAttribute('href',texture.toDataURL());
    if(!clock.style.filter)clock.style.filter='url(#water-optics)';
  }
  function shade(fade,red){
    const data=pixels.data;
    const skyStrength=(1-state.prefs.transparency/100)*.0018;
    for(let y=1;y<N-1;y++)for(let i=starts[y];i<=ends[y];i++){
      const h=surface[i],l=surface[left[i]],r=surface[right[i]],u=surface[up[i]],b=surface[down[i]];
      const dx=r-l,dy=b-u,sq=dx*dx+dy*dy;
      if(sq<.0000009&&Math.abs(velocity[i])<.0008){data[4*i+3]=0;continue}
      const slope=dx*.47+dy*.88;
      const steep=sq/(sq+.018);
      // Reflection of an overhead strip and a dim secondary source.
      const spec=1/(1+820*(slope-.137)**2);
      const returnLight=1/(1+1250*(slope+.19)**2);
      const curve=l+r+u+b-4*h;
      const caustic=curve/(.069+Math.abs(curve));
      let light=.84*slope+steep*(.15+.83*spec+.51*returnLight)+.55*caustic+rim[i]*steep*.64;
      if(lightField&&sq>.00002){
        const px=Math.max(0,Math.min(N-1,i%N+Math.round(dx*23)));
        const py=Math.max(0,Math.min(N-1,y+Math.round(dy*23)));
        const p=py*N+px;
        light+=(lightField[4*p]-lightField[4*i])*skyStrength;
      }
      const k=4*i;
      data[k]=light>0?255:0;data[k+1]=data[k+2]=red?0:data[k];
      data[k+3]=Math.min(.84,Math.abs(light)*.88)*fade*255;
    }
    ctx.putImageData(pixels,0,0);
  }
  function drop(x,y,r,alpha,red){
    const color=red?'255,0,0':'255,255,255';
    const glass=ctx.createRadialGradient(x-r*.32,y-r*.36,0,x,y,r);
    glass.addColorStop(0,'rgba('+color+',1)');
    glass.addColorStop(.24,'rgba('+color+',.42)');
    glass.addColorStop(.48,'rgba(0,0,0,.5)');
    glass.addColorStop(.81,'rgba('+color+',.21)');
    glass.addColorStop(1,'rgba('+color+',.82)');
    ctx.globalAlpha=alpha;
    ctx.fillStyle=glass;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
    ctx.globalAlpha=1;
  }
  function stop(){
    cancelAnimationFrame(raf);raf=0;canvas.hidden=true;clock.style.filter='';
    surface.fill(0);velocity.fill(0);taps.length=drops.length=0;
    lightField=null;
  }
  function frame(now){
    if(now>=until||document.hidden||view!=='orbit'||flight||saver.open||$('dialog[open]'))return stop();
    accumulator+=Math.min(23,Math.max(0,now-previous));previous=now;
    while(accumulator>=3.3){advance();accumulator-=3.3}
    for(let i=taps.length-1;i>=0;i--){
      const tap=taps[i],age=now-tap.at;
      if(!tap.lift&&age>=83){impulse(tap.x,tap.y,.54,5.2);tap.lift=true}
      if(age>=230){impulse(tap.x,tap.y,-.30,4.8);taps.splice(i,1)}
    }
    const red=document.documentElement.classList.contains('red');
    const fade=Math.min(1,(until-now)/670);
    shade(fade,red);
    const bendFade=Math.min(1,(until-now-550)/600);
    if(bendFade<=0)clock.style.filter='';
    else if(now-lastMap>=31){refract(bendFade);lastMap=now}
    for(let i=drops.length-1;i>=0;i--){
      const d=drops[i],t=(now-d.at)/d.life;
      if(t<0)continue;
      if(t>=1){
        impulse(d.x+d.dx,d.y+d.dy,-d.size*.068,3.3);
        drops.splice(i,1);continue;
      }
      const lift=4*t*(1-t);
      drop(d.x+d.dx*t,d.y+d.dy*t-lift*d.rise,d.size*(.65+.35*lift),Math.min(1,8*t,7*(1-t)),red);
    }
    raf=requestAnimationFrame(frame);
  }
  button.addEventListener('click',event=>{
    if(starting||flight||saver.open)return;
    if(!ctx||motionPref.matches||!state.prefs.moving){
      button.animate([{opacity:.3},{opacity:0}],{duration:250});return;
    }
    const box=button.getBoundingClientRect();
    const x=event.detail?N*(event.clientX-box.left)/box.width:mid;
    const y=event.detail?N*(event.clientY-box.top)/box.height:mid;
    const now=performance.now();
    if(!raf||!lightField)captureSky(box);
    bend.setAttribute('scale',Math.min(8,box.width*.021));
    $('#smooth-wave').setAttribute('stdDeviation',Math.max(1.5,box.width*.010));
    impulse(x,y,-1.13,7.4);
    taps.push({x,y,at:now});
    const phase=(x+y*.57+now*.001)%6.28;
    for(let i=0;i<7;i++){
      const a=phase+i*2.4,d=10+(i*13)%24;
      drops.push({x,y,at:now+30+i*5,dx:Math.cos(a)*d,dy:Math.sin(a)*d,
        life:154+(i*37)%125,rise:5+i*1.7,size:.85+(i*7)%9*.14});
    }
    drops.push({x,y,at:now+78,dx:1.7,dy:0,life:152,rise:12,size:3.55});
    until=now+2140;
    canvas.hidden=false;
    if(!raf){previous=now;accumulator=3.3;raf=requestAnimationFrame(frame)}
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
})();

// The original event path survives buttons being redrawn as part of the action.
// Sound toggles handle unmuting themselves.
document.addEventListener('click',event=>{
  const control=event.composedPath().find(e=>e instanceof Element&&e.matches('button,a[href],input[type="checkbox"]'));
  if(control&&!control.matches('#sound,#sounds'))cue();
});
document.addEventListener('change',event=>{if(event.target.matches('select,input[type="time"]'))cue()});
function save(){
  // Never overwrite unreadable user data with the starter tasks.
  if(!storageReadable)return;
  try{
    const cap=new Date();cap.setDate(cap.getDate()-7);
    state.history=state.history.filter(v=>v.day>=stamp(cap));
    for(const t of state.tasks)t.remainingSec=Math.ceil(remaining(t)/1000);
    localStorage.setItem(key,JSON.stringify(state));
    $('#nosave').hidden=true;
  }catch{$('#nosave').hidden=false}
}
let noticeTimeout;
function notify(msg,undo){
  const box=$('#notice');
  clearTimeout(noticeTimeout);
  put(box.querySelector('span'),msg);
  const b=box.querySelector('button');
  b.hidden=!undo;b.onclick=()=>{box.hidden=true;undo?.()};
  box.hidden=false;
  noticeTimeout=setTimeout(()=>box.hidden=true,undo?7500:3200);
}
// Time is counted only while a timer runs. Split each interval at local midnight.
function credit(log,t,until){
  let from=t.startedAt;
  const stop=Math.min(t.endAt,until);
  if(!from||!t.running)return;
  // History older than a week is already pruned on save.
  const cutoff=new Date(until);cutoff.setDate(cutoff.getDate()-7);cutoff.setHours(0,0,0,0);
  from=Math.max(from,cutoff.getTime());
  while(from<stop){
    const day=stamp(from),end=Math.min(stop,nextDay(from));
    const row=log.find(r=>r.day===day&&r.id===t.id);
    if(row){row.ms+=end-from;row.name=t.name}
    else log.push({day,id:t.id,name:t.name,ms:end-from});
    from=end;
  }
}
function stop(t,now=Date.now()){
  credit(state.history,t,now);
  t.remainingMs=remaining(t,now);
  t.running=false;t.endAt=t.startedAt=0;
}
function reset(t,now=Date.now()){
  stop(t,now);t.done=false;t.remainingMs=duration(t);
}
function finish(t,now=Date.now()){
  stop(t,now);t.done=true;t.remainingMs=0;
}
function makeTask(fields,scheduleId=null){
  return {id:uid(),...fields,scheduleId,remainingMs:fields.durationMin*60000,done:false,running:false,startedAt:0,endAt:0};
}
function updateSchedule(now){
  let changed=false;
  if(!state.schedules.length)return false;
  const date=new Date(now);
  const issued=new Set(state.tasks.map(t=>t.scheduleId));
  for(const plan of state.schedules){
    const existing=issued.has(plan.id);
    if(existing){
      if(plan.issued!==state.day){plan.issued=state.day;changed=true}
      continue;
    }
    if(plan.issued===state.day||!plan.days.includes(date.getDay())||nextOccurrence(plan,now)>now)continue;
    const {id,name,notes,icon,pinned,durationMin}=plan;
    state.tasks.push(makeTask({id:id+'/'+state.day,name,notes,icon,pinned,durationMin},id));
    issued.add(id);
    plan.issued=state.day;
    changed=true;
  }
  return changed;
}
function announceFinished(tasks,restoreTime=0){
  if(!tasks.length)return;
  if(!restoreTime)cue();
  if($('dialog[open]:not(.returning)'))return;
  const one=tasks.length===1?tasks[0]:null;
  notify(one?one.name+' complete':tasks.length+' tasks complete',one?()=>{
    if(byId(one.id)!==one||!one.done)return;
    one.done=false;one.remainingMs=restoreTime||duration(one);
    commit(true);
  }:null);
}
function reconcileDialogs(){
  const t=current();
  if(!selected||t&&!t.done)return;
  if($('#zen').open&&list().length)focusTask();
  else{
    $('#zen').close();dismiss(detail);
    selected=null;
  }
}
function settle(now){
  const day=stamp(now),newDay=day!==state.day;
  const finished=[];
  for(const t of state.tasks){
    if(newDay&&t.running&&t.scheduleId){
      // A run crossing midnight must never consume the next day's slot.
      t.scheduleId=null;
    }
    if(t.running&&t.endAt<=now){
      if(stamp(t.endAt)===day)finished.push(t);
      finish(t,now);
    }
  }
  if(newDay){
    // Unfinished one-offs carry over. A timer spanning midnight keeps its real end time.
    state.tasks=state.tasks.filter(t=>t.running||finished.includes(t)||(!t.done&&!t.scheduleId));
    state.day=day;

  }
  const scheduled=updateSchedule(now);
  return {changed:!!(scheduled||finished.length||newDay),finished};
}
function commit(structure=false){
  save();
  if(saver.open||document.hidden){dirty=true;return}
  if(structure){reconcileDialogs()}
  if(view==='tasks')renderList();
  refresh();
  scheduleTick();
}
function startTimer(t){
  if(!t||t.done||t.running)return;
  const now=Date.now();
  if(!t.remainingMs)reset(t,now);
  t.startedAt=now;t.endAt=now+t.remainingMs;t.running=true;
  commit();
}
function complete(t){
  if(!t||t.done)return;
  const restoreTime=remaining(t);
  finish(t);
  commit(true);
  announceFinished([t],restoreTime);
}
function setMinutes(t,num){
  const now=Date.now();
  if(t.running&&t.endAt<=now){finish(t,now);return}
  const elapsed=duration(t)-remaining(t,now);
  const min=t.done?1:Math.floor(elapsed/60000)+1;
  const minutes=clamp(num,min,240);
  const diff=minutes-t.durationMin;
  if(t.running)t.endAt+=diff*60000;
  if(!t.done)t.remainingMs=minutes*60000-elapsed;
  t.durationMin=minutes;
}
function adjust(diff){
  const t=current();
  if(!t||t.done)return;
  if(t.running&&t.endAt<=Date.now())return complete(t);
  setMinutes(t,t.durationMin+diff);commit();
}


function digits(value){return '<span class="numerals">'+value+'</span>'}
const stage=$('#stage'),progress=$('#progress');

function graduations(){
  // Each mark is a separate stroke. Unelapsed seconds have no track.
  $('#seconds').innerHTML=Array.from({length:60},(_,i)=>
    '<path d="M0 -172V-192" pathLength="1" transform="rotate('+i*6+')"/>'
  ).join('');
}
let lastSecond=null;
let starting=false;
function startClock(){
  if(view!=='orbit'||motionPref.matches||!state.prefs.moving||document.hidden)return;
  const loader=$('#startup'),number=loader.querySelector('b'),marks=$('#seconds').children;
  const start=performance.now();
  let frame,filled=0;
  starting=true;
  syncMotion();
  document.body.classList.add('starting');
  loader.hidden=false;
  for(const mark of marks)mark.removeAttribute('class');
  function ready(){
    if(!starting)return;
    starting=false;
    queueMicrotask(showReleaseOnce);
    cancelAnimationFrame(frame);
    window.removeEventListener('keydown',ready,true);
    window.removeEventListener('pointerdown',ready,true);
    window.removeEventListener('hashchange',ready);
    document.removeEventListener('visibilitychange',ready);
    loader.hidden=true;
    document.body.classList.replace('starting','revealing');
    setTimeout(()=>document.body.classList.remove('revealing'),420);
    lastSecond=null;
    refresh();syncMotion();
  }
  function fill(now){
    const elapsed=now-start;
    const fraction=Math.min(1,Math.max(0,elapsed/1200));
    const amount=fraction*(2-fraction);
    while(filled<Math.floor(amount*60))marks[filled++].setAttribute('class','elapsed');
    put(number,Math.floor(amount*100));
    if(elapsed>=1360)return ready();
    frame=requestAnimationFrame(fill);
  }
  window.addEventListener('keydown',ready,true);
  window.addEventListener('pointerdown',ready,true);
  window.addEventListener('hashchange',ready);
  document.addEventListener('visibilitychange',ready);
  frame=requestAnimationFrame(fill);
}
function syncSeconds(now){
  if(starting)return;
  const second=Math.floor(now/1000);
  if(second===lastSecond)return;
  const index=second%60,marks=$('#seconds').children;
  if(second===lastSecond+1&&index!==0){
    marks[index-1].setAttribute('class','elapsed');
  }else{
    for(let i=0;i<60;i++)marks[i].setAttribute('class',i<index?'elapsed':'');
  }
  const reflection=$('#reflection'), angle=index*6;
  reflection.style.transform='rotate('+angle+'deg)';
  if(second===lastSecond+1&&state.prefs.moving&&!motionPref.matches&&now%1000<220){
    // At twelve o'clock the previous angle is -6, keeping the sweep clockwise.
    reflection.animate([{transform:'rotate('+(angle-6)+'deg)'},{transform:reflection.style.transform}],
      {duration:220,delay:-(now%1000),easing:'cubic-bezier(.2,.65,.25,1)'});
  }
  const mark=marks[index];
  mark.style.animationDelay=-(now%1000)+'ms';
  mark.setAttribute('class',state.prefs.moving?'current':'elapsed');
  lastSecond=second;
}
let progressKey='';
function paintProgress(done,count){
  const key=done+'/'+count;
  if(progressKey===key)return;
  progressKey=key;
  const pct=count?done*100/count:0;
  progress.setAttribute('aria-valuenow',Math.round(pct));
  progress.setAttribute('aria-valuetext',done+' of '+count+' tasks complete');
  $('#completion-ring').style.strokeDashoffset=100-pct;
  put($('#percent'),Math.round(pct)+'%');
}

const compactOrbit=matchMedia('(orientation: portrait), (max-width: 800px), (max-width: 960px) and (max-height: 540px), (pointer: coarse) and (max-height: 540px)');
compactOrbit.addEventListener('change',drawOrbit);
function drawOrbit(){
  const w=stage.clientWidth,h=stage.clientHeight;
  if(!w||!h)return;
  const compact=compactOrbit.matches||w<=800;
  const space=h;
  const mini=space<320;
  const size=Math.round(clamp(Math.min(w*(compact?.104:.046),space*.087),mini?28:36,62));
  const label=mini?size:Math.round(clamp(w*.18,66,Math.min(104,space*.21)));
  const half=size/2;
  // Allow the lowest, innermost corner of every upright label to clear the
  // ring even while crossing its upper diagonal.
  const clearance=mini?10:Math.ceil(Math.hypot(label/2,half+5+clamp(w*.01,10,14)*1.25)+5-half);
  const sideGap=mini?10:Math.max(20,label/2-half+12);
  const margin=mini?12:Math.min(68,w*.05);
  const roomX=compact?w/2-label/2-8:(w/2-margin-sideGap-half+.8*(half+clearance))/1.8;
  const roomY=space/2-half-(mini?6:25);
  const r=Math.floor(Math.min(roomX,roomY));
  const diameter=2*Math.floor((r-half-clearance)/1.06);
  const satellite=Math.round(Math.max(58,diameter*.424));
  const cy=space/2;
  const sx=Math.round((w/2+r+half+sideGap-margin)/2);
  stage.classList.toggle('mini',mini);
  stage.classList.toggle('compact',compact);
  stage.style.cssText='--cy:'+cy+'px;--size:'+size+'px;--diameter:'+diameter+'px;--label:'+Math.min(label,Math.floor(r*.61))+'px;--sat-line:'+(100/satellite)+';--task-line:'+(400/diameter)+';--sat:'+satellite+'px;--sat-x:'+sx+'px;--sat-y:'+cy+'px';
}
function syncMotion(){
  const active=!starting&&!flight&&view==='orbit'&&!document.hidden&&!$('dialog[open]');
  if(active)syncSeconds(Date.now());else lastSecond=null;
  const space=$('#space');
  space.hidden=!state.prefs.galaxy;
  space.classList.toggle('drift',active&&state.prefs.moving&&state.prefs.galaxy&&state.prefs.transparency<100);
}

let rows=[];
function renderList(){
  const q=$('#search').value.toLowerCase().trim(),sort=$('#sort').value;
  const scheduled=filter==='schedule';
  const upcoming=filter==='today'?pendingToday().filter(p=>(p.name+' '+p.notes).toLowerCase().includes(q)):[];

  const source=scheduled?[...state.schedules].sort(priority):list();
  const tasks=source.filter(t=>(filter!=='live'||t.running)&&(t.name+' '+t.notes).toLowerCase().includes(q));
  if(sort==='short')tasks.sort((a,b)=>a.durationMin-b.durationMin);
  if(sort==='name')tasks.sort((a,b)=>a.name.localeCompare(b.name));
  const root=$('#task-list');
  root.replaceChildren();
  if(!tasks.length&&!upcoming.length)root.append(el('p','empty',q?'No matching tasks.':scheduled?'Choose Repeat when adding a task to build your schedule.':
    filter==='live'?'No timers running.':state.tasks.length?'All tasks complete.':'No tasks right now.'));
  if(scheduled){
    rows=[];
    for(const plan of tasks){
      const row=el('div','task-row schedule-row');
      const open=()=>edit(occurrence(plan.id),plan);
      const item=button('item',null,null,open);
      item.innerHTML='<span class="badge">'+icon(plan.icon)+'</span><span class="titles"><b></b><small></small><small></small></span>'+icon('repeat')+'<span class="row-time"></span>';
      put(item.querySelector('b'),plan.name);
      put(item.querySelector('small'),repeatText(plan));
      const present=occurrence(plan.id);
      const today=present?(present.done?'Completed today':'On Today')+' · ':plan.issued===state.day?'Skipped today · ':'';
      put(item.querySelector('small:last-child'),today+nextLabel(plan));
      put(item.querySelector('.row-time'),plan.durationMin+' min');
      row.append(item,button('icon-btn','edit','Edit schedule for '+plan.name,open),
        button('icon-btn','trash','Stop repeating '+plan.name,()=>removeSchedule(plan)));
      root.append(row);
    }
    return;
  }
  rows=tasks.map(t=>{
    const row=el('div','task-row');row.dataset.status=status(t);
    const tick=button('tick','check','Complete '+t.name,()=>complete(t));
    const item=button('item',null,null,e=>openDetails(t,e.currentTarget));
    item.innerHTML=`<span class="badge">${icon(t.icon)}</span><span class="titles"><b></b><small></small></span>${t.pinned?icon('pin'):''}<span class="row-time"></span>`;
    put(item.querySelector('b'),t.name);
    const plan=planById(t.scheduleId);
    const subtitle=plan?repeatText(plan):t.notes||'Ready';
    put(item.querySelector('small'),t.running?'Running':status(t)==='paused'?'Paused':subtitle);
    const more=button('icon-btn','edit','Edit '+t.name,()=>edit(t));
    row.append(tick,item,more);root.append(row);
    return {t,readout:item.querySelector('.row-time'),badge:item.querySelector('.badge')};
  });
  for(const plan of upcoming){
    const row=el('div','task-row scheduled-later');row.dataset.plan=plan.id;
    const open=()=>edit(undefined,plan);
    const item=button('item',null,null,open);
    item.innerHTML='<span class="badge">'+icon(plan.icon)+'</span><span class="titles"><b></b><small></small></span><span class="row-time"></span>';
    put(item.querySelector('b'),plan.name);
    put(item.querySelector('small'),'Scheduled today · '+localTime(plan.at));
    put(item.querySelector('.row-time'),plan.durationMin+' min');
    row.append(item,button('icon-btn','edit','Edit schedule for '+plan.name,open));
    root.append(row);
  }
}
function paintRows(){
  rows.forEach(({t,readout})=>put(readout,t.running||status(t)==='paused'?format(remaining(t)):t.durationMin+' min'));
}
function changeFilter(value){
  filter=value;
  all('[data-filter]').forEach(v=>v.setAttribute('aria-pressed',v.dataset.filter===value));
  renderList();paintRows();
}
all('[data-filter]').forEach(b=>b.onclick=()=>changeFilter(b.dataset.filter));
$('#search').oninput=$('#sort').onchange=()=>{renderList();paintRows()};
function show(d){
  if(!d.open)d.showModal();
  syncMotion();
}
all('dialog').forEach(d=>{
  d.onclose=()=>{syncMotion();if(!document.querySelector('dialog[open]'))selected=null};
  d.onclick=e=>{
    if(e.target!==d)return;
    const b=d.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dismiss(d);
  }
});
all('[data-close]').forEach(b=>b.onclick=()=>dismiss(b.closest('dialog')));
function closeAll(){all('dialog[open]').reverse().forEach(d=>dismiss(d))}
const detail=$('#detail');
const scene=$('#scene'),taskOrb=$('#task-orb'),taskPreview=$('#task-preview'),orbit=$('#orbit-view'),sheet=$('#tasks-view');
let flight=null,taskFocus,navFocus;
const trip=700,expo='cubic-bezier(.16,1,.3,1)';
function centerOf(node){
  const b=node.getBoundingClientRect();
  return {x:(b.left+b.width/2)/innerWidth,y:(b.top+b.height/2)/innerHeight};
}
function finishCamera(){
  const f=flight;
  if(!f)return;
  flight=null;
  clearTimeout(f.guard);
  for(const a of f.layers){
    const element=a.effect.target;
    a.onfinish=a.oncancel=null;
    a.cancel();
    element.style.removeProperty('will-change');
    element.style.removeProperty('transform-origin');
  }
  f.flash?.remove();
  document.body.classList.remove('flying','navigating');
  if(f.kind==='nav'){
    orbit.hidden=view!=='orbit';
    sheet.hidden=view!=='tasks';
    if(!orbit.hidden){window.scrollTo(0,0);drawOrbit()}
    refresh();
  }else{
    detail.classList.remove('returning');
    detail.inert=false;
    if(!f.forward&&detail.open)detail.close();
  }
  syncMotion();scheduleTick();
}
function redirect(forward){
  if(!flight||flight.forward===forward)return;
  if(flight.layers[0].currentTime<=0&&flight.layers[0].playbackRate>0){flight.forward=forward;finishCamera();return}
  flight.forward=forward;
  for(const a of flight.layers)a.reverse();
}
function fly(kind,forward,focus,target){
  const nav=kind==='nav';
  const f=flight={kind,forward,layers:[]};
  if(motionPref.matches||document.hidden||!focus||!scene.animate){finishCamera();return}
  const x=focus.x*innerWidth,y=focus.y*innerHeight;
  const dx=innerWidth/2-x,dy=innerHeight/2-y;
  const base=nav?orbit:scene;
  const incoming=nav?sheet:detail;
  document.body.classList.add('flying');
  // Read all bounds before starting any effects. All layers share a single timeline.
  const rects=new Map();
  const bounds=node=>{
    if(!rects.has(node))rects.set(node,node.getBoundingClientRect());
    return rects.get(node);
  };
  const animate=(node,frames,pivot=false)=>{
    if(!node)return;
    if(pivot){
      const b=bounds(node);
      node.style.transformOrigin=(x-b.left)+'px '+(y-b.top)+'px';
    }
    node.style.willChange=frames.some(k=>k.filter)?'transform, opacity, filter':'transform, opacity';
    const a=node.animate(frames,{duration:trip,fill:'both',direction:forward?'normal':'reverse'});
    f.layers.push(a);
  };
  const snap={transform:'translate3d(0,0,0) scale(1)',opacity:1,filter:'blur(0px)'};
  const dive=(scale,depth=1)=>'translate3d('+dx*depth+'px,'+dy*depth+'px,0) scale('+scale+')';
  const lines=[...incoming.querySelectorAll(nav?'.sheet-title,.filters,.task-row,.empty':':scope > div')].filter(node=>{
    const b=bounds(node);return b.bottom>0&&b.top<innerHeight;
  }).slice(0,12);
  const chrome=[$('.topbar'),$('footer')];
  for(const n of [base,incoming,...chrome,$('#progress'),taskOrb,$('#air')])bounds(n);
  if(target?.isConnected&&bounds(target).width){
    const b=bounds(target);
    f.flash=el('div',target.matches('.face')?'camera-lock round':'camera-lock');
    f.flash.style.cssText='left:'+b.left+'px;top:'+b.top+'px;width:'+b.width+'px;height:'+b.height+'px';
    document.body.append(f.flash);
    animate(f.flash,[{opacity:0},{opacity:1,offset:.055},{opacity:0,offset:.15},{opacity:0}]);
    animate(target,[{transform:'scale(1)'},{transform:'scale(.956)',offset:.063},{transform:'scale(1)',offset:.15},{transform:'scale(1)'}]);
  }
  animate(base,[
    {transform:'none',opacity:1,offset:0},{transform:'translate3d(0,0,0) scale(1)',opacity:1,offset:.09,easing:'cubic-bezier(.45,0,.64,.48)'},
    {transform:dive(1.4,.32),opacity:.65,offset:.32},
    {transform:dive(2.15),opacity:0,offset:.52},
    {transform:dive(2.15),opacity:0}
  ],true);
  if(!orbit.hidden){
    for(const [node,side] of [[taskOrb,-1],[$('#air'),1]]){
      animate(node,[{transform:'translate3d(0,0,0) scale(1)',offset:.09,easing:'cubic-bezier(.48,0,.72,.52)'},
        {transform:'translate3d('+side*innerWidth*.54+'px,0,0) scale(1.52)',offset:.51}]);
    }
    for(const [node,scale] of [[$('#progress'),1.42]]){
      animate(node,[{transform:'scale(1)',offset:.09,easing:'cubic-bezier(.52,0,.7,.44)'},{transform:'scale('+scale+')',offset:.52}],true);
    }
  }
  for(const node of chrome){
    const frames=[{...snap,offset:0},{...snap,offset:.09},
      {transform:dive(nav?1.85:1.4,.35),opacity:0,filter:'blur(1.5px)',offset:.34}];
    if(nav)frames.push({transform:'scale(.84)',opacity:0,filter:'blur(1.5px)',offset:.36,easing:expo},{...snap,offset:1});
    animate(node,frames,true);
  }
  const deep={transform:'scale(.78)',opacity:0,filter:'blur(2px)'};
  animate(incoming,[{...deep,offset:0},{...deep,offset:.27,easing:expo},{...snap,offset:1}],true);
  lines.forEach((node,i)=>{
    const start=.28+i*30/trip;
    const from={opacity:0,transform:'translate3d(0,12px,0) scale(.96)'};
    animate(node,[{...from,offset:0},{...from,offset:start,easing:expo},
      {opacity:1,transform:'translate3d(0,0,0) scale(1)',offset:Math.min(1,start+.32)},
      {opacity:1,transform:'translate3d(0,0,0) scale(1)',offset:1}]);
  });
  const anchor=document.timeline.currentTime;
  if(anchor!==null)for(const layer of f.layers)layer.startTime=anchor;
  f.layers[0].onfinish=()=>{if(flight===f&&f.layers[0].playState==='finished')finishCamera()};
  syncMotion();
}
// Keep the whole task panel on one layer. Closing releases the modal
// immediately, while its non-interactive surface finishes the return trip.
function zoomTask(forward,focus){
  const previous=flight?.kind==='detail'?flight:null;
  const sample=node=>{
    const style=getComputedStyle(node);
    return {transform:style.transform,opacity:style.opacity};
  };
  const interrupted=previous&&[sample(scene),sample(detail)];
  if(previous)finishCamera();
  if(!forward){
    detail.classList.add('returning');
    detail.inert=true;
    detail.close();
  }
  const f=flight={kind:'detail',forward,layers:[]};
  if(!focus||motionPref.matches||!state.prefs.moving||document.hidden||!detail.animate){
    finishCamera();return;
  }
  // A missing finish event must never leave the app transparent or locked.
  const duration=forward?410:315;
  const end=()=>{if(flight===f)finishCamera()};
  f.guard=setTimeout(end,duration+150);
  try{
    document.body.classList.add('flying');
    const box=detail.getBoundingClientRect();
    const dx=focus.x*innerWidth-box.left-box.width/2;
    const dy=focus.y*innerHeight-box.top-box.height/2;
    const rest={transform:'translate3d(0,0,0) scale(1)',opacity:1};
    const pose=(x,y,scale)=>({transform:'translate3d('+x+'px,'+y+'px,0) scale('+scale+')',opacity:0});
    const distant=pose(-dx*.08,-dy*.08,1.09);
    const small=pose(dx,dy,.18);
    const move=(node,from,to)=>{
      node.style.willChange='transform, opacity';
      f.layers.push(node.animate([from,to],{
        duration,fill:'both',easing:forward?'cubic-bezier(.2,.78,.22,1)':'cubic-bezier(.32,.02,.24,1)'
      }));
    };
    move(scene,interrupted?.[0]||(forward?rest:distant),forward?distant:rest);
    move(detail,interrupted?.[1]||(forward?small:rest),forward?rest:small);
    f.layers[1].onfinish=end;
    f.layers[1].oncancel=end;
    syncMotion();
  }catch{end()}
}
function dismiss(d){
  if(!d.open)return;
  if(d!==detail){d.close();return}
  const source=view==='orbit'?taskOrb:
    rows.find(r=>r.t.id===selected)?.badge.closest('button');
  const focus=source?.isConnected&&source.offsetWidth&&!flight?centerOf(source):taskFocus;
  zoomTask(false,focus);
}
detail.addEventListener('cancel',event=>{event.preventDefault();dismiss(detail)});
window.addEventListener('resize',finishCamera);
document.addEventListener('visibilitychange',()=>{if(document.hidden)finishCamera()});
motionPref.addEventListener('change',finishCamera);
// Stable hit regions for the two tabs even while the visible header is in flight.
let tabBoxes=[];
function readTabBoxes(){
  if(!flight)tabBoxes=all('nav a').map(a=>({a,box:a.getBoundingClientRect()}));
}
document.addEventListener('click',e=>{
  if(!flight)return;
  if(flight.kind==='nav'){
    // A persistent toolbar action can finish navigation and run on this click.
    if(e.target.closest('.head-tools button,footer button')){
      finishCamera();return;
    }
    const tab=tabBoxes.find(({box:b})=>e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom);
    e.preventDefault();e.stopImmediatePropagation();
    if(tab)location.hash=tab.a.hash;
  }else if(flight.forward&&e.detail>1&&e.target===detail){
    e.preventDefault();e.stopImmediatePropagation();
  }
},true);

function openDetails(t,target){
  if(detail.open||t.done)return;
  finishCamera();
  selected=t.id;
  paintDialog(t);
  taskFocus=centerOf(target.querySelector('.face')||target);
  show(detail);
  detail.scrollTop=0;
  zoomTask(true,taskFocus);
}
function timerButton(b,t,short){
  b.hidden=t.running;
  put(b,status(t)==='paused'?'Resume':short?'Start':'Start task');
}
function paintDialog(t){
  const ms=remaining(t),st=status(t);
  const stateLabel=({ready:'Ready',running:'In progress',paused:'Paused',done:'Completed'})[st];
  const zen=$('#zen').open;
  const prefix=zen?'#zen-':'#detail-';
  put($(prefix+'title'),t.name);
  put($(prefix+'notes'),t.notes);
  const clock=$(prefix+'time'),time=format(ms);
  if(clock.dataset.readout!==time){
    clock.dataset.readout=time;
    clock.innerHTML=digits(time);
  }
  $(prefix+'arc').style.strokeDashoffset=t.done?0:1-ms/duration(t);
  const limit=t.durationMin>=240||t.done;
  if(zen){
    put($('#zen-state'),stateLabel);
    timerButton($('#zen-start'),t,true);
    put($('#zen-done'),'Complete');
    $('#zen-add').disabled=limit;
    $('#zen-prev').disabled=$('#zen-next').disabled=list().length<2;
  }else{
    put($('#state'),stateLabel);
    put($('#detail-duration'),t.durationMin+' min');
    const plan=planById(t.scheduleId);
    $('#detail-repeat').hidden=!plan;
    if(plan)put($('#detail-repeat span'),repeatText(plan));
    action($('#remove'),'trash',plan?'Skip today':'Delete');
    action($('#task-glyph'),t.icon);
    timerButton($('#start'),t,false);
    action($('#finish'),'check','Complete');
    $('#minus').disabled=t.done||t.durationMin===1||ms<=Math.min(5,t.durationMin-1)*60000;
    $('#plus').disabled=limit;
    $('#restart').disabled=t.done||st==='ready';
  }
}

function selectIcon(k){
  chosen=k;
  all('#icons button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.symbol===chosen));
}
for(const k of choices){
  const b=button('icon-btn',k,k,()=>selectIcon(k));
  $('#icons').append(b);
}
function syncPreset(){
  all('[data-min]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.min===$('#minutes').value));
}
all('[data-min]').forEach(b=>b.onclick=()=>{$('#minutes').value=b.dataset.min;syncPreset()});
$('#minutes').oninput=syncPreset;
$('#name').oninput=()=>$('#name').setCustomValidity('');
const dayButtons=week.map(day=>{
  const b=button('',null,null,()=>{
    b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
    syncRepeat();
  });
  b.textContent=shortDay(day);b.setAttribute('aria-label',weekdayNames[day]);
  b.dataset.day=day;
  $('#weekdays').append(b);
  return b;
});
function selectedDays(){
  return patterns[$('#repeat').value]||dayButtons.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>+b.dataset.day);
}
function syncRepeat(){
  const mode=$('#repeat').value,at=$('#show-at').value,days=selectedDays();
  $('#schedule-fields').hidden=mode==='once';
  $('#weekdays').hidden=mode!=='custom';
  $('#show-at').disabled=mode==='once';
  $('#anytime').disabled=!at;
  $('#save-task').disabled=mode==='custom'&&!days.length;
  if(mode==='once')return;
  const plan=planById(editingPlan);
  const existing=plan&&occurrence(plan.id);
  const unchanged=plan&&plan.at===at&&String(plan.days)===String(days);
  const issued=plan?.issued===state.day&&(existing?status(existing)!=='ready':unchanged)?state.day:'';
  const hint=days.length?nextLabel({days,at,issued})+'. '+(at?'Uses your local time.':'Leave the time blank for all day.'):'Choose at least one day.';
  put($('#schedule-hint'),hint);
}
$('#repeat').onchange=()=>{
  syncRepeat();
  if($('#repeat').value!=='once')$('#editor').scrollTop=$('#editor').scrollHeight;
};
$('#show-at').oninput=syncRepeat;
$('#anytime').onclick=()=>{$('#show-at').value='';syncRepeat()};
function edit(t,plan=planById(t?.scheduleId)){
  const data=plan||t;
  editing=t?.id??null;
  editingPlan=plan?.id??null;
  put($('#edit-title'),plan?'Edit schedule':t?'Edit task':'Add task');
  put($('#save-task'),data?'Save changes':'Add task');
  $('#name').value=data?.name||'';
  $('#name').setCustomValidity('');
  $('#notes').value=data?.notes||'';
  $('#pin').checked=data?.pinned||false;
  $('#minutes').min=t&&!plan&&!t.done?Math.floor((duration(t)-remaining(t))/60000)+1:1;
  $('#minutes').value=data?.durationMin||25;
  const hint=$('#duration-note');
  const inProgress=plan&&t&&status(t)!=='ready';
  hint.hidden=!inProgress&&Number($('#minutes').min)===1;
  put(hint,inProgress?'Duration changes apply to future tasks.':'Choose at least '+$('#minutes').min+' min to keep time already spent.');
  all('[data-min]').forEach(b=>b.disabled=Number(b.dataset.min)<Number($('#minutes').min));
  $('#repeat').value=plan?patternOf(plan.days):'once';
  $('#show-at').value=plan?.at||'';
  const days=plan?.days||[new Date().getDay()];
  dayButtons.forEach(b=>b.setAttribute('aria-pressed',days.includes(+b.dataset.day)));
  syncRepeat();syncPreset();selectIcon(data?.icon||'target');show($('#editor'));
  $('#editor').scrollTop=0;
}
$('#task-form').onsubmit=e=>{
  e.preventDefault();
  const name=$('#name').value.trim().replace(/\s+/g,' ');
  if(!name){$('#name').setCustomValidity('Enter a task name.');$('#name').reportValidity();return}
  let plan=planById(editingPlan);
  let t=plan?occurrence(plan.id):byId(editing);
  if((editingPlan&&!plan)||(!editingPlan&&editing&&!t)){closeAll();notify('Task already removed.');return}
  const fields={name,notes:$('#notes').value.trim(),icon:chosen,pinned:$('#pin').checked};
  const durationMin=Number($('#minutes').value);
  const now=Date.now();
  if($('#repeat').value!=='once'){
    const days=selectedDays();
    if(!days.length)return;
    if(plan&&!t&&(plan.at!==$('#show-at').value||String(plan.days)!==String(days)))plan.issued='';
    if(!plan){
      plan={id:uid(),issued:''};
      state.schedules.push(plan);
    }
    Object.assign(plan,fields,{durationMin,days,at:$('#show-at').value});
    // A ready task may move to a future day. In-progress or finished copies stay intact.
    if(t&&status(t)==='ready'){
      plan.issued='';
      if(nextOccurrence(plan,now)>now){
        state.tasks.splice(state.tasks.indexOf(t),1);
        t=null;
      }
    }
    if(t){
      t.scheduleId=plan.id;
      plan.issued=state.day;
    }
    updateSchedule(now);
    t=occurrence(plan.id);
  }else{
    if(plan){
      state.schedules.splice(state.schedules.indexOf(plan),1);
      if(t)t.scheduleId=null;
      plan=null;
    }
    if(!t){
      t=makeTask({...fields,durationMin});
      state.tasks.push(t);
    }
  }
  if(t&&!t.done){
    Object.assign(t,fields);
    if(!editingPlan||status(t)==='ready')setMinutes(t,durationMin);
  }
  $('#editor').close();
  if(!editing&&!editingPlan||!t||filter==='schedule'&&!plan){
    $('#search').value='';$('#sort').value='default';
    changeFilter(t||pendingToday(now).includes(plan)?'today':'schedule');
  }
  commit(true);
  if(!t&&plan&&view==='tasks'&&filter==='today')all('#task-list .scheduled-later').find(row=>row.dataset.plan===plan.id)?.scrollIntoView({block:'nearest'});
  if(!t&&plan)notify('Scheduled · '+nextLabel(plan).replace('Next · ',''));
};
function removeSchedule(plan){
  const index=state.schedules.indexOf(plan),task=occurrence(plan.id);
  state.schedules.splice(index,1);
  if(task)task.scheduleId=null;
  commit(true);
  notify(task&&!task.done?'Repeat stopped. Today’s task stays.':'Repeat stopped',()=>{
    if(planById(plan.id))return;
    state.schedules.splice(index,0,plan);
    if(task&&byId(task.id)===task)task.scheduleId=plan.id;
    updateSchedule(Date.now());
    commit(true);
  });
}
$('#add-task').onclick=()=>edit(null);
$('#edit').onclick=()=>edit(current());
$('#remove').onclick=()=>{
  const t=current(),index=state.tasks.indexOf(t);
  stop(t);state.tasks.splice(index,1);closeAll();commit(true);
  notify(t.scheduleId?'Skipped for today':'Task removed',()=>{
    if(!byId(t.id)&&(!t.scheduleId||!occurrence(t.scheduleId))){
      state.tasks.splice(index,0,t);
      commit(true);
    }
  });
};
$('#plus').onclick=$('#zen-add').onclick=()=>adjust(5);
$('#minus').onclick=()=>adjust(-5);
$('#restart').onclick=()=>{reset(current());commit()};
$('#start').onclick=$('#zen-start').onclick=()=>startTimer(current());
$('#finish').onclick=$('#zen-done').onclick=()=>complete(current());
const quick=$('#quick'),quickPanel=$('#quick-panel'),query=$('#quick-search');
let budget=0,matchKey='';
function openQuick(){
  query.value='';
  budget=0;
  matchKey='';
  show(quickPanel);
  paintQuick(Date.now());
  quickPanel.scrollTop=0;
  if(matchMedia('(pointer:fine)').matches)query.focus();
}
quick.onclick=openQuick;
query.oninput=()=>paintQuick(Date.now());
for(const b of all('#windows button'))b.onclick=()=>{
  budget=Number(b.value);
  paintQuick(Date.now());
};
function finishLabel(ms,now){
  const d=new Date(ms);
  return (stamp(ms)===stamp(now)?'':'Tomorrow ')+localTime(pad(d.getHours())+':'+pad(d.getMinutes()));
}
function upcomingStart(now){
  const midnight=nextDay(now);
  return state.schedules.filter(p=>p.at).map(p=>({p,due:nextOccurrence(p,now)}))
    .filter(x=>x.due>now&&x.due<Math.max(midnight,now+240*60000)).sort((a,b)=>a.due-b.due)[0];
}
function paintQuick(now){
  const rank=(a,b)=>Number(b.running)-Number(a.running)||priority(a,b)||
    Number(status(b)==='paused')-Number(status(a)==='paused')||remaining(a,now)-remaining(b,now);
  const top=state.tasks.reduce((best,t)=>!t.done&&(!best||rank(t,best)<0)?t:best,null);
  const label=top?.running?'In focus':top?'Next up':'Quick focus';
  put(quick.querySelector('small'),label);
  put(quick.querySelector('b'),top?.name||'Plan a task');
  const aria='Quick focus'+(top?', '+label+' '+top.name:'');
  if(quick.getAttribute('aria-label')!==aria)quick.setAttribute('aria-label',aria);
  if(!quickPanel.open)return;
  const tasks=state.tasks.filter(t=>!t.done).sort(rank);
  const next=upcomingStart(now);
  $('#upcoming').hidden=!next;
  if(next)put($('#upcoming span'),'Scheduled · '+finishLabel(next.due,now)+' · '+next.p.name);
  const term=query.value.trim().toLowerCase();
  const matches=tasks.filter(t=>(!budget||remaining(t,now)<=budget*60000)&&
    (t.name+' '+t.notes).toLowerCase().includes(term));
  const key=JSON.stringify([budget,term,tasks.length,matches.map(t=>[t.id,t.name,t.icon,status(t),t.durationMin,
    finishLabel(now+remaining(t,now),now),now+remaining(t,now)>next?.due])]);
  if(key===matchKey)return;
  matchKey=key;
  for(const b of all('#windows button'))b.setAttribute('aria-pressed',String(Number(b.value)===budget));
  const results=$('#matches'),focused=document.activeElement?.dataset.quickId;
  results.replaceChildren();
  const scale=budget*60000||matches.reduce((n,t)=>Math.max(n,remaining(t,now)),1);
  for(const t of matches){
    const end=now+remaining(t,now);
    const row=el('button','match');
    row.dataset.quickId=t.id;
    if(t.running)row.dataset.live='';
    row.innerHTML=icon(t.icon);
    const text=el('span','match-info');
    text.append(el('b','',t.name),el('small','',(status(t)==='ready'?t.durationMin+' min · ':'')+(t.running?'Ends ':'Finish by ')+finishLabel(end,now)));
    if(end>next?.due)text.append(el('small','overlap','Overlaps scheduled task'));
    const bar=el('span','fit');
    bar.style.setProperty('--fit',100*remaining(t,now)/scale+'%');
    text.append(bar);
    row.append(text,el('span','launch',t.running?'View':status(t)==='paused'?'Resume':'Start'));
    row.onclick=()=>{
      const live=list().find(v=>v.id===t.id);
      if(!live)return paintQuick(Date.now());
      quickPanel.close();
      if(!live.running)startTimer(live);
      focusTask(live);
    };
    results.append(row);
    if(focused===t.id)row.focus({preventScroll:true});
  }
  if(!matches.length){
    results.append(el('p','',!tasks.length?'No open tasks.':term?'No matches. Try another name or time window.':'No tasks fit. Try a longer window.'));
    const add=el('button','secondary','Add task');
    add.onclick=()=>{quickPanel.close();edit(null)};
    results.append(add);
  }
}

function focusTask(t){
  const order=list();
  t=t||order.find(v=>v.running)||order[0];
  if(!t)return;
  selected=t.id;
  finishCamera();detail.close();
  show($('#zen'));paintDialog(t);
}
function stepFocus(step){
  const order=list();
  focusTask(order[(order.indexOf(current())+step+order.length)%order.length]);
}
$('#zen-prev').onclick=()=>stepFocus(-1);
$('#zen-next').onclick=()=>stepFocus(1);
$('#enter-focus').onclick=()=>focusTask(current());
$('#focus').onclick=()=>focusTask();


const transparency=$('#transparency');
function previewSky(value){
  document.documentElement.style.setProperty('--sky-opacity',String((100-value)/100));
  put($('#sky-value'),value+'%');
  transparency.setAttribute('aria-valuetext',value+'% transparent');
}
transparency.oninput=()=>previewSky(transparency.valueAsNumber);
transparency.onchange=()=>{
  state.prefs.transparency=transparency.valueAsNumber;
  previewSky(state.prefs.transparency);
  syncMotion();
  save();
};
function settings(){
  const p=state.prefs;
  $('#scan-hands').checked=p.scanHands!==false;
  $('#hand-dps').value=p.handDps??100;
  put($('#dps-value'),$('#hand-dps').value+'%');
  const side=p.handSide==='right'?'right':'left';
  document.body.dataset.handSide=side;
  for(const button of all('.hand-position button'))button.setAttribute('aria-pressed',String(button.dataset.side===side));
  lastSecond=null;
  for(const id of ['galaxy','moving','twentyfour','sounds'])$('#'+id).checked=p[id];
  $('#sky-control').hidden=!p.galaxy;
  transparency.value=p.transparency;
  previewSky(p.transparency);
  tool($('#sound'),p.sounds?'speaker':'mute',p.sounds?'Sound on':'Sound off');
  $('#sound').setAttribute('aria-pressed',p.sounds);
  $('#sound').dataset.tip=p.sounds?'Mute sound effects':'Enable sound effects';
  if(!p.sounds)hush();
  ringTimer.syncSound();
  $('#volume').value=p.volume;
  $('#volume').disabled=!p.sounds;
  put($('#level'),p.sounds?p.volume+'%':'Muted');
  syncMotion();
}
function change(k,v){
  state.prefs[k]=v;settings();commit();
  if(k==='sounds'&&v){cue();ringTimer.syncSound(true)}
}
for(const button of all('.hand-position button'))button.onclick=()=>change('handSide',button.dataset.side);
$('#scan-hands').onchange=e=>{state.prefs.scanHands=e.target.checked;save()};
$('#hand-dps').oninput=e=>{
  state.prefs.handDps=e.target.valueAsNumber;
  put($('#dps-value'),state.prefs.handDps+'%');
};
$('#hand-dps').onchange=()=>save();
$('#volume').oninput=e=>put($('#level'),e.target.value+'%');
$('#volume').onchange=e=>{
  state.prefs.volume=e.target.valueAsNumber;
  save();ringTimer.syncSound();cue();
};
$('#sound').onclick=()=>change('sounds',!state.prefs.sounds);
$('[data-open="settings"]').onclick=()=>show($('#settings'));
for(const id of ['galaxy','moving','twentyfour','sounds'])$('#'+id).onchange=e=>change(id,e.target.checked);
motionPref.addEventListener('change',()=>change('moving',!motionPref.matches));
// Browser fullscreen and the compact orbit are independent. The browser may
// leave fullscreen through Escape, a system gesture or a change of tab.
const fullscreenButton=$('#fullscreen');
const fullElement=()=>document.fullscreenElement||document.webkitFullscreenElement;
function syncFullscreen(){
  const active=!!fullElement();
  tool(fullscreenButton,active?'collapse':'expand',active?'Exit fullscreen':'Enter fullscreen');
  fullscreenButton.setAttribute('aria-pressed',String(active));
  document.body.classList.toggle('is-fullscreen',active);
  requestAnimationFrame(()=>{
    finishCamera();
    drawOrbit();
    readTabBoxes();
    syncMotion();
  });
}
async function toggleFullscreen(){
  const root=document.documentElement;
  const exiting=!!fullElement();
  const method=exiting?document.exitFullscreen||document.webkitExitFullscreen:
    root.requestFullscreen||root.webkitRequestFullscreen;
  try{
    if(!method)throw new Error('Fullscreen unavailable');
    await method.call(exiting?document:root);
    syncFullscreen();
  }catch{
    if(exiting)notify('Use your browser controls to exit fullscreen.');
    else if(view==='orbit'){
      expand(true);
      notify('Fullscreen unavailable. Navigation hidden instead.');
    }else notify('This browser does not support fullscreen here.');
  }
}
fullscreenButton.onclick=toggleFullscreen;
for(const event of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(event,syncFullscreen);
syncFullscreen();
function expand(on){
  document.body.classList.toggle('expanded',on);
  tool($('#expand'),on?'collapse':'panels',on?'Show navigation':'Hide navigation');
  drawOrbit();
}
$('#expand').onclick=()=>expand(!document.body.classList.contains('expanded'));
const previewList=$('#preview-list'),previewOpen=$('#preview-open'),gestureHint=$('#preview-gesture');
let previewKey,previewFlight,spreadStart,enteringPreview=false;
let previewTarget='tasks',mapReturn='orbit',releaseMapGrip=false;
const mapTab=$('nav [data-view="map"]'),mapPreview=$('#map-preview');
const previewMotion=()=>state.prefs.moving&&!motionPref.matches&&!!taskPreview.animate;
function paintPreview(done,total){
  const upcoming=pendingToday(),count=total-done+upcoming.length;
  put(taskOrb.querySelector('b'),String(count));
  taskOrb.querySelector('.reading').style.strokeDashoffset=total?100-100*done/total:100;
  if(!taskPreview.open||previewTarget!=='tasks')return;
  const items=[...list().map(t=>[t.name,t.running?'Running':t.durationMin+' min']),
    ...upcoming.map(p=>[p.name,localTime(p.at)])];
  if(!items.length)items.push([done?'All tasks complete':'No tasks today','']);
  const key=JSON.stringify(items);
  if(key===previewKey)return;
  previewKey=key;
  previewList.replaceChildren(...items.map(([name,time])=>{
    const row=el('li');
    row.append(el('span','',name),el('small','',time));
    return row;
  }));
}
const entryPinch=.50,entryHold=.68;
let spreadSeen=0,spreadReady=false;
function resetSpread(){
  spreadStart=null;
  spreadSeen=0;
  spreadReady=false;
  taskPreview.style.removeProperty('--spread');
}
function previewStatus(message){
  gestureHint.classList.toggle('waiting',!message);
  put(gestureHint.querySelector('span'),message||'Show both hands');
}
const taskHands=$('#task-hands');
function previewInput(){
  taskHands.width=0;
  previewStatus();
  resetSpread();
  previewOpen.hidden=!$('#hand-bar').hidden;
  gestureHint.hidden=!previewOpen.hidden;
  taskPreview.classList.toggle('tracking',previewOpen.hidden&&previewMotion());
}
new MutationObserver(previewInput).observe($('#hand-bar'),{attributes:true,attributeFilter:['hidden']});
taskOrb.onclick=()=>showPreview('tasks');
mapTab.onclick=event=>{
  event.preventDefault();
  showPreview('map');
};
$('#map-back').onclick=()=>{location.hash=mapReturn};
function showPreview(target){
  if(taskPreview.open||view==='map')return;
  previewTarget=target;
  if(audioContext&&state.prefs.sounds)prepareUIClip('task-zoom',audioContext);
  const map=target==='map';
  taskPreview.classList.remove('opening');
  taskPreview.classList.toggle('map-entry',map);
  mapPreview.hidden=!map;
  previewList.hidden=map;
  put($('#preview-title'),map?'World map':'Today’s tasks');
  put(previewOpen,map?'Open map':'Open today’s tasks');
  taskPreview.querySelector('[data-close]').setAttribute('aria-label',map?'Close map preview':'Close task preview');
  previewInput();
  show(taskPreview);
  if(map)earth.preview();
  else{
    const {done,total}=dailyCounts();
    paintPreview(done,total);
    previewList.scrollTop=0;
  }
  if(!previewMotion())return;
  const a=(map?mapTab:taskOrb).getBoundingClientRect(),b=taskPreview.getBoundingClientRect();
  const x=a.left+a.width/2-b.left-b.width/2,y=a.top+a.height/2-b.top-b.height/2;
  previewFlight=taskPreview.animate([{transform:'translate('+x+'px,'+y+'px) scale(.22)',opacity:0},
    {transform:'none',opacity:1}],{duration:460,easing:expo});
};
taskPreview.addEventListener('close',()=>{
  if(taskPreview.open)return;
  taskPreview.classList.remove('opening');
  previewFlight?.cancel();previewFlight=null;
  resetSpread();
});
// A single non-interactive layer masks the route change while the two panes part.
let taskDoor=null;
function revealView(destination){
  taskDoor=el('div','task-door');
  const layer=taskDoor;
  layer.setAttribute('aria-hidden','true');
  document.body.append(layer);
  for(const side of [-1,1]){
    const pane=el('div');
    layer.append(pane);
    pane.animate([
      {transform:'translateX(0)',opacity:1},
      {transform:'translateX('+side*102+'%)',opacity:0}
    ],{duration:590,easing:'cubic-bezier(.55,0,.18,1)',fill:'forwards'});
  }
  const arrival=destination.animate([
    {opacity:.2,transform:'scale(.84)'},
    {opacity:1,transform:'none'}
  ],{duration:640,easing:'cubic-bezier(.22,.65,.2,1)'});
  arrival.onfinish=arrival.oncancel=()=>{
    layer.remove();
    if(taskDoor===layer)taskDoor=null;
  };
}
function enterPreview(){
  if(!taskPreview.open||enteringPreview)return;
  enteringPreview=true;
  const finish=()=>{
    if(!taskPreview.open){enteringPreview=false;return}
    if(previewTarget==='tasks'){
      $('#search').value='';
      changeFilter('today');
    }
    location.hash=previewTarget;
  };
  if(!previewMotion()){finish();return}
  const start=getComputedStyle(taskPreview).transform;
  previewFlight?.cancel();
  taskPreview.classList.add('opening');
  previewFlight=taskPreview.animate([{transform:start,opacity:1},{transform:'scale(1.28)',opacity:1}],
    {duration:205,easing:'cubic-bezier(.32,0,.68,1)',fill:'forwards'});
  previewFlight.onfinish=finish;
  previewFlight.oncancel=()=>{if(location.hash!=='#'+previewTarget)enteringPreview=false};
}
previewOpen.onclick=enterPreview;
function previewZoomPair(hands,aspect,now){
  if(enteringPreview)return true;
  // Preserve progress during a brief occlusion. Never advance from stale landmarks.
  if(spreadStart!=null&&now-spreadSeen>220)resetSpread();
  if(hands.length<2){
    if(spreadStart!=null){spreadReady=false;return true}
    previewStatus();
    return false;
  }
  const distance=(a,b)=>Math.hypot((a.x-b.x)*aspect,a.y-b.y);
  const palm=h=>Math.max(.025,distance(h[5],h[17]),distance(h[0],h[9])*.78);
  const gaps=hands.map(h=>distance(h[4],h[8])/palm(h));
  const held=gaps.filter(gap=>gap<(spreadStart==null?entryPinch:entryHold)).length;
  if(held<2){
    spreadReady=false;
    if(spreadStart!=null&&now-spreadSeen<140)return true;
    resetSpread();
    previewStatus(held?'Pinch with your other hand':'Pinch both hands, then spread apart');
    return true;
  }
  const span=distance(hands[0][9],hands[1][9]);
  if(spreadStart==null){
    // Scale the movement to palm size, so distant users can make a smaller gesture.
    const travel=clamp((palm(hands[0])+palm(hands[1]))*.26,.048,.095);
    spreadStart={span,travel};
  }
  spreadSeen=now;
  spreadStart.span=Math.min(spreadStart.span,span);
  const progress=clamp((span-spreadStart.span)/spreadStart.travel,0,1);
  previewStatus('Keep pinching and spread apart');
  taskPreview.style.setProperty('--spread',progress);
  // A single noisy position cannot trigger navigation.
  if(spreadReady&&progress>=.9){cue('task-zoom');enterPreview()}
  spreadReady=progress>=1;
  return true;
}
function route(event){
  const next=location.hash==='#map'?'map':location.hash==='#news'?'news':location.hash==='#tasks'?'tasks':'orbit';
  if(next==='orbit'&&location.hash&&location.hash!=='#orbit')location.replace('#orbit');
  if(event&&next===view)return;
  finishCamera();
  if(taskPreview.open)taskPreview.close();
  sheet.hidden=next!=='tasks';
  taskDoor?.remove();
  const reveal=enteringPreview&&next===previewTarget&&previewMotion();
  releaseMapGrip=enteringPreview&&next==='map'&&!$('#hand-bar').hidden;
  if(next==='map'&&view!=='map')mapReturn=view;
  enteringPreview=false;
  view=next;
  newsFeed.sync();
  document.body.dataset.view=view;
  all('[data-view]').filter(e=>e!==document.body).forEach(a=>{
    const on=a.dataset.view===view;
    if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    $('#'+a.dataset.view+'-view').hidden=!on;
  });
  expand(false);
  earth.sync();
  if(reveal)revealView($('#'+next+'-view'));
  if(next==='map')$('#globe').focus({preventScroll:true});
  if(view==='tasks'){renderList();sheet.scrollTop=0}
  if(view==='orbit')drawOrbit();
  refresh();syncMotion();scheduleTick();
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
// The shortcut is private to this tab. Leave Shift+R available for typing.
function setRed(on){
  document.documentElement.classList.toggle('red',on);
  $('meta[name="theme-color"]').content=on?'#040000':'#070707';
}
try{setRed(sessionStorage.getItem('orbit.red')==='on')}catch{}
document.addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||e.repeat||e.isComposing||e.target.isContentEditable)return;
  if(e.shiftKey&&e.key.toLowerCase()==='r'&&!e.target.matches('textarea,input:not([type=checkbox])')){
    e.preventDefault();
    const on=!document.documentElement.classList.contains('red');
    setRed(on);
    try{sessionStorage.setItem('orbit.red',on?'on':'off')}catch{}
    cue(on?'red-on':'click');
    return;
  }
  if(flight&&e.key!=='Escape'&&!['1','2','4','5'].includes(e.key)){e.preventDefault();return}
  if(e.target.matches('input,textarea,select')){
    if(e.key==='Escape'&&!$('dialog[open]'))e.target.blur();
    return;
  }
  if($('dialog[open]'))return;
  const k=e.key.toLowerCase();
  if(view==='map'){
    if(k==='escape')location.hash=mapReturn;
    return;
  }
  if(k==='5'){showPreview('map');return}
  if(k==='escape'){if(view!=='orbit')location.hash='orbit';else expand(false)}
  if(k==='n'){e.preventDefault();edit(null)}
  if(k==='f')focusTask();
  if(k==='q'){e.preventDefault();openQuick()}
  const destination={1:'orbit',2:'tasks',4:'news'}[k];
  if(destination)location.hash=destination;
});
// Reuse the app's audio context, but keep the escapement and alarm independent
// of the short UI voice. Schedule both against the audio clock, not page paints.
const clockSound=(()=>{
  let samples,output,ticks,countdown,bell,scheduled=0;
  function render(ctx){
    // GarageBand exports, trimmed at their quiet edges. Keep the ending stereo.
    function clip(channels,level){
      const data=channels.map(unpackClip);
      const buf=ctx.createBuffer(data.length,data[0].length,44100);
      data.forEach((samples,c)=>{
        const out=buf.getChannelData(c);
        for(let i=0;i<samples.length;i++)out[i]=samples[i]*level;
      });
      return buf;
    }
    return {loop:clip(foley.pulse,.32),countdown:clip(foley.countdown,.85),alarm:clip(foley.ending,.75)};
  }
  function stop(){
    scheduled=0;
    if(!output)return;
    const bus=output,now=audioContext.currentTime;
    const nodes=[ticks,countdown,bell].filter(Boolean);
    output=ticks=countdown=bell=null;
    // Leave the graph connected until the playing waveform reaches silence.
    bus.gain.setTargetAtTime(0,now,.006);
    let pending=nodes.length;
    for(const node of nodes){
      const cleanup=()=>{
        node.onended=null;
        node.disconnect();
        if(!--pending)bus.disconnect();
      };
      if(node.startAt>now||audioContext.state!=='running'){
        node.onended=null;node.stop();cleanup();
      }else{
        node.onended=cleanup;
        node.stop(now+.06);
      }
    }
  }
  // Map wall time to the sample reaching the speakers now, including device latency.
  function audibleTime(ctx){
    const stamp=ctx.getOutputTimestamp?.();
    if(stamp?.performanceTime>0&&stamp.contextTime>0){
      const elapsed=(performance.now()-stamp.performanceTime)/1000;
      if(elapsed>=0&&elapsed<.5)return stamp.contextTime+elapsed;
    }
    return ctx.currentTime-(ctx.outputLatency||0)-(ctx.baseLatency||0);
  }
  function sync(end,gesture=false){
    if(!state.prefs.sounds){stop();return}
    try{
      if(output)output.gain.setTargetAtTime(Math.pow(state.prefs.volume/100,1.5),audioContext.currentTime,.012);
      if(!end||end<=Date.now())return;
      const Context=window.AudioContext||window.webkitAudioContext;
      if(!Context||(!audioContext&&!gesture))return;
      const ctx=getAudio(Context);
      if(ctx.state!=='running'){
        if(gesture)ctx.resume().then(()=>{if(ctx.state==='running')ringTimer.syncSound()}).catch(()=>{});
        return;
      }
      if(!foley.pulse||!foley.ending||!foley.countdown){warmAudio();return}
      samples??=render(ctx);
      const wall=Date.now(),now=ctx.currentTime;
      const at=audibleTime(ctx)+(end-wall)/1000;
      if(scheduled===end&&Math.abs(bell.startAt-at)<.04)return;
      if(at<=now)return;
      stop();
      scheduled=end;
      output=ctx.createGain();
      output.gain.value=Math.pow(state.prefs.volume/100,1.5);
      output.connect(ctx.destination);
      function source(buffer){
        const node=ctx.createBufferSource();
        node.buffer=buffer;
        if(buffer===samples.loop){
          // A timer can end between two marks. Fade only the pulse at zero.
          const tail=ctx.createGain();
          tail.gain.setValueAtTime(1,Math.max(now,at-.025));
          tail.gain.linearRampToValueAtTime(0,at);
          node.connect(tail);tail.connect(output);
        }else node.connect(output);
        return node;
      }
      ticks=source(samples.loop);
      ticks.loop=true;
      // The seconds ring uses whole wall-clock seconds. Project 7 reaches
      // its audible attack about 60 ms into its one-second recording.
      const attack=.06;
      const boundary=Math.floor(wall/1000)*1000+1000;
      const first=at-(end-boundary)/1000-attack;
      if(first+attack<at&&first+attack>now){
        const start=Math.max(now,first);
        ticks.start(start,start-first);
        ticks.stop(at);
      }else if(first+1+attack<at){
        ticks.start(first+1);
        ticks.stop(at);
      }else{ticks.disconnect();ticks=null}
      // Three equal one-second regions share the alarm deadline, even after resume.
      countdown=source(samples.countdown);
      countdown.startAt=Math.max(now,at-3);
      countdown.start(countdown.startAt,Math.max(0,now-(at-3)));
      bell=source(samples.alarm);
      bell.startAt=at;
      const alarm=bell;
      bell.onended=()=>{
        if(bell!==alarm)return;
        alarm.disconnect();ticks?.disconnect();countdown?.disconnect();output.disconnect();
        output=ticks=countdown=bell=null;scheduled=0;
      };
      bell.start(at);
    }catch{stop()}
  }
  return {sync,stop};
})();
// Independent of the checklist. Only the absolute deadline survives a reload.
const ringTimer=(()=>{
  const panel=$('#break-panel'),choices=$('#break-choices'),activePanel=$('#break-active');
  const core=$('#core'),track=$('#timer-track'),arc=$('#timer-arc'),point=$('#timer-point');
  const preview=$('#timer-preview'),stop=$('#timer-stop'),storage='orbit.ringDeadline';
  let sweep=15,deadline=0,alarm,minutes=15,pointer=null,bounds,setting=false,hint=false;
  try{
    const saved=Number(sessionStorage.getItem(storage));
    if(Number.isFinite(saved)&&saved>0&&saved<=Date.now()+3600000)deadline=saved;
    else sessionStorage.removeItem(storage);
  }catch{}
  function saveDeadline(value){
    deadline=value;
    try{if(value)sessionStorage.setItem(storage,String(value));else sessionStorage.removeItem(storage)}catch{}
    clearTimeout(alarm);
    if(value)alarm=setTimeout(finish,Math.max(0,value-Date.now()));
  }
  function finish(){
    if(!deadline)return;
    if(Date.now()<deadline){saveDeadline(deadline);return}
    saveDeadline(0);
    paint(Date.now());
    if(saver.open)wake();
    notify('Timer finished');
  }
  function paint(now){
    const remaining=deadline-now;
    if(deadline&&remaining<=0)return finish();
    if(panel.open){
      choices.hidden=!!deadline;
      activePanel.hidden=!deadline;
      if(deadline)put($('#break-clock'),format(remaining));
    }
    stop.hidden=!deadline;
    core.classList.toggle('timed',!!deadline);
    if(deadline){
      if(now%30000<1000&&remaining>1500)syncSound();
      const time=format(remaining);
      put(stop.firstElementChild,time);
      stop.setAttribute('aria-label','Cancel timer, '+time+' remaining');
    }
    const active=setting||hint;
    core.classList.toggle('setting',setting);
    core.classList.toggle('timer-hint',hint&&!setting);
    preview.hidden=!active;
    point.toggleAttribute('hidden',!active);
    arc.toggleAttribute('hidden',!active&&!deadline);
    if(!active&&!deadline)return;
    const amount=active?sweep:remaining/60000;
    arc.setAttribute('stroke-dasharray',amount+' 60');
    if(!active)return;
    point.setAttribute('transform','rotate('+amount*6+')');
    track.setAttribute('aria-valuenow',minutes);
    put(preview.firstElementChild,minutes+':00');
    put(preview.lastElementChild,setting?(pointer===null?'Enter to start':'Release to start'):'Drag · '+minutes+' min');
  }
  function pick(e){
    const x=e.clientX-bounds.left-bounds.width/2,y=e.clientY-bounds.top-bounds.height/2;
    if(Math.hypot(x,y)<bounds.width*.15)return;
    const value=(Math.atan2(x,-y)*30/Math.PI+60)%60;
    sweep=value<.5?60:value;
    minutes=clamp(Math.round(sweep),1,60);
  }
  // Reversed Track Tamer, with a short release between gestures.
  let dragClip,dragVoice;
  function quietDrag(){
    if(!dragVoice)return;
    const {source,gain}=dragVoice,now=audioContext.currentTime;
    dragVoice=null;
    gain.gain.setTargetAtTime(0,now,.012);
    source.stop(now+.075);
  }
  function dragSound(previous){
    if(!setting||pointer===null||Math.abs(previous-sweep)<.005||document.hidden||!state.prefs.sounds)return;
    if(!dragVoice){
      const Context=window.AudioContext||window.webkitAudioContext;
      if(!Context)return;
      const ctx=getAudio(Context);
      if(ctx.state!=='running')ctx.resume().catch(()=>{});
      if(!dragClip){
        if(!foley.drag){loadClip("drag",2);return}
        const data=foley.drag.map(unpackClip);
        dragClip=ctx.createBuffer(2,data[0].length,44100);
        // Blend the tail into the opening before the recording fades out.
        data.forEach((samples,i)=>{
          const channel=dragClip.getChannelData(i);
          channel.set(samples);
          const end=Math.floor(5.7*44100),fade=4410;
          for(let j=0;j<fade;j++){
            const t=j/fade*Math.PI/2;
            channel[end-fade+j]=samples[end-fade+j]*Math.cos(t)+samples[j]*Math.sin(t);
          }
        });
      }
      const source=ctx.createBufferSource(),gain=ctx.createGain();
      source.buffer=dragClip;source.loop=true;source.loopStart=.1;source.loopEnd=5.7;
      source.connect(gain).connect(ctx.destination);
      gain.gain.value=0;
      gain.gain.setTargetAtTime(.624*Math.pow(state.prefs.volume/100,1.5),ctx.currentTime,.012);
      source.onended=()=>{source.disconnect();gain.disconnect()};
      source.start();dragVoice={source,gain};
    }

  }
  function reset(){
    quietDrag();
    const id=pointer;
    pointer=null;setting=hint=false;
    if(typeof id==='number'&&track.hasPointerCapture(id))track.releasePointerCapture(id);
    paint(Date.now());
  }
  function start(){
    saveDeadline(Date.now()+minutes*60000);
    reset();syncSound(true);
  }
  track.onpointerenter=e=>{
    if(state.prefs.sounds)warmAudio();
    if(deadline||setting||e.pointerType!=='mouse')return;
    bounds=core.getBoundingClientRect();hint=true;pick(e);paint(Date.now());
  };
  track.onpointerleave=()=>{if(hint&&!setting)reset()};
  track.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||pointer!==null)return;
    e.preventDefault();
    if(deadline){notify('Press × on the countdown to cancel this timer');return}
    bounds=core.getBoundingClientRect();
    pointer=e.pointerId;track.setPointerCapture(pointer);
    setting=true;hint=false;pick(e);paint(Date.now());
  };
  track.onpointermove=e=>{
    if(pointer!==e.pointerId&&!hint)return;
    const last=sweep;pick(e);
    if(last!==sweep){dragSound(last);paint(Date.now())}
  };
  track.onpointerup=e=>{
    if(pointer!==e.pointerId)return;
    pick(e);start();
  };
  track.onlostpointercapture=track.onpointercancel=e=>{if(pointer===e.pointerId)reset()};
  track.onfocus=()=>{
    if(!deadline&&track.matches(':focus-visible')){setting=true;hint=false;paint(Date.now())}
  };
  track.onblur=()=>{if(pointer===null)reset()};
  track.onkeydown=e=>{
    const change={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,Home:1-minutes,End:60-minutes};
    if(e.key in change){
      e.preventDefault();
      if(deadline)return stop.focus();
      sweep=minutes=clamp(minutes+change[e.key],1,60);setting=true;hint=false;paint(Date.now());
    }else if(e.key==='Enter'||e.key===' '){
      e.preventDefault();
      if(!e.repeat)deadline?stop.focus():start();
    }
  };
  window.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&(hint||setting)){e.preventDefault();e.stopPropagation();reset();track.blur()}
  },true);
  for(const event of ['blur','resize','hashchange'])window.addEventListener(event,reset);
  document.addEventListener('visibilitychange',reset);
  function syncSound(gesture=false){if(!state.prefs.sounds)quietDrag();clockSound.sync(deadline,gesture)}
  function cancel(){clockSound.stop();saveDeadline(0);reset()}
  stop.onclick=cancel;
  $('#break-cancel').onclick=()=>{cancel();$('#break-grid button').focus()};
  $('#timer-presets').onclick=()=>{
    quickPanel.close();
    reset();
    show(panel);scheduleTick();
    paint(Date.now());
    $(deadline?'#break-cancel':'#break-grid button').focus();
  };
  for(const duration of [1,3,5,10,15,20,25,30,45,60]){
    const preset=button('secondary',null,null,()=>{
      if(deadline)return;
      minutes=sweep=duration;
      panel.close();
      start();
      if(view!=='orbit')location.hash='orbit';
    });
    preset.setAttribute('aria-label','Start '+duration+' minute break');
    preset.append(el('span','',duration),el('small','','min'));
    $('#break-grid').append(preset);
  }
  // A restored timer may need a user gesture to resume browser audio.
  for(const event of ['pointerdown','keydown'])document.addEventListener(event,()=>{
    if(deadline&&audioContext?.state!=='running')syncSound(true);
  },true);
  function cancelDrag(){if(pointer!==null)reset()}
  window.addEventListener('blur',cancelDrag);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelDrag();else syncSound()});
  if(deadline)saveDeadline(deadline);
  function handDrag(mode,x,y){
    if(mode==='begin'&&!deadline&&pointer===null){
      bounds=core.getBoundingClientRect();pointer='hand';setting=true;hint=false;
    }
    if(pointer!=='hand')return;
    if(mode==='cancel'){reset();return}
    const last=sweep;
    pick({clientX:x,clientY:y});
    if(mode==='move')dragSound(last);
    if(mode==='end')start();else paint(Date.now());
  }
  return {paint,syncSound,handDrag,resumeDrag:()=>dragSound(sweep-1),panelOpen:()=>panel.open};
})();

const longDate=new Intl.DateTimeFormat('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'});
let lastDate='';
function refresh(){
  const now=Date.now(),date=new Date(now),hour=date.getHours();
  const h24=state.prefs.twentyfour;
  const hhmm=pad(h24?hour:(hour%12||12))+':'+pad(date.getMinutes());
  const clock=$('#clock');
  const suffix=h24?'':hour>=12?'PM':'AM';
  if(clock.dataset.minute!==hhmm+suffix){
    clock.dataset.minute=hhmm+suffix;
    clock.innerHTML=digits(hhmm)+(suffix?'<span>'+suffix+'</span>':'');
    clock.dateTime=pad(hour)+':'+pad(date.getMinutes());
    clock.setAttribute('aria-label',('Local time '+hhmm+' '+suffix).trim());
  }
  if(view==='orbit'&&!$('dialog[open]'))syncSeconds(now);
  if(lastDate!==stamp(now)){
    lastDate=stamp(now);
    const label=longDate.format(date);
    all('.today').forEach(e=>put(e,label));
    $('#date').dateTime=lastDate;
    const dateLabel=$('#date');
    dateLabel.textContent=label.slice(0,-6).replace(', ',' · ');
    dateLabel.append(el('span','',label.slice(-6)));
  }
  const {done,total}=dailyCounts();
  paintProgress(done,total);
  paintPreview(done,total);
  ringTimer.paint(now);
  paintQuick(now);
  if(view==='tasks')paintRows();
  $('#focus').disabled=done===total;
  if(current()&&($('#detail').open||$('#zen').open))paintDialog(current());
}
// While idle, update only the saver and real deadlines once per second. Hidden tabs do no drawing.
const idleDelay=6*60*1000;
let clockHandle,lastInput=Date.now(),dirty=false,shieldClick=false;
function paintSaver(now){
  const date=new Date(now),hour=date.getHours(),h24=state.prefs.twentyfour;
  const time=pad(h24?hour:hour%12||12)+':'+pad(date.getMinutes());
  const sec=date.getSeconds(),ring=$('#saver-seconds');
  if(!ring.childElementCount){
    for(const path of $('#seconds').children){
      const mark=path.cloneNode(false);
      mark.removeAttribute('style');mark.removeAttribute('class');
      ring.append(mark);
    }
  }
  if(Number(ring.dataset.second)!==sec){
    const previous=Number(ring.dataset.second);
    if(sec===previous+1)ring.children[previous].setAttribute('class','elapsed');
    else for(let i=0;i<60;i++)ring.children[i].setAttribute('class',i<sec?'elapsed':'');
    ring.children[sec].setAttribute('class','current');
    ring.dataset.second=sec;
    $('.saver-light').style.transform='rotate('+sec*6+'deg)';
  }
  const clock=$('#saver-clock');
  const suffix=h24?'':hour>=12?'PM':'AM';
  if(clock.dataset.face!==time+suffix){
    clock.dataset.face=time+suffix;
    clock.dateTime=pad(hour)+':'+pad(date.getMinutes());
    clock.setAttribute('aria-label',(time+' '+suffix).trim());
    clock.innerHTML=digits(time)+(suffix?'<small>'+suffix+'</small>':'');
  }
  // Change the static composition slightly on the minute, without an animation loop.
  const minute=Math.floor(now/60000);
  if(state.prefs.moving){
    $('.saver-body').style.transform='translate('+((minute%7-3)*2)+'px,'+((minute%5-2)*2)+'px)';
  }
}
function sleep(now){
  if(saver.open)return;
  handControl.stop();
  saver.showModal();
  document.body.classList.add('asleep');
  syncMotion();
  paintSaver(now);
}
function wake(){
  lastInput=Date.now();
  document.body.classList.remove('asleep');
  if(saver.open)saver.close();
  tick();
  syncMotion();
}
$('#preview').onclick=()=>{sleep(Date.now());scheduleTick()};
saver.oncancel=e=>{e.preventDefault();wake()};
saver.onclose=()=>{if(document.body.classList.contains('asleep'))wake()};
function interact(e){
  if(e.type==='pointerdown'||e.type==='keydown')shieldClick=false;
  if(e.type==='click'&&shieldClick){
    shieldClick=false;e.preventDefault();e.stopImmediatePropagation();return;
  }
  lastInput=Date.now();
  if(!saver.open)return;
  if(e.type==='pointerdown')shieldClick=true;
  if(e.cancelable&&e.type!=='pointermove')e.preventDefault();
  e.stopImmediatePropagation();
  wake();
}
for(const event of ['pointerdown','pointermove','keydown','click','wheel','input']){
  window.addEventListener(event,interact,{capture:true,passive:event==='pointermove'});
}
function scheduleTick(){
  clearTimeout(clockHandle);
  if(document.hidden)return;
  const now=Date.now();
  const live=saver.open||view==='orbit'||ringTimer.panelOpen()||state.tasks.some(t=>t.running);
  const interval=live?1000:60000;
  let next=now+interval-now%interval;
  if(!saver.open)next=Math.min(next,lastInput+idleDelay);
  for(const t of state.tasks)if(t.running)next=Math.min(next,t.endAt);
  clockHandle=setTimeout(tick,Math.max(10,next-now));
}
function tick(){
  if(document.hidden)return;
  const now=Date.now();
  if(!saver.open&&now-lastInput>=idleDelay)sleep(now);
  const {changed,finished}=settle(now);
  if(changed){save();dirty=true}
  if(saver.open)paintSaver(now);
  else{
    if(dirty){
      dirty=false;
      reconcileDialogs();settings();
      if(view==='tasks')renderList();
    }
    refresh();
  }
  announceFinished(finished);
  scheduleTick();
}
function syncVisibility(){
  clearTimeout(clockHandle);
  if(!document.hidden)tick();
  syncMotion();
}
document.addEventListener('visibilitychange',syncVisibility);
window.addEventListener('pageshow',syncVisibility);
window.addEventListener('storage',e=>{
  if(e.key!==key||!e.newValue)return;
  const latest=read();if(!latest)return;
  state=load(latest);dirty=true;
  if(!document.hidden)tick();
});
const earth=(()=>{
  const root=$('#map-view'),canvas=$('#globe'),c=canvas.getContext('2d'),select=$('#map-country');
  const loader=$('#map-loading'),guide=$('#map-guide'),touches=new Map();
  let countries,projection,path,grid,loading=false,frame,settle,previous,selected=null;
  let lon=103,lat=21,zoom=1,radius=1,cx,cy,grab=null,two=false;
  const active=()=>view==='map'&&!document.hidden&&!$('dialog[open]');
  const visible=()=>view==='map'&&!document.hidden;
  const norm=n=>((n+540)%360+360)%360-180;
  function hint(){
    put(guide,$('#hand-bar').hidden?'Drag to rotate · Scroll or pinch to zoom · Tap a country':
      previous?.mode==='zoom'?'Zoom · Spread or bring your pinches together':
      previous?.mode==='left'?'Left hand holding · Move your right hand to rotate':
      previous?.mode==='right'?'Right hand holding · Move your left hand to rotate':
      'Hold one pinch to rotate · Hold both to zoom');
  }
  function load(){
    if(loading||countries)return;
    loading=true;loader.hidden=false;loader.lastElementChild.hidden=true;
    put(loader.firstElementChild,'Loading Earth');
    const dataURL='globe-data.js?v=2299162b9982';
    function script(src){
      return new Promise((resolve,reject)=>{
        const el=document.createElement('script');
        el.src=src;el.onload=resolve;el.onerror=reject;
        document.head.append(el);
      });
    }
    const library=window.readGlobeShape?Promise.resolve():script('earth.js?v=9477db77328a');
    async function geometry(){
      if(window.Worker){
        let worker;
        try{
          worker=new Worker(dataURL);
          return await new Promise((resolve,reject)=>{
            worker.onmessage=e=>e.data?resolve(e.data):reject();
            worker.onerror=e=>{e.preventDefault();reject()};
          });
        }catch{/* Use the same geometry with cooperative scheduling. */}
        finally{worker?.terminate()}
      }
      await library;
      if(!window.prepareGlobe)await script(dataURL);
      return prepareGlobe();
    }
    Promise.all([library,geometry()]).then(([,data])=>{
      countries=window.earthData=data;
      loading=false;
      projection=d3.geoOrthographic().clipAngle(90).precision(.35);
      path=d3.geoPath(projection,c);
      grid=d3.geoGraticule().step([15,15])();
      const fragment=document.createDocumentFragment();
      for(const item of [...countries].sort((a,b)=>a.name.localeCompare(b.name))){
        fragment.append(new Option(item.name,item.name));
      }
      select.append(fragment);
      if(taskPreview.open&&previewTarget==='map')preview();
      request();
    }).catch(()=>{
      loading=false;countries=null;
      put(loader.firstElementChild,'Map data unavailable');loader.lastElementChild.hidden=false;
    });
  }
  // Render one small preview from the same borders without running a second animation loop.
  function preview(){
    if(!countries){load();return}
    const ctx=mapPreview.getContext('2d');
    ctx.clearRect(0,0,460,360);
    const project=d3.geoOrthographic().translate([230,180]).scale(151).rotate([-lon,-lat]);
    const trace=d3.geoPath(project,ctx);
    ctx.strokeStyle='#fff';ctx.lineWidth=1.8;
    ctx.beginPath();trace({type:'Sphere'});ctx.stroke();
    ctx.globalAlpha=.21;
    ctx.beginPath();trace(grid);ctx.stroke();
    ctx.globalAlpha=.86;ctx.lineWidth=1.45;
    ctx.beginPath();borders(460,360,true,false,ctx,230,180,151);
    ctx.stroke();ctx.globalAlpha=1;
  }
  loader.lastElementChild.onclick=load;
  function sync(){
    cancelAnimationFrame(frame);frame=0;clearTimeout(settle);settle=0;
    touches.clear();grab=previous=null;two=false;
    if(!visible()){releasePainter();canvas.width=canvas.height=1;glass=null;glassKey=lastMapPaint='';return}
    hint();
    if(countries)request();
    else requestAnimationFrame(()=>{if(visible())load()});
  }
  let aimLon=lon,aimLat=lat,aimZoom=zoom,lastDraw=0;
  function request(moving=false){
    if(!visible()||!countries)return;
    if(moving){
      clearTimeout(settle);settle=setTimeout(()=>{settle=0;request()},160);
    }
    if(!frame)frame=requestAnimationFrame(advanceMap);
  }
  function advanceMap(now){
    frame=0;
    if(!visible())return;
    const dt=lastDraw?clamp(now-lastDraw,1,64):16;
    const dx=norm(aimLon-lon),dy=aimLat-lat,dz=Math.log(aimZoom/zoom);
    const moving=!motionPref.matches&&(Math.hypot(dx,dy)*zoom>.04||Math.abs(dz)>.0006);
    if(moving){
      const follow=1-Math.exp(-dt/(previous?22:touches.size?32:51));
      lon=norm(lon+dx*follow);lat+=dy*follow;
      zoom*=Math.exp(dz*(1-Math.exp(-dt/(previous?30:63))));
      lastDraw=now;
    }else{
      lon=aimLon;lat=aimLat;zoom=aimZoom;lastDraw=0;
    }
    draw(moving||!!settle);
    if(moving)request();
  }
  // Lighting is fixed in camera space. Reuse it as the geography rotates.
  let glassKey='',glass;
  function drawGlass(w,h,ratio,red){
    const key=[canvas.width,canvas.height,radius,red,ratio].join(':');
    if(key===glassKey){c.drawImage(glass,0,0,w,h);return}
    // Only the lighting texture is scaled. Borders and labels keep full resolution.
    glass??=document.createElement('canvas');
    const scale=Math.min(1,Math.sqrt(800000/(w*h)));
    const tw=Math.max(1,Math.round(w*scale)),th=Math.max(1,Math.round(h*scale));
    if(glass.width!==tw||glass.height!==th){glass.width=tw;glass.height=th}
    const g=glass.getContext('2d');
    g.setTransform(tw/w,0,0,th/h,0,0);
    g.clearRect(0,0,w,h);
    glassKey=key;
    const ice=red?'#ff0000':'#d0eaff',white=red?'#ff0000':'#ffffff',blue=red?'#bd0000':'#689ed4';
    g.save();
    g.translate(cx,cy);g.scale(radius,radius);
    function glow(x,y,rx,ry,angle,stops){
      g.save();g.translate(x,y);g.rotate(angle);g.scale(rx,ry);
      const grad=g.createRadialGradient(0,0,0,0,0,1);
      for(const [p,color] of stops)grad.addColorStop(p,color);
      g.fillStyle=grad;g.fillRect(-1,-1,2,2);g.restore();
    }
    const lightAngle=-2.43,tx=Math.cos(lightAngle),ty=Math.sin(lightAngle);
    const beam=(size,alpha)=>glow(tx*.985,ty*.985,size,size*.65,lightAngle+Math.PI/2,
      [[0,white+alpha],[.23,ice+'65'],[.58,blue+'22'],[1,blue+'00']]);
    if(zoom<2){
      glow(0,0,1.17,1.17,0,[[0,ice+'00'],[.84,ice+'53'],[.88,blue+'1b'],[1,blue+'00']]);
      beam(.81,'ef');beam(.24,'ff');
      glow(tx,ty,.59,.012,0,[[0,white+'d0'],[.25,ice+'42'],[1,blue+'00']]);
    }
    g.beginPath();g.arc(0,0,1,0,Math.PI*2);
    g.fillStyle=red?'#0b0000f5':'#030811f2';g.fill();g.clip();
    glow(0,0,1,1,0,[[0,blue+'08'],[.63,blue+'11'],[.83,blue+'24'],[.925,ice+'44'],
      [.953,blue+'29'],[.978,'#0000007a'],[.988,ice+'39'],[1,white+'d4']]);
    glow(tx,ty,.98,.72,lightAngle+Math.PI/2,[[0,white+'ed'],[.14,ice+'7a'],[.52,blue+'25'],[1,blue+'00']]);
    // Broad falloff across the sphere and reflected light along the dark limb.
    glow(.54,.42,1.23,1.1,0,[[0,'#000000bc'],[.62,'#00000044'],[1,'#00000000']]);
    glow(-.46,-.52,.91,.83,0,[[0,ice+'38'],[.48,blue+'16'],[1,blue+'00']]);
    glow(.47,.73,.72,.24,-.56,[[0,ice+'30'],[1,blue+'00']]);
    // A curved softbox reflection and a narrow opposite caustic.
    function reflection(start,end,inner,outer,opacity){
      g.save();
      const grad=g.createLinearGradient(start,0,end,0);
      for(const [p,a] of [[0,'00'],[.4,opacity],[.62,opacity],[1,'00']])grad.addColorStop(p,white+a);
      g.fillStyle=grad;g.beginPath();
      g.moveTo(start,0);g.quadraticCurveTo((start+end)/2,outer,end,0);
      g.quadraticCurveTo((start+end)/2,inner,start,0);g.fill();g.restore();
    }
    g.save();g.rotate(-.61);g.translate(0,-.73);
    reflection(-.56,.51,-.12,-.38,'64');g.restore();
    g.save();g.rotate(-.6);g.translate(0,.865);
    reflection(-.46,.45,.13,.207,'aa');g.restore();
    glow(tx,ty,.21,.15,lightAngle+1.57,[[0,white+'ff'],[.16,white+'a7'],[1,ice+'00']]);
    g.restore();
    c.drawImage(glass,0,0,w,h);
  }
  // Rotate cached unit vectors while moving. Keep the full geographic
  // projection for picking, labels and the final stationary image.
  function borders(w,h,fast,highlight=false,ctx=c,ox=cx,oy=cy,size=radius){
    const a=lon*Math.PI/180,b=lat*Math.PI/180;
    const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
    const halfW=w/(2*size),halfH=h/(2*size);
    // Skip subpixel segments at the current projection, retaining endpoints and limb crossings.
    const tolerance=fast?1.15:.55;
    for(const country of highlight?[selected]:countries){
      const {vertices:v,blocks}=fast&&(ctx!==c||zoom<4)&&!highlight?country.fast:country.fine;
      let px,py,pz=NaN,pen=false,lastX,lastY;
      for(const block of blocks){
        const {x:bx,y:by,z:bz,reach,start,end}=block;
        const f=bx*ca+by*sa;
        if(f*cb+bz*sb < -reach||Math.abs(by*ca-bx*sa)>halfW+reach||Math.abs(f*sb-bz*cb)>halfH+reach){
          // Bounds include both adjacent endpoints, so the seam is also outside.
          pz=NaN;pen=false;continue;
        }
        for(let i=start;i<end;i+=3){
          const u=v[i],t=v[i+1],z=v[i+2];
          if(Number.isNaN(u)){pz=NaN;pen=false;continue}
          const forward=u*ca+t*sa,depth=forward*cb+z*sb;
          const x=ox+size*(t*ca-u*sa),y=oy+size*(forward*sb-z*cb);
          if((depth>=0||pz>=0)&&!Number.isNaN(pz)&&
             !(x<0&&px<0||x>w&&px>w||y<0&&py<0||y>h&&py>h)){
            if(depth<0||pz<0){
              const f=pz/(pz-depth);
              const ex=px+(x-px)*f,ey=py+(y-py)*f;
              if(pz<0){ctx.moveTo(ex,ey);ctx.lineTo(x,y);lastX=x;lastY=y}
              else{if(!pen)ctx.moveTo(px,py);ctx.lineTo(ex,ey)}
            }else{
              if(!pen){ctx.moveTo(px,py);lastX=px;lastY=py}
              if(Math.abs(x-lastX)+Math.abs(y-lastY)>=tolerance||Number.isNaN(v[i+3])){
                ctx.lineTo(x,y);lastX=x;lastY=y;
              }
            }
            pen=depth>=0;
          }else pen=false;
          px=x;py=y;pz=depth;
        }
      }
    }
  }
  function strokeBorders(w,h,fast,ink){
    c.beginPath();
    borders(w,h,fast);
    const line=Math.min(1.3,.78+zoom*.07);
    if(!fast){
      c.strokeStyle='#00000088';c.lineWidth=line+1.45;c.stroke();
    }
    const light=c.createLinearGradient(cx-radius*.7,cy-radius*.7,cx+radius*.7,cy+radius*.7);
    light.addColorStop(0,ink+'ff');light.addColorStop(.51,ink+'dd');light.addColorStop(.88,ink+'86');light.addColorStop(1,ink+'da');
    c.strokeStyle=light;c.lineWidth=line;c.stroke();
    if(selected){
      c.beginPath();borders(w,h,fast,true);
      c.strokeStyle=ink;c.lineWidth=1.8;c.shadowColor=ink;c.shadowBlur=fast?0:3;c.stroke();
    }
  }
  // Draw the final, high-density outlines independently of the cursor and door.
  // Only one image can be in flight. Drop it if the camera has since moved.
  function borderWorker(){
    self.onmessage=({data})=>{
      if(data.countries){countries=data.countries;return}
      const {key,w,h,ratio,ink,index}=data;
      ({lon,lat,zoom,cx,cy,radius}=data);
      selected=countries[index];
      const surface=new OffscreenCanvas(Math.round(w*ratio),Math.round(h*ratio));
      c=surface.getContext('2d');
      c.setTransform(ratio,0,0,ratio,0,0);
      c.lineJoin='round';
      strokeBorders(w,h,false,ink);
      const image=surface.transferToImageBitmap();
      self.postMessage({key,image},[image]);
    };
  }
  let lastMapPaint='',detailKey='',detailImage,painter,painting=false,paintFailed=false;
  function releasePainter(){
    painter?.terminate();painter=null;painting=false;
    detailImage?.close();detailImage=null;detailKey='';
  }
  function paintFallback(){
    releasePainter();paintFailed=true;lastMapPaint='';request();
  }
  function requestDetail(key,w,h,ratio,ink){
    if(paintFailed||!window.Worker||!window.OffscreenCanvas)return false;
    try{
      if(!painter){
        const source=['let countries,selected,lon,lat,zoom,cx,cy,radius,c;',
          borders.toString(),strokeBorders.toString(),'('+borderWorker.toString()+')();'];
        const url=URL.createObjectURL(new Blob(source,{type:'text/javascript'}));
        try{painter=new Worker(url)}finally{URL.revokeObjectURL(url)}
        painter.onerror=e=>{e.preventDefault();paintFallback()};
        painter.onmessage=({data})=>{
          painting=false;
          if(!visible()||data.key!==lastMapPaint){
            data.image.close();
            if(visible()&&!settle&&!lastDraw){lastMapPaint='';request()}
            return;
          }
          detailImage?.close();detailImage=data.image;detailKey=data.key;
          lastMapPaint='';request();
        };
        painter.postMessage({countries:countries.map(({fine})=>({fine}))});
      }
      if(!painting&&detailKey!==key){
        painting=true;
        painter.postMessage({key,w,h,ratio,ink,index:countries.indexOf(selected),lon,lat,zoom,cx,cy,radius});
      }
      return true;
    }catch{paintFallback();return false}
  }
  function draw(fast){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    const ratio=Math.min(devicePixelRatio,1.75,Math.sqrt(3300000/(w*h)));
    const key=[w,h,ratio,lon,lat,zoom,selected?.name,fast,document.documentElement.classList.contains('red')].join(':');
    if(lastMapPaint===key)return;
    lastMapPaint=key;
    if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
      canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
    }
    c.setTransform(ratio,0,0,ratio,0,0);c.clearRect(0,0,w,h);
    const red=document.documentElement.classList.contains('red');
    const ink=red?'#ff0000':'#effaff';
    // Keep the whole sphere clear of the controls at 1×; zoom across the full canvas.
    const clearance=h<=340?48:clamp(h*.03,8,24)+58;
    cx=w/2;cy=h/2;radius=Math.min(w*.425,h*.419,Math.max(h*.22,cy-clearance))*zoom;
    projection.translate([cx,cy]).rotate([-lon,-lat]).scale(radius).clipExtent([[0,0],[w,h]]);
    drawGlass(w,h,ratio,red);
    c.save();c.beginPath();c.arc(cx,cy,radius,0,Math.PI*2);c.clip();
    c.lineJoin='round';
    c.beginPath();path(grid);c.strokeStyle=ink+'29';c.lineWidth=.55;c.stroke();
    if(fast||!requestDetail(key,w,h,ratio,ink)){
      strokeBorders(w,h,fast,ink);
    }else if(detailKey===key){
      c.drawImage(detailImage,0,0,w,h);
    }else{
      strokeBorders(w,h,true,ink);
    }
    c.restore();
    c.beginPath();c.arc(cx,cy,radius,0,Math.PI*2);c.strokeStyle=ink+'ce';c.lineWidth=1;c.stroke();
    const boxes=[];
    const dock=$('#map-dock'),dockBottom=dock.offsetTop+dock.offsetHeight+13;
    const dockHalf=dock.offsetWidth/2+6,footTop=$('#map-foot').offsetTop-14;
    const occupied=(x,y,half)=>y>footTop||(y<dockBottom&&Math.abs(x-cx)<dockHalf+half)||
      boxes.some(b=>Math.abs(b.y-y)<(b.dot?13:19)&&Math.abs(b.x-x)<b.half+half);
    c.textAlign='center';c.textBaseline='middle';
    c.font='450 '+(w<550?11:13)+'px '+getComputedStyle(root).fontFamily;
    c.lineWidth=3;c.lineJoin='round';c.strokeStyle='#05070ac9';c.fillStyle=ink;
    function label(country){
      if(d3.geoDistance(country.center,[lon,lat])>1.32)return;
      const [x,y]=projection(country.center),s=country.name;
      if(x<0||x>w||y<12||y>h-12)return;
      const half=c.measureText(s).width/2+6;
      if(x<half||x>w-half||occupied(x,y,half))return;
      boxes.push({x,y,half});c.strokeText(s,x,y);c.fillText(s,x,y);
    }
    function capital(marker,primary){
      if(d3.geoDistance(marker.point,[lon,lat])>1.50)return;
      const [x,y]=projection(marker.point);
      if(x<0||x>w||y<0||y>h)return;
      const half=c.measureText(marker.name).width/2+5;
      if(!primary&&occupied(x,y,5))return;
      if(!primary)boxes.push({x,y,half:6,dot:true});
      const tx=clamp(x,half,w-half);
      for(const offset of [-18,18,-37,37]){
        const ty=y+offset;
        if(ty<10||ty>h-10||occupied(tx,ty,half))continue;
        boxes.push({x:tx,y:ty,half});
        c.save();
        if(primary){
          c.fillStyle=red?'#090000de':'#02070fe0';
          c.fillRect(tx-half,ty-9,half*2,18);
          c.fillStyle=ink;
        }
        c.strokeText(marker.name,tx,ty);c.fillText(marker.name,tx,ty);
        c.restore();
        break;
      }
      c.save();c.beginPath();c.arc(x,y,primary?4:2.6,0,Math.PI*2);
      c.fillStyle='#050505';c.strokeStyle=ink;c.lineWidth=1.4;c.fill();c.stroke();
      if(primary){c.fillStyle=ink;c.beginPath();c.arc(x,y,1.4,0,Math.PI*2);c.fill()}
      c.restore();
    }
    if(selected){
      // Reserve all selected pins before placing text for multi-capital countries.
      for(const marker of selected.markers){
        if(d3.geoDistance(marker.point,[lon,lat])>1.50)continue;
        const [x,y]=projection(marker.point);
        boxes.push({x,y,half:6,dot:true});
      }
      for(const marker of selected.markers)capital(marker,true);
      label(selected);
    }
    if(zoom>=5)for(const country of countries){
      if(country!==selected)for(const marker of country.markers)capital(marker,false);
    }
    if(zoom>=1.4)for(const country of countries)if(country!==selected&&country.rank<=Math.min(7,1+zoom))label(country);
    put($('#map-zoom'),zoom.toFixed(1)+'×');
    put($('#map-location'),selected?(selected.capitals.map(city=>city[0]).join(' · ')||selected.region):Math.abs(lat).toFixed(1)+'°'+(lat<0?'S':'N')+'  ·  '+Math.abs(lon).toFixed(1)+'°'+(lon<0?'W':'E'));
    loader.hidden=true;
  }
  function choose(item,focus){
    selected=item||null;select.value=item?.name||'';
    if(focus&&item){
      [aimLon,aimLat]=item.markers[0]?.point||item.center;
      aimZoom=Math.max(aimZoom,3);
    }
    request();
  }
  select.onchange=()=>choose(countries?.find(item=>item.name===select.value),true);
  function pick(x,y){
    if(!projection)return;
    const b=canvas.getBoundingClientRect();x-=b.left;y-=b.top;
    if(Math.hypot(x-cx,y-cy)>radius)return;
    const point=projection.invert([x,y]);
    // Prefer the selected capital when tapping its marker on a tiny island.
    if(selected?.markers.some(m=>d3.geoDistance(m.point,point)*radius<6))return;
    choose(countries.find(item=>{
      const [[west,south],[east,north]]=item.bounds;
      if(point[1]<south||point[1]>north)return false;
      if(west<=east?point[0]<west||point[0]>east:point[0]<west&&point[0]>east)return false;
      item.shape??=readGlobeShape(item);
      return d3.geoContains(item.shape,point);
    }),false);
  }
  function pan(dx,dy){
    const degrees=(78+14/zoom)/radius;
    const longitudeScale=Math.max(.18,Math.cos(lat*Math.PI/180));
    aimLon=norm(aimLon-dx*degrees/longitudeScale);aimLat=clamp(aimLat+dy*degrees,-89.9,89.9);request(true);
  }
  function magnify(factor){const next=clamp(aimZoom*factor,1,60);if(aimZoom!==next){aimZoom=next;request(true)}}
  $('#map-in').onclick=()=>magnify(1.45);
  $('#map-out').onclick=()=>magnify(1/1.45);
  $('#map-home').onclick=()=>{aimLon=103;aimLat=21;aimZoom=1;choose(null)};
  canvas.onwheel=e=>{e.preventDefault();magnify(Math.exp(clamp(-e.deltaY*.002,-.35,.35)))};
  canvas.onpointerdown=e=>{
    if(e.button!==0)return;
    e.preventDefault();canvas.setPointerCapture(e.pointerId);touches.set(e.pointerId,[e.clientX,e.clientY]);
    if(touches.size===1)grab=[e.clientX,e.clientY];else two=true;
  };
  const span=()=>{const [a,b]=touches.values();return Math.max(12,Math.hypot(a[0]-b[0],a[1]-b[1]))};
  canvas.onpointermove=e=>{
    const p=touches.get(e.pointerId);if(!p)return;
    const before=touches.size===2?span():0;
    touches.set(e.pointerId,[e.clientX,e.clientY]);
    if(before)magnify(span()/before);
    else if(touches.size===1)pan(e.clientX-p[0],e.clientY-p[1]);
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
    if(!touches.delete(e.pointerId))return;
    if(!touches.size){
      if(!two&&grab&&e.type==='pointerup'&&Math.hypot(e.clientX-grab[0],e.clientY-grab[1])<5)pick(...grab);
      grab=null;two=false;
    }
  };
  canvas.onkeydown=e=>{
    const delta={ArrowRight:[-35,0],ArrowLeft:[35,0],ArrowUp:[0,35],ArrowDown:[0,-35]}[e.key];
    if(delta)pan(...delta);
    else if(['+','=','-'].includes(e.key))magnify(e.key==='-'?.8:1.25);
    else return;
    e.preventDefault();
  };
  function pair(hands,now,aspect){
    if(hands.length<2)releaseMapGrip=false;
    if(!active()||hands.length<2||!countries){
      if(previous){previous=null;hint()}
      return false;
    }
    const p=now-previous?.time<200?previous:null;
    const palms=hands.map(hand=>{
      const distance=(i,j)=>Math.hypot((hand[i].x-hand[j].x)*aspect,hand[i].y-hand[j].y);
      const width=Math.max(.025,distance(5,17),distance(0,9)*.78);
      return {x:1-hand[9].x,y:hand[9].y,gap:distance(4,8)/width};
    }).sort((a,b)=>a.x-b.x);
    const [left,right]=palms.map((hand,i)=>hand.gap<(p?.held[i] ? .58 : .42));
    if(releaseMapGrip){
      if(left||right)return true;
      releaseMapGrip=false;
    }
    const mode=left&&right?'zoom':left?'left':right?'right':'idle';
    const d=Math.max(.09,Math.hypot((palms[0].x-palms[1].x)*aspect,palms[0].y-palms[1].y));
    const {x,y}=palms[left?1:0];
    // Establish a new reference whenever the grip changes. Never apply the
    // movement that occurred while switching between zoom and rotation.
    if(!p||mode!==p.mode){
      previous={mode,held:[left,right],x,y,d,time:now};
      hint();return true;
    }
    const mix=1-Math.exp(-(now-p.time)/(mode==='zoom'?26:19));
    p.time=now;
    if(mode==='zoom'){
      if(Math.abs(d-p.d)>.009){
        const next=p.d+mix*(d-p.d);
        magnify((next/p.d)**1.35);p.d=next;lastInput=Date.now();
      }
    }else if(mode!=='idle'){
      const dx=x-p.x,dy=y-p.y;
      const distance=Math.hypot(dx,dy);
      if(distance>.005){
        const travel=1.6+clamp((distance-.005)*42,0,1);
        pan(dx*mix*canvas.clientWidth*travel,dy*mix*canvas.clientHeight*travel);
        p.x+=dx*mix;p.y+=dy*mix;lastInput=Date.now();
      }
    }
    return true;
  }
  new ResizeObserver(()=>request()).observe(canvas);
  new MutationObserver(()=>request()).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  new MutationObserver(hint).observe($('#hand-bar'),{attributes:true,attributeFilter:['hidden']});
  document.addEventListener('visibilitychange',sync);
  return {active,pick,pan,pair,sync,preview};
})();

const newsFeed=(()=>{
  const refresh=$('#news-refresh'),status=$('#news-state'),items=$('#news-items');
  const storage='orbit.tech.news.1',period=15*60000;
  let busy=false,timer,cache={rows:[],time:0};
  const publishers=/^(?:[\w-]+\.)*(?:theverge\.com|arstechnica\.com|wired\.com|techcrunch\.com|engadget\.com|tomshardware\.com|technologyreview\.com|theregister\.com|9to5mac\.com|techmeme\.com|zdnet\.com|macrumors\.com|techspot\.com|bleepingcomputer\.com|venturebeat\.com|spectrum\.ieee\.org)$/i;
  function valid(row){
    try{
      const u=new URL(row.url);
      return u.protocol==='https:'&&publishers.test(u.hostname)&&typeof row.title==='string'&&row.title.trim()&&Number.isFinite(row.date);
    }catch{return false}
  }
  try{
    const data=JSON.parse(localStorage.getItem(storage));
    if(data?.rows?.length&&data.rows.every(valid))cache=data;
  }catch{}
  function render(message){
    const stamp=cache.time?new Date(cache.time).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):'';
    put(status,message+(stamp?' · '+stamp:''));
    const rows=cache.rows.map(row=>{
      const a=el('a','news-story');
      a.href=row.url;a.target='_blank';a.rel='noopener noreferrer';
      const date=new Date(row.date).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
      const meta=el('span','news-meta',new URL(row.url).hostname.replace(/^www\./,''));
      meta.append(el('time','',date));
      a.append(meta,el('b','',row.title),el('span','news-arrow','↗'));
      return a;
    });
    items.replaceChildren(...rows);
  }
  async function load(){
    if(busy)return;
    busy=true;refresh.disabled=true;
    put(status,'Checking for new stories…');
    const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),10000);
    const json=async url=>{
      const res=await fetch(url,{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'});
      if(!res.ok)throw Error('Feed unavailable');
      return res.json();
    };
    try{
      const feeds=await Promise.allSettled([
        json('https://techcrunch.com/wp-json/wp/v2/posts?per_page=15&_fields=title,link,date_gmt').then(data=>data.map(post=>{
          const decode=document.createElement('textarea');
          decode.innerHTML=post.title.rendered.replace(/<[^>]*>/g,'');
          return {title:decode.value,url:post.link,date:Date.parse(post.date_gmt+'Z')};
        })),
        json('https://hn.algolia.com/api/v1/search_by_date?tags=story&hitsPerPage=100').then(data=>data.hits.map(h=>({title:h.title,url:h.url,date:Date.parse(h.created_at)})))
      ]);
      const fresh=feeds.flatMap(f=>f.value||[]).filter(valid);
      if(!fresh.length)throw Error('Empty feeds');
      const unique=new Map();
      for(const row of [...fresh,...cache.rows].sort((a,b)=>b.date-a.date)){
        const u=new URL(row.url),id=u.hostname+u.pathname.replace(/\/$/,'');
        if(!unique.has(id))unique.set(id,row);
      }
      cache={time:Date.now(),rows:[...unique.values()].slice(0,20)};
      try{localStorage.setItem(storage,JSON.stringify(cache))}catch{}
      render(feeds.some(f=>f.status==='rejected')?'Partial feed · Last checked':'Last checked');
    }catch{render(cache.rows.length?'Offline · Saved headlines':'News unavailable. Check your connection and refresh.')}
    finally{clearTimeout(timeout);busy=false;refresh.disabled=false}
  }
  function sync(){
    clearInterval(timer);
    if(view!=='news'||document.hidden)return;
    render('Last checked');
    if(Date.now()-cache.time>=period)load();
    timer=setInterval(load,period);
  }
  refresh.onclick=load;
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('online',()=>{if(view==='news')load()});
  return {sync};
})();

// Camera frames stay in memory. Only this page receives a virtual cursor.
const handControl=(()=>{
  const toggle=$('#hand-toggle'),off=$('#hand-off'),info=$('#hand-info');
  const feed=$('#hand-feed'),video=$('#hand-window video'),cursor=$('#hand-cursor');
  const idle='Camera off · Processed on this device only';
  let generation=0,enabled=false,stream,tracker,frame,library;
  let pos=null,hover=null,armed=false,closed=false,holding=0,opened=0,lastSeen=0;
  function trackingAssets(){
    return Object.fromEntries(['vision','loader','binary','model'].map(key=>{
      const embedded=$('#hand-'+key);
      return [key,embedded?embedded.textContent:new URL('tracking/'+key+'.bin',document.baseURI).href];
    }));
  }
  async function createTracker(assets,count){
    async function bytes(name){
      const source=assets[name];
      let blob;
      if(/^https?:/.test(source)){
        const response=await fetch(source);
        if(!response.ok)throw Error('Could not load '+name);
        blob=await response.blob();
      }else{
        const raw=atob(source);
        const data=new Uint8Array(raw.length);
        for(let i=0;i<raw.length;i++)data[i]=raw.charCodeAt(i);
        blob=new Blob([data]);
      }
      return new Uint8Array(await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    }
    const urls=[];
    async function asset(name,type='text/javascript'){
      const url=URL.createObjectURL(new Blob([await bytes(name)],{type}));
      urls.push(url);return url;
    }
    try{
      const vision=library||asset('vision').then(url=>import(url));
      const [wasmLoaderPath,wasmBinaryPath,modelAssetBuffer,loaded]=await Promise.all([
        asset('loader'),asset('binary','application/wasm'),bytes('model'),vision
      ]);
      library=loaded;
      const files={wasmLoaderPath,wasmBinaryPath};
      return await library.HandLandmarker.createFromOptions(files,{
        baseOptions:{modelAssetBuffer,delegate:'CPU'},
        runningMode:'VIDEO',numHands:count,minHandDetectionConfidence:.83,minHandPresenceConfidence:.79,minTrackingConfidence:.72
      });
    }finally{urls.forEach(url=>URL.revokeObjectURL(url))}
  }
  // Use an independent scale so hovering never changes layout or task paths.
  let enlarged=null;
  function resizeTarget(node,scale){
    const from=getComputedStyle(node).scale;
    node.getAnimations().find(a=>a.id==='hand-grow')?.cancel();
    if(scale===1)node.style.removeProperty('scale');
    else node.style.scale=String(scale);
    if(!motionPref.matches&&state.prefs.moving&&node.isConnected){
      node.animate([{scale:from==='none'?'1':from},{scale:String(scale)}],
        {id:'hand-grow',duration:145,easing:'cubic-bezier(.2,.75,.3,1)'});
    }
  }
  function mark(el){
    if(el===hover)return;
    if(enlarged){resizeTarget(enlarged,1);enlarged=null}
    hover?.classList.remove('hand-over');hover=el;hover?.classList.add('hand-over');
    if(!el?.matches('button:not(:disabled,#water),a[href]'))return;
    enlarged=el;
    const box=enlarged.getBoundingClientRect();
    const edge=Math.max(0,Math.min(box.left,box.top,innerWidth-box.right,innerHeight-box.bottom));
    const width=Math.max(1,box.width,box.height);
    resizeTarget(enlarged,1+Math.min(.24,12/width,2*edge/width));
  }
  function clearHand(){
    release(true);filter.reset();hitTime=-Infinity;candidate=null;goal=null;mark(null);pos=null;armed=closed=false;holding=opened=0;
    if(cursor.hidePopover&&cursor.matches(':popover-open'))cursor.hidePopover();
    cursor.hidden=true;off.classList.remove('tracked');
  }
  const shortcut=$('#hand-start');
  const scan=$('#palm-scan'),outlines=all('.scan-hand'),meter=$('.scan-meter div');
  let scanSince=null,scanLast=0,scanTimer,palmHold=null;
  function endScan(){
    clearTimeout(scanTimer);
    if(scan.open)scan.close();
    resetRedHold();
  }
  $('#scan-stop').onclick=()=>stop();
  $('#scan-skip').onclick=endScan;
  scan.oncancel=e=>{e.preventDefault();stop()};
  scan.onclick=null;
  function beginScan(){
    scanSince=null;scanLast=0;
    scan.classList.add('preparing');
    scan.classList.remove('complete');
    scan.classList.toggle('still',motionPref.matches||!state.prefs.moving);
    for(const el of outlines)el.classList.remove('found');
    meter.style.transform='scaleX(0)';
    put($('#scan-title'),'Show both hands');
    put($('#scan-status'),'Starting camera…');
    put($('#scan-count'),'0 / 2 HANDS');
    show(scan);
  }
  function readScan(hands,now){
    scan.classList.remove('preparing');
    if(scan.classList.contains('complete'))return;
    const count=hands.length;
    const side=count===1&&hands[0][9].x<.5?1:0;
    outlines.forEach((el,i)=>el.classList.toggle('found',count===2||count===1&&i===side));
    put($('#scan-count'),count+' / 2 HANDS');
    put($('#scan-status'),count===2?'Hold both hands steady':count?'Show your other open palm':'Show both open palms to the camera');
    if(count!==2||now-scanLast>350)scanSince=null;
    scanLast=now;
    if(count===2)scanSince??=now;
    const fraction=count===2?Math.min(1,(now-scanSince)/500):0;
    meter.style.transform='scaleX('+fraction+')';
    if(fraction===1){
      scan.classList.add('complete');
      cue('hand-scan');
      put($('#scan-title'),'Scan complete');
      put($('#scan-status'),'Pinch to click · Hold to drag');
      scanTimer=setTimeout(endScan,320);
    }
  }
  // Measure extension relative to palm size so the gesture works at different distances.
  function resetRedHold(){
    palmHold=null;
    cursor.classList.remove('red-ready');
  }
  // Require consistent palm geometry across frames before a new hand can interact.
  let tracks=[];
  function confirmedHands(detections,now,aspect){
    const available=tracks.filter(t=>now-t.time<220);
    const primary=available[0];
    const next=[],hands=[];
    const distance=(a,b)=>Math.hypot((a.x-b.x)*aspect,a.y-b.y);
    for(const points of detections){
      if(points.length!==21||points.some(p=>!Number.isFinite(p.x)||!Number.isFinite(p.y)))continue;
      const width=distance(points[5],points[17]),length=distance(points[0],points[9]);
      const size=Math.max(width,.78*length);
      if(size<.034||width<.25*length||length<.44*width)continue;
      const center=points[9];
      if(center.x<0||center.x>1||center.y<0||center.y>1)continue;
      // Validate a new palm before allowing pinches or closed-hand poses.
      // A steady pattern on clothing can otherwise accumulate unlimited hits.
      const wrist=points[0];
      const bases=[5,9,13,17];
      let plausible=0,extended=0;
      for(const i of bases){
        const base=points[i],joint=points[i+1],middle=points[i+2],tip=points[i+3];
        const span=distance(base,joint)+distance(joint,middle)+distance(middle,tip);
        if(span<size*.16||span>size*2.45)continue;
        plausible++;
        if(distance(base,tip)>.74*span&&distance(wrist,tip)>distance(wrist,joint)+size*.14)extended++;
      }
      if(plausible<3||next.some(t=>distance(center,t.center)<size*.35))continue;
      const across=points[17],index=points[5];
      const area=Math.abs((across.x-index.x)*(wrist.y-index.y)-
        (across.y-index.y)*(wrist.x-index.x))*aspect;
      const knuckles=bases.slice(1).every((i,j)=>{
        const gap=distance(points[bases[j]],points[i]);
        return gap>size*.07&&gap<size*.66;
      });
      const spread=distance(points[8],points[20]);
      const palm=extended>=3&&knuckles&&area>size*size*.28&&
        spread>size*.48&&spread<size*2.6&&distance(points[4],points[8])>size*.42;
      let match=-1,best=Infinity;
      available.forEach((t,i)=>{
        const d=distance(t.center,center)/Math.max(size,t.size);
        const change=Math.abs(Math.log(size/t.size));
        const cost=d+change*.5;
        if(cost<best&&d<(t.locked ? .97 : .58)&&change<(t.locked ? .49 : .28)){match=i;best=cost}
      });
      const prior=match<0?null:available.splice(match,1)[0];
      // In entry previews a second hand may arrive already pinched. Retain
      // the palm geometry checks and multi-frame confirmation in that pose.
      const joining=taskPreview.open&&distance(points[4],points[8])<size*entryPinch&&
        extended>=2&&knuckles&&area>size*size*.28&&spread>size*.35&&spread<size*2.6;
      if(!prior?.locked&&!palm&&!joining)continue;
      const start=prior?.start??now,hits=(prior?.hits||0)+1;
      const locked=prior?.locked||(hits>=4&&now-start>=120);
      const track={center,size,time:now,start,hits,locked};
      // Keep the cursor on the same palm if the detector changes result order.
      if(primary&&prior===primary){
        next.unshift(track);
        if(locked)hands.unshift(points);
      }else{
        next.push(track);
        if(locked)hands.push(points);
      }
    }
    // Only verified hands get a brief grace period during occlusion.
    tracks=next.concat(available.filter(t=>t.locked)).slice(0,4);
    return hands;
  }
  function redGesture(hands,now,aspect){
    if(gameMode||(press&&!palmHold?.ready)){
      resetRedHold();return false;
    }
    if(palmHold&&now-palmHold.last>(palmHold.ready?1250:400))resetRedHold();
    // Ignore brief losses of the landmarks when fingers overlap.
    if(!hands.length){if(!palmHold?.ready)resetRedHold();return false}
    if(hands.length!==1){resetRedHold();return false}
    const p=hands[0],dist=(a,b)=>Math.hypot((a.x-b.x)*aspect,a.y-b.y);
    const size=Math.max(dist(p[5],p[17]),dist(p[0],p[9])*.78);
    const center={x:(p[0].x+p[9].x)/2,y:(p[0].y+p[9].y)/2};
    if(size<.034)return false;
    const reach=[8,12,16,20].map(i=>(dist(p[i],p[0])-dist(p[i-2],p[0]))/size);
    const gap=dist(p[4],p[8])/size;
    const open=reach.every(x=>x>.13)&&gap>.62&&dist(p[4],p[9])>size*.58;
    if(!open&&!palmHold?.ready){resetRedHold();return false}
    if(palmHold&&!palmHold.ready&&(
      dist(center,palmHold.center)>size*.16||dist(p[12],palmHold.tip)>size*.32||
      Math.abs(size/palmHold.size-1)>.18))resetRedHold();
    if(palmHold?.ready&&open&&dist(center,palmHold.center)>size*1.25)resetRedHold();
    if(open&&press){resetRedHold();return false}
    if(open){
      palmHold??={start:now,center,size,tip:p[12]};
      palmHold.last=now;
      palmHold.closing=palmHold.fist=null;
      if(now-palmHold.start>=3000&&!palmHold.ready){
        palmHold.ready=true;
        cursor.classList.add('red-ready');
      }
      return false;
    }
    if(!palmHold?.ready)return false;
    palmHold.last=now;
    palmHold.closing??=now;
    if(now-palmHold.closing>2200){resetRedHold();return false}
    // Compare fingertips to the palm as well as the wrist. During a fist
    // individual knuckles and the thumb can be hidden behind other fingers.
    const folded=reach.filter((extension,i)=>extension<.14||
      dist(p[8+4*i],center)<size*.82).length;
    if(folded<2){
      palmHold.fist=null;
      // A normal pinch still passes through. Keep the armed state until
      // the hand reopens or enough fingers curl to cancel the pending click.
      return false;
    }
    if(pos||press)clearHand();
    drawHand(p);
    const fist=folded>=3&&(folded===4||dist(p[4],center)<size*1.12);
    if(fist){
      palmHold.fist??=now;
      if(now-palmHold.fist>=60){
        resetRedHold();
        const on=!document.documentElement.classList.contains('red');
        setRed(on);
        try{sessionStorage.setItem('orbit.red',on?'on':'off')}catch{}
        cue(on?'red-on':'click');put(info,on?'Red Mode on':'Red Mode off');
      }
    }else palmHold.fist=null;
    return true;
  }
  const cameraIdle=180000;
  let idleTimer;
  function checkIdle(){
    if(!enabled)return;
    const remaining=cameraIdle-(Date.now()-lastInput);
    if(remaining>0){idleTimer=setTimeout(checkIdle,remaining);return}
    stop();
    notify('Camera off after 3 minutes of inactivity');
  }
  function stop(message=idle){
    tracks=[];endScan();
    earth.pair([],0,1);clearTimeout(idleTimer);shortcut.hidden=false;
    if(enabled&&message!==idle&&!$('#settings').open)notify(message);
    generation++;enabled=false;pendingWorker?.();pendingWorker=null;
    keys.close();arcade.close();endRound();
    cancelAnimationFrame(frame);clearHand();
    stream?.getTracks().forEach(t=>t.stop());stream=null;
    video.srcObject=null;tracker?.close();tracker=null;
    showMonitor(false);bar.hidden=off.hidden=feed.hidden=true;
    screen.width=mini.width=0;
    toggle.setAttribute('aria-pressed','false');put(toggle,'Enable');put(info,message);
  }
    // Keep decoding and inference off the rendering thread. The caller permits
  // only one outstanding frame, so slow devices never queue stale gestures.
  function trackingWorker(){
    let model,count=1;
    self.onmessage=async({data})=>{
      try{
        if(data.assets){
          count=data.count;
          model=await createTracker(data.assets,count);
          self.postMessage({ready:true});
          return;
        }
        if(count!==data.count){
          await model.setOptions({numHands:data.count});
          count=data.count;
        }
        const hands=model.detectForVideo(data.image,data.time).landmarks;
        self.postMessage({hands});
      }catch(error){self.postMessage({error:String(error)})}
      finally{data.image?.close()}
    };
  }
  let pendingWorker;
  async function openTracker(count){
    if(typeof Worker==='undefined'||typeof OffscreenCanvas==='undefined'||!window.createImageBitmap)return createTracker(trackingAssets(),count);
    const source='let library;'+createTracker.toString()+';('+trackingWorker.toString()+')();';
    const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
    let worker,fail;
    try{
      worker=new Worker(url);
      const ready=new Promise((resolve,reject)=>{
        fail=reject;
        worker.onerror=e=>{e.preventDefault();fail(Error(e.message))};
        worker.onmessage=({data})=>data.ready?resolve():reject(Error(data.error));
      });
      const cancel=()=>{worker.terminate();fail(Error('Tracking stopped'))};
      pendingWorker=cancel;
      worker.postMessage({assets:trackingAssets(),count});
      try{await ready}finally{if(pendingWorker===cancel)pendingWorker=null}
      let direct=typeof VideoFrame==='function';
      return {
        close:cancel,
        async capture(time,count){
          let image;
          if(direct){
            try{image=new VideoFrame(video)}catch{direct=false}
          }
          if(!direct)image=await createImageBitmap(video);
          if(tracker!==this){image.close();return []}
          return new Promise((resolve,reject)=>{
            fail=reject;
            worker.onmessage=({data})=>data.error?reject(Error(data.error)):resolve(data.hands);
            worker.postMessage({image,time,count},[image]);
          }).catch(error=>{
            if(!direct||tracker!==this)throw error;
            // Older graphics backends can require ImageBitmap input.
            direct=false;
            return this.capture(time+.001,count);
          });
        }
      };
    }catch(error){
      worker?.terminate();
      if(!enabled||worker&&error.message==='Tracking stopped')throw error;
      console.warn('Using local tracking fallback',error.message);
      return createTracker(trackingAssets(),count);
    }finally{URL.revokeObjectURL(url)}
  }
  const keys=$('#airkeys'),rowsBox=$('#key-rows'),preview=$('#key-preview');
  let field,draft,upper,symbols,numeric,clockField;
  function keyPreview(){
    preview.textContent=(clockField?draft.slice(0,2)+(draft.length>=2?':':'')+draft.slice(2):draft)+'│';
    preview.scrollLeft=preview.scrollWidth;
    preview.scrollTop=preview.scrollHeight;
  }
  function keyLayout(){
    const layout=numeric?['123','456','789','0']:symbols?['1234567890','@#$%&*+-=','.,!?/:;()']:['qwertyuiop','asdfghjkl','zxcvbnm'];
    const lines=layout.map(line=>Array.from(upper?line.toUpperCase():line));
    if(numeric)lines[3]=['Clear','0','Delete'];
    else{
      lines.push([symbols?'ABC':'123',...(symbols?[]:['Shift']),'Space',field.tagName==='TEXTAREA'?'Return':'.','Delete']);
    }
    rowsBox.replaceChildren();
    for(const line of lines){
      const row=document.createElement('div');
      for(const k of line){
        const b=document.createElement('button');
        b.textContent=k;
        if(k.length>1)b.className='wide';
        if(k==='Shift')b.setAttribute('aria-pressed',String(upper));
        row.append(b);
      }
      rowsBox.append(row);
    }
  }
  document.addEventListener('click',e=>{
    if(!enabled||keys.open||!e.target.matches('input,textarea'))return;
    const t=e.target;
    if(t.readOnly||t.disabled||!['text','textarea','search','number','time','email','url','tel'].includes(t.type))return;
    field=t;clockField=t.type==='time';numeric=clockField||t.type==='number';
    draft=clockField?t.value.replace(':',''):t.value;
    upper=symbols=false;
    $('#key-label').textContent=clockField?'Schedule · HH:MM':t.getAttribute('aria-label')||t.placeholder||'Type';
    keyLayout();keyPreview();show(keys);
  });
  rowsBox.onclick=e=>{
    const b=e.target.closest('button');
    if(!b)return;
    const k=b.textContent;
    if(k==='Shift'){upper=!upper;keyLayout();return}
    if(k==='123'||k==='ABC'){symbols=!symbols;keyLayout();return}
    if(k==='Clear')draft='';
    else if(k==='Delete')draft=Array.from(draft).slice(0,-1).join('');
    else{
      const next=draft+(k==='Space'?' ':k==='Return'?'\n':k);
      if(next.length>(clockField?4:numeric?3:field.maxLength<0?Infinity:field.maxLength))return;
      draft=next;
      if(upper&&!symbols){upper=false;keyLayout()}
    }
    keyPreview();
    if(!numeric){
      field.value=draft;
      field.dispatchEvent(new Event('input',{bubbles:true}));
    }
  };
  keys.addEventListener('close',()=>{
    if(!field)return;
    if(numeric&&enabled){
      const valid=clockField?/^([01]\d|2[0-3])[0-5]\d$/.test(draft):draft&&+draft>=+field.min&&+draft<=+field.max;
      if(valid){
        field.value=clockField?draft.slice(0,2)+':'+draft.slice(2):draft;
        field.dispatchEvent(new Event('input',{bubbles:true}));
      }else notify('Original value kept. '+(clockField?'Use a 24-hour time.':'Choose 1 to 240 minutes.'));
    }
    field.dispatchEvent(new Event('change',{bubbles:true}));
    field=null;
  });

  const arcade=$('#arcade'),arena=$('#arena'),pulse=$('#pulse'),paddle=$('#paddle');
  const result=$('#game-result'),menu=$('#game-menu'),round=$('#round');
  let gameMode='',gameFrame,elapsed,score,streak,spawnAt,prevTime,bat,drops=[];
  $('#games-open').onclick=()=>{result.textContent='Choose a game · 30 seconds per round';show(arcade)};
  function endRound(){
    resetPair();cancelAnimationFrame(gameFrame);
    for(const d of drops)d.el.remove();
    delete arcade.dataset.playing;drops=[];gameMode='';round.hidden=true;menu.hidden=false;
    $('#game-title').textContent='Gesture Games';
  }
  arcade.addEventListener('close',endRound);
  $('#leave-round').onclick=()=>{endRound();result.textContent='Choose a game · 30 seconds per round'};
  function movePaddle(x){
    const box=arena.getBoundingClientRect();
    bat=clamp((x-box.left)/box.width,.11,.89);
    paddle.style.left=bat*100+'%';
  }
  function placePulse(){
    const x=pulse.offsetLeft,y=pulse.offsetTop;
    let left,top;
    for(let i=0;i<10;i++){
      left=10+Math.random()*(arena.clientWidth-pulse.offsetWidth-20);
      top=10+Math.random()*(arena.clientHeight-pulse.offsetHeight-20);
      if(Math.hypot(x-left,y-top)>arena.clientWidth*.3)break;
    }
    pulse.style.left=100*left/arena.clientWidth+'%';
    pulse.style.top=100*top/arena.clientHeight+'%';
  }
  pulse.onclick=()=>{
    if(gameMode!=='pulse'||!pos)return;
    score+=1+Math.floor(++streak/5);placePulse();
  };
  arena.onclick=e=>{if(gameMode==='pulse'&&e.target===arena)streak=0};
  function advanceStars(dt){
    if(elapsed>=spawnAt){
      const el=document.createElement('span'),x=.07+Math.random()*.86,bad=Math.random()<.24;
      el.className='drop';el.textContent=bad?'◇':'✦';el.style.left=x*100+'%';arena.append(el);
      drops.push({el,x,bad,y:0});spawnAt=elapsed+900-elapsed*.015;
    }
    const height=arena.clientHeight;
    drops=drops.filter(d=>{
      d.y+=dt/(2600-elapsed*.04);
      d.el.style.top=d.y*100+'%';
      if(d.y*height<height-25)return true;
      if(Math.abs(bat-d.x)<=.11)score=Math.max(0,score+(d.bad?-2:1));
      d.el.remove();return false;
    });
  }
  function playFrame(now){
    if(!arcade.open||!gameMode)return;
    const dt=clamp(now-prevTime,0,80);prevTime=now;
    const dual=isDual();
    if(dual){
      const active=now-pairTime<220;
      if(active)elapsed+=dt;
      drawPair(active?dt:0,active);
    }else if(pos){
      elapsed+=dt;
      if(gameMode==='catch')advanceStars(dt);
    }
    put($('#points'),(gameMode==='cube'?'Repairs ':'Score ')+score+(gameMode==='pulse'?' · Streak '+streak:''));
    put($('#game-seconds'),Math.ceil(Math.max(0,30000-elapsed)/1000)+'s');
    if(!dual)put(result,!pos?'Paused · Show your hand to resume':gameMode==='pulse'?'Pinch the ring · 5 hits in a row boost your score':'Catch stars (+1) · Avoid diamonds (−2)');
    if(elapsed>=30000||gameMode==='meteor'&&lives<=0){
      result.textContent=$('#game-title').textContent+' · Final score '+score+' · Choose a game to replay';
      endRound();return;
    }
    gameFrame=requestAnimationFrame(playFrame);
  }
  const tabs=$('#game-tabs');
  for(const card of menu.querySelectorAll('[data-game]')){
    const tab=document.createElement('button');
    tab.dataset.game=card.dataset.game;
    tab.textContent=card.querySelector('b').textContent;
    tabs.append(tab);
  }
  tabs.onclick=menu.onclick=e=>{
    const button=e.target.closest('[data-game]');
    if(!button)return;
    if(gameMode===button.dataset.game)return;
    if(gameMode)endRound();
    gameMode=arcade.dataset.playing=button.dataset.game;
    for(const tab of tabs.children)tab.setAttribute('aria-pressed',String(tab.dataset.game===gameMode));
    $('#game-title').textContent=button.querySelector('b')?.textContent||button.textContent;
    arcade.scrollTop=0;
    menu.hidden=true;round.hidden=false;
    pulse.hidden=gameMode!=='pulse';paddle.hidden=!pulse.hidden;
    elapsed=score=streak=spawnAt=0;
    if(isDual()){paddle.hidden=true;startPair()}
    else if(!pulse.hidden)placePulse();
    else movePaddle(pos?.x??innerWidth/2);
    prevTime=performance.now();playFrame(prevTime);
  };
  const canvas=$('#dual-game'),ctx=canvas.getContext('2d');
  const isDual=()=>gameMode==='cube'||gameMode==='meteor';
  let pairTime=-Infinity,leftPalm,rightPalm,face,lockedUntil,grab,yaw,pitch,energy,lives,rocks,immune,shield;
  function resetPair(){
    pairTime=-Infinity;canvas.hidden=true;leftPalm=rightPalm=null;
  }
  function startPair(){
    resetPair();canvas.hidden=false;
    face=1+Math.floor(Math.random()*5);lockedUntil=immune=0;grab=null;yaw=.45;pitch=-.32;
    lives=3;energy=1;shield=false;rocks=[];
  }
  function trackPair(hands,now){
    if(!isDual()||!arcade.open||hands.length<2){
      if(now-pairTime<180&&isDual())return true;
      pairTime=-Infinity;return false;
    }
    const palms=hands.map(p=>{
      const dist=(a,b)=>Math.hypot((p[a].x-p[b].x)*video.videoWidth/video.videoHeight,p[a].y-p[b].y);
      return {x:1-p[9].x,y:p[9].y,gap:dist(4,8)/Math.max(.025,dist(5,17),dist(0,9)*.78)};
    }).sort((a,b)=>a.x-b.x);
    const fresh=now-pairTime>200;
    if(fresh){clearHand();grab=null}
    const mix=fresh?1:1-Math.exp(-(now-pairTime)/42);
    function ease(p,q){
      if(!q||fresh)return p;
      return {x:q.x+mix*(p.x-q.x),y:q.y+mix*(p.y-q.y),gap:p.gap};
    }
    leftPalm=ease(palms[0],leftPalm);rightPalm=ease(palms[1],rightPalm);
    pairTime=lastSeen=now;lastInput=Date.now();drawHand(hands[0],hands[1]);return true;
  }
  function drawPair(dt,active){
    const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2);
    if(!w||!h)return;
    if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
      canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
    }
    const c=ctx,ink=document.documentElement.classList.contains('red')?'#ff2525':'#f2f8ff';
    c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);
    c.strokeStyle=c.fillStyle=ink;c.lineWidth=1.4;c.lineJoin='round';
    function line(points,close=false){
      c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
      if(close)c.closePath();c.stroke();
    }
    function circle(x,y,r){c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.stroke()}
    const u=clamp(((leftPalm?.x??.32)-.15)/.34,0,1);
    const v=clamp(((rightPalm?.y??.5)-.24)/.52,0,1);
    let hint;
    if(gameMode==='cube'){
      let released=false;
      if(!active)grab=null;
      else if(!lockedUntil){
        const palms=[leftPalm,rightPalm];
        if(!grab){
          const hand=palms.findIndex(p=>p.gap<.42);
          if(hand>=0&&palms[1-hand].gap>.56){
            const {x,y}=palms[1-hand];
            grab={hand,x,y};
          }
        }else if(palms[grab.hand].gap>.58){
          released=true;grab=null;
        }else{
          // Integrate only the free hand. Regripping preserves the current angle.
          const move=palms[1-grab.hand];
          yaw+=(move.x-grab.x)*14;
          pitch=clamp(pitch+(move.y-grab.y)*8,-Math.PI/2,Math.PI/2);
          grab.x=move.x;grab.y=move.y;
        }
      }
      const a=yaw,b=pitch;
      const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
      const rotate=([x,y,z])=>[ca*x+sa*z,cb*y-sb*(ca*z-sa*x),sb*y+cb*(ca*z-sa*x)];
      const scale=Math.min(w,h)*.245;
      const project=p=>{const [x,y,z]=rotate(p),k=scale*7/(8-z);return [w/2+x*k,h/2+y*k]};
      const sides=[[0,0,1],[1,0,0],[0,0,-1],[-1,0,0],[0,1,0],[0,-1,0]];
      const aligned=rotate(sides[face])[2]>.935;
      if(released&&aligned){score++;lockedUntil=elapsed+720}
      if(lockedUntil&&elapsed>=lockedUntil){face=(face+1+Math.floor(Math.random()*5))%6;lockedUntil=0}
      c.globalAlpha=.19;circle(w/2,h/2,scale*1.9);c.globalAlpha=1;
      sides.forEach((normal,i)=>{
        const [nx,ny,nz]=rotate(normal);
        if(nz<=.125)return;
        const point=(x,y)=>project(i===4||i===5?[x,normal[1],y]:i%2?[normal[0],y,x]:[x,y,normal[2]]);
        for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
          const slot=i===face&&!j&&!k,x=j*2/3,y=k*2/3;
          const square=r=>line([point(x-r,y-r),point(x+r,y-r),point(x+r,y+r),point(x-r,y+r)],true);
          c.save();c.globalAlpha=slot?1:.46+nz*.4;
          if(slot){c.shadowColor=ink;c.shadowBlur=12;c.lineWidth=2.4}
          square(.307);
          if(slot&&!lockedUntil){
            c.fillStyle='#030407';c.fill();c.setLineDash([4,3]);square(.21);
            if(aligned){c.setLineDash([]);line([point(-.1,0),point(.1,0)]);line([point(0,-.1),point(0,.1)])}
          }else{c.globalAlpha=slot?.85:.14+.21*nz-.07*ny-.06*nx;c.fill()}
          c.restore();
        }
      });
      hint=lockedUntil?'Tile fitted':!grab?'Pinch and hold with either hand to grab the cube':aligned?'Aligned · Release your pinch to fit the tile':grab.hand===0?'Left hand holding · Move your right hand to rotate':'Right hand holding · Move your left hand to rotate';
    }else{
      const x=22+u*(w-44),y=h-36;
      if(rightPalm?.gap>.55||!energy)shield=false;
      else if(active&&rightPalm?.gap<.42&&energy>.12)shield=true;
      energy=clamp(energy+dt*(shield?-.00042:.00022),0,1);
      if(active&&elapsed>=spawnAt){
        rocks.push({x:16+Math.random()*(w-32),y:-18,r:9+Math.random()*7});
        spawnAt=elapsed+690-elapsed*.012;
      }
      c.globalAlpha=.4;
      for(let i=0;i<50;i++)c.fillRect((i*73.47)%w,(i*53+elapsed*(.03+i%3*.02))%h,1,2);
      c.globalAlpha=1;
      rocks=rocks.filter(r=>{
        r.y+=dt*(h+40)/(2400-elapsed*.037);
        if(active&&Math.hypot(r.x-x,r.y-y)<r.r+(shield?28:13)){
          if(shield)score+=3;
          else if(elapsed>=immune){lives--;immune=elapsed+1000}
          return false;
        }
        if(r.y>h+16){score++;return false}
        line(Array.from({length:9},(_,i)=>{
          const a=i*2*Math.PI/9+elapsed*.001,t=r.r*(i%2?.82:1);
          return [r.x+t*Math.cos(a),r.y+t*Math.sin(a)];
        }),true);return true;
      });
      c.save();c.shadowColor=ink;c.shadowBlur=8;
      if(elapsed<immune)c.globalAlpha=.45;
      line([[x,y-18],[x-14,y+13],[x,y+7],[x+14,y+13]],true);
      if(shield)circle(x,y,28);
      c.restore();
      for(let i=0;i<3;i++){c.globalAlpha=i<lives?1:.2;circle(16+i*15,15,4)}
      c.globalAlpha=1;c.strokeRect(w-103,11,90,7);line([[w-101,14.5],[w-101+86*energy,14.5]]);
      hint='Left hand steers · Pinch right to shield · Release to recharge';
    }
    put(result,active?hint:'Show both hands to play · Lower one to pause and use the cursor');
  }
// All distances are in viewport pixels. Time constants are independent of
// camera cadence and screen refresh rate.
function handFilter(){
  let anchor=null,previous=null,suspect=null,last=0,vx=0,vy=0,width=0;
  let reach=null;
  function project(u,v,palm,now){
    // Integrate hand motion, not the absolute position times gain. Changes
    // in apparent hand size alone must never move a stationary cursor.
    const target=clamp(.18/palm,1,3.5);
    if(!reach||now-reach.time>180){
      reach={u,v,x:clamp(u,0,1),y:clamp(v,0,1),gain:target,time:now};
    }
    const r=reach,dt=clamp(now-r.time,8,100);
    const gain=r.gain+(target-r.gain)*(1-Math.exp(-dt/260));
    // Filter before amplification. Small corrections retain fine control,
    // while a deliberate sweep covers the display with less arm movement.
    const dx=u-r.u,dy=v-r.v;
    const speed=Math.hypot(dx,dy)*gain*1000/dt;
    const sweep=clamp((speed-.23)/.95,0,1);
    const ease=sweep*sweep*(3-2*sweep);
    const follow=1-Math.exp(-dt/(34-25*ease));
    const travel=follow*gain*(1+1.12*ease)*((state.prefs.handDps??100)/100);
    const x=clamp(r.x+dx*travel,0,1),y=clamp(r.y+dy*travel,0,1);
    reach={u:r.u+dx*follow,v:r.v+dy*follow,x,y,gain,time:now};
    return {x,y,gain};
  }
  function reset(){
    reach=null;
    anchor=previous=suspect=null;last=vx=vy=width=0;
  }
  function sample(x,y,palm,now,diagonal){
    const dt=clamp(now-last,8,100);
    const scale=clamp(diagonal/1500,.6,2.5);
    if(anchor&&now-last>200)reset();
    if(!anchor){
      anchor={x,y};previous={x,y};width=palm;last=now;
      return {...anchor,width};
    }
    // A single erroneous detection must not fling the cursor across the page.
    if(Math.hypot(x-previous.x,y-previous.y)>diagonal*.23&&
       (!suspect||Math.hypot(x-suspect.x,y-suspect.y)>diagonal*.18)){
      suspect={x,y};return null;
    }
    suspect=null;last=now;
    const blend=1-Math.exp(-dt/34);
    vx+=((x-previous.x)/dt-vx)*blend;
    vy+=((y-previous.y)/dt-vy)*blend;
    previous={x,y};
    const speed=Math.hypot(vx,vy)/scale;
    const error=Math.hypot(x-anchor.x,y-anchor.y)/scale;
    // Strong damping at rest, low latency during a sweep or a deliberate correction.
    const motion=Math.max(0,speed-.075)+Math.max(0,error-4)*.025;
    // Let a small correction settle without a long, slow drift into the target.
    const correction=clamp((error-1.15)/2.1,0,1);
    const gain=1-Math.exp(-dt*(.0038+correction*.036+Math.min(.14,motion*.15)));
    anchor.x+=(x-anchor.x)*gain;anchor.y+=(y-anchor.y)*gain;
    width+=(palm-width)*(1-Math.exp(-dt/130));
    // Bridge camera frames only during deliberate travel. Limit the lead near a stop.
    const lead=clamp((speed-.14)*3,0,1)*Math.min(1,error/9);
    return {...anchor,width,vx:vx*lead,vy:vy*lead};
  }
  return {sample,reset,project};
}
  const bar=$('#hand-bar'),monitor=$('#hand-window'),viewButton=$('#hand-view');
  const mini=feed.querySelector('canvas'),screen=monitor.querySelector('canvas');
  const links=[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[17,0]];
  // Mirror verified landmarks only. Never copy camera pixels into the task preview.
  function drawTaskHands(hands,aspect){
    const w=taskHands.clientWidth,h=taskHands.clientHeight;
    if(!w||!h)return;
    const dpr=Math.min(devicePixelRatio,2);
    if(taskHands.width!==Math.round(w*dpr)||taskHands.height!==Math.round(h*dpr)){
      taskHands.width=Math.round(w*dpr);taskHands.height=Math.round(h*dpr);
    }
    const c=taskHands.getContext('2d');
    c.setTransform(dpr,0,0,dpr,0,0);
    c.clearRect(0,0,w,h);
    const ink=document.documentElement.classList.contains('red')?'#ff3838':'#fff';
    c.strokeStyle=c.fillStyle=ink;
    c.lineJoin=c.lineCap='round';
    c.globalAlpha=.17;c.lineWidth=1;
    c.beginPath();
    for(const x of [10,w-10])for(const y of [10,h-10]){
      c.moveTo(x+(x<w/2?10:-10),y);c.lineTo(x,y);c.lineTo(x,y+(y<h/2?10:-10));
    }
    c.stroke();
    for(const hand of hands){
      const xs=hand.map(p=>(1-p.x)*aspect),ys=hand.map(p=>p.y);
      const l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys);
      const scale=Math.min(h*1.6,h*.76/Math.max(b-t,.01),w*.42/Math.max(r-l,.01));
      const mx=(l+r)/2,my=(t+b)/2;
      const pad=(r-l)*scale/2+10;
      const cx=clamp(mx/aspect*w,pad,w-pad),cy=h*(.5+clamp((my-.5)*.28,-.07,.07));
      const xy=xs.map((x,i)=>[cx+(x-mx)*scale,cy+(ys[i]-my)*scale]);
      const distance=(i,j)=>Math.hypot(xs[i]-xs[j],ys[i]-ys[j]);
      const palm=Math.max(.025,distance(5,17),distance(0,9)*.78);
      const pinch=distance(4,8)<palm*(spreadStart==null?entryPinch:entryHold);
      c.globalAlpha=.12;
      c.beginPath();
      for(const i of [0,1,2,5,9,13,17])c.lineTo(...xy[i]);
      c.closePath();c.fill();
      c.beginPath();
      for(const path of links)path.forEach((i,k)=>c[k?'lineTo':'moveTo'](...xy[i]));
      c.lineWidth=clamp(palm*scale*.19,3,10);c.stroke();
      c.globalAlpha=.9;c.lineWidth=1.3;c.stroke();
      xy.forEach(([x,y],i)=>{
        c.beginPath();c.arc(x,y,i===4||i===8?2.7:1.55,0,Math.PI*2);c.fill();
      });
      if(pinch){
        c.beginPath();c.arc((xy[4][0]+xy[8][0])/2,(xy[4][1]+xy[8][1])/2,7,0,Math.PI*2);c.stroke();
      }
    }
  }
  let panelPosition=null,dragPanel=null;
  function placeMonitor(x,y){
    if(monitor.hidden)return;
    const w=monitor.offsetWidth,h=monitor.offsetHeight;
    const left=clamp(x??(state.prefs.handSide==='right'?innerWidth-w-16:16),6,Math.max(6,innerWidth-w-6));
    const top=clamp(y??($('.topbar').getBoundingClientRect().bottom+10),6,Math.max(6,innerHeight-h-6));
    monitor.style.transform='translate3d('+left+'px,'+top+'px,0)';
    panelPosition={left,top};
  }
  function fitMonitor(){placeMonitor(panelPosition?.left,panelPosition?.top)}
  new ResizeObserver(fitMonitor).observe(monitor);
  window.addEventListener('resize',fitMonitor);
  new MutationObserver(([change])=>{if(change.oldValue!==document.body.dataset.handSide){panelPosition=null;placeMonitor()}}).observe(document.body,{attributes:true,attributeFilter:['data-hand-side'],attributeOldValue:true});
  monitor.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||e.target.closest('button'))return;
    const rect=monitor.getBoundingClientRect();
    dragPanel={id:e.pointerId,x:e.clientX-rect.left,y:e.clientY-rect.top};
    monitor.setPointerCapture(e.pointerId);
  };
  monitor.onpointermove=e=>{
    if(dragPanel?.id===e.pointerId)placeMonitor(e.clientX-dragPanel.x,e.clientY-dragPanel.y);
  };
  monitor.onpointerup=monitor.onpointercancel=monitor.onlostpointercapture=()=>{dragPanel=null};
  monitor.querySelector('button').onclick=()=>showMonitor(false);
  function showMonitor(on){
    monitor.hidden=!on;
    if(on)fitMonitor();
    else{dragPanel=null;screen.width=0}
    viewButton.setAttribute('aria-pressed',String(on));
    viewButton.setAttribute('aria-label',on?'Close hand view':'Hand view');
    viewButton.dataset.tip=viewButton.getAttribute('aria-label');
  }
  viewButton.onclick=()=>showMonitor(monitor.hidden);

  const liveView=$('#live-gestures canvas');
  function drawLive(hands,aspect){
    const w=liveView.clientWidth,h=liveView.clientHeight;
    if(!w||!h)return;
    const ratio=Math.min(devicePixelRatio,2);
    if(liveView.width!==Math.round(w*ratio)||liveView.height!==Math.round(h*ratio)){
      liveView.width=Math.round(w*ratio);liveView.height=Math.round(h*ratio);
    }
    const c=liveView.getContext('2d');
    c.setTransform(ratio,0,0,ratio,0,0);c.clearRect(0,0,w,h);
    const states=[];
    hands.sort((a,b)=>b[9].x-a[9].x);
    hands.forEach((hand,index)=>{
      const distance=(i,j)=>Math.hypot((hand[i].x-hand[j].x)*aspect,hand[i].y-hand[j].y);
      const pinch=distance(4,8)<.5*Math.max(distance(5,17),distance(0,9)*.78);
      states.push(pinch?'Pinch':'Open');
      const vertical=h>w;
      const width=w/(vertical?1:hands.length),height=h/(vertical?hands.length:1);
      const size=Math.min(width,height)*.86;
      const scale=size/Math.max(.32,...hand.map(p=>Math.max(Math.abs(p.x-hand[9].x)*aspect,Math.abs(p.y-hand[9].y))*2));
      const ox=width*((vertical?0:index)+.5+(.5-hand[9].x)*.18);
      const oy=height*((vertical?index:0)+.5+(hand[9].y-.5)*.18);
      const xy=hand.map(p=>[ox+(hand[9].x-p.x)*scale*aspect,oy+(p.y-hand[9].y)*scale]);
      c.strokeStyle=document.documentElement.classList.contains('red')?'#ff3030':'#f5faff';
      c.lineWidth=1.4;c.lineJoin='round';c.beginPath();
      for(const chain of links)chain.forEach((n,i)=>i?c.lineTo(...xy[n]):c.moveTo(...xy[n]));
      c.stroke();c.fillStyle='#090909';
      xy.forEach(([x,y],i)=>{
        c.beginPath();c.arc(x,y,i===4||i===8?(pinch?5:3.5):1.6,0,Math.PI*2);c.fill();c.stroke();
      });
    });
    put($('#live-state'),states.join(' · ')||'Searching');
  }
  function drawHand(points,second){
    const aspect=video.videoWidth/video.videoHeight;
    const monitorVisible=!monitor.hidden&&!taskPreview.open&&view!=='map';
    if(!monitorVisible&&!gameMode&&!$('#settings').open)return;
    if(monitorVisible&&monitor.dataset.aspect!==String(aspect)){
      monitor.dataset.aspect=aspect;
      monitor.querySelector('.hand-lens').style.aspectRatio=String(aspect);
    }
    if(gameMode)drawLive([points,second].filter(Boolean),aspect);
    for(const canvas of [mini,screen]){
      if(canvas===mini?!$('#settings').open:!monitorVisible)continue;
      const ratio=Math.min(devicePixelRatio,2);
      const w=Math.round(canvas.clientWidth*ratio),h=Math.round(canvas.clientHeight*ratio);
      if(!w||!h)continue;
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
      const c=canvas.getContext('2d');
      c.clearRect(0,0,w,h);
      if(canvas===screen){
        const red=document.documentElement.classList.contains('red');
        c.strokeStyle=red?'#ff2929':'#fff';c.lineWidth=1.35*ratio;c.lineJoin='round';
        c.fillStyle='#090909';c.shadowColor='#000';c.shadowBlur=2*ratio;
        for(const hand of [points,second]){
          if(!hand)continue;
          const xy=hand.map(p=>[(1-p.x)*w,p.y*h]);
          c.beginPath();
          for(const chain of links)chain.forEach((i,k)=>c[k?'lineTo':'moveTo'](...xy[i]));
          c.stroke();
          xy.forEach(([x,y],i)=>{
            c.beginPath();c.arc(x,y,ratio*(i===4||i===8?2.9:1.45),0,Math.PI*2);c.fill();c.stroke();
          });
        }
        continue;
      }
      if(!points)continue;
      // Render landmarks only. Fit the hand while preserving its proportions.
      const xs=points.map(p=>1-p.x),ys=points.map(p=>p.y);
      const l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys);
      const scale=Math.min(.82*h/Math.max(.18,b-t),.86*w/Math.max(.18,(r-l)*aspect));
      const travel=Math.max(0,w-(r-l)*aspect*scale-16*ratio);
      const offset=clamp(((l+r)/2-.5)*1.45,-.5,.5)*travel;
      const vertical=canvas===screen?clamp(((t+b)/2-.5)*1.45,-.5,.5)*Math.max(0,h-(b-t)*scale-20*ratio):0;
      const xy=i=>[w/2+offset+(xs[i]-(l+r)/2)*aspect*scale,h/2+vertical+(ys[i]-(t+b)/2)*scale];
      const red=document.documentElement.classList.contains('red');
      c.strokeStyle=red?'#f00':'#fff';c.fillStyle='#080808';
      c.lineWidth=ratio*1.3;c.lineJoin='round';
      c.shadowColor=red?'#f008':'#fff7';c.shadowBlur=4*ratio;
      c.beginPath();
      for(const line of links)line.forEach((i,k)=>c[k?'lineTo':'moveTo'](...xy(i)));
      c.stroke();
      points.forEach((_,i)=>{
        const tip=i===4||i===8;
        c.beginPath();c.arc(...xy(i),ratio*(tip?3.6:1.8),0,Math.PI*2);c.fill();c.stroke();
      });
    }
    if(monitorVisible){
      monitor.classList.toggle('locked',!!points);
      put(monitor.querySelector('p'),second?'2 hands':!points?'Searching':closed?(dragging?'Holding':'Pinching'):'1 hand');
    }
  }
  const filter=handFilter();
  let candidate=null;
  let press=null,goal=null,dragging=false,prevFrame=0;
  const controls='button,a[href],input,select,textarea,label,#globe,#timer-track,[role="button"]';
  // Use the browser's topmost modal, including its backdrop. DOM order
  // differs from the opening order when editing a task from its details.
  function panelAt(x,y){
    return document.elementFromPoint(x,y)?.closest('dialog[open]');
  }
  function outside(panel,x,y){
    const b=panel.getBoundingClientRect();
    return x<b.left||x>b.right||y<b.top||y>b.bottom;
  }
  let cursorHost;
  function placeCursor(panel){
    const host=panel||document.body;
    if(cursorHost!==host){
      if(cursor.hidePopover&&cursor.matches(':popover-open'))cursor.hidePopover();
      host.append(cursor);
      cursorHost=host;
    }
    if(cursor.hidden)cursor.hidden=false;
    if(cursor.showPopover&&!cursor.matches(':popover-open')){
      cursor.popover='manual';
      cursor.showPopover();
    }
  }
  let reachScale=1;
  const rays=Array.from({length:8},(_,i)=>[Math.cos(i*Math.PI/4),Math.sin(i*Math.PI/4)]);
  function hitAt(x,y,el=document.elementFromPoint(x,y)){
    const panel=el?.closest('dialog[open]');
    const control=el?.closest(controls);
    if(el?.closest('#hand-window'))return el.closest('button')||monitor;
    if(panel&&!control){
      const close=panel.querySelector('[data-close]');
      if(close){
        const b=close.getBoundingClientRect();
        if(outside(panel,x,y)||(x>b.left-12&&x<b.right+12&&y>b.top-12&&y<b.bottom+12))return close;
      }
    }
    if(control?.matches('label')&&control.control)return control.control;
    if(control?.id==='water'||!control&&!el?.closest('dialog')){
      const box=$('#timer-face').getBoundingClientRect();
      const r=Math.hypot(x-box.left-box.width/2,y-box.top-box.height/2);
      if(box.width&&r>=box.width*.39&&r<=box.width*.53)return $('#timer-track');
    }
    // Prefer the exact hit. Only extend into empty space within the same panel.
    if(!control){
      const radius=12+8*(reachScale-1);
      let closest=null,best=radius+.01;
      for(const [dx,dy] of rays){
        const near=document.elementFromPoint(x+dx*radius,y+dy*radius)?.closest(controls);
        if(!near||near.disabled||near.closest('dialog[open]')!==panel||near.id==='water')continue;
        const target=near.control||near;
        if(target.disabled||(!target.matches('button,a[href]')&&reachScale<=1.1))continue;
        const rect=target.getBoundingClientRect();
        const distance=Math.hypot(Math.max(rect.left-x,0,x-rect.right),Math.max(rect.top-y,0,y-rect.bottom));
        if(distance<best){best=distance;closest=target}
      }
      return closest;
    }
    return control;
  }
  function release(cancel=false){
    const p=press;
    press=null;dragging=false;closed=false;
    if(!p)return;
    const t=p.target;
    t?.classList.remove('hand-held');
    if(t===monitor)return;
    if(t?.id==='timer-track'){
      ringTimer.handDrag(cancel?'cancel':'end',pos?.x,pos?.y);return;
    }
    if(t?.id==='globe'){if(!cancel&&!p.moved)earth.pick(p.x,p.y);return}
    if(p.back){
      if(!cancel&&p.back.open&&panelAt(p.x,p.y)===p.back){
        dismiss(p.back);cue();
      }
      return;
    }
    if(!t||!t.isConnected||t.disabled||!t.getClientRects().length)return;
    if(p.adjust){
      if(cancel)t.value=p.value;
      t.dispatchEvent(new Event('input',{bubbles:true}));
      if(!cancel)t.dispatchEvent(new Event('change',{bubbles:true}));
      return;
    }
    if(cancel||p.scrolled||!t.closest('dialog')&&document.querySelector('dialog:modal'))return;
    if(t.matches('select')){
      t.selectedIndex=(t.selectedIndex+1)%t.options.length;
      t.dispatchEvent(new Event('change',{bubbles:true}));return;
    }
    if(t===fullscreenButton&&!fullElement()&&!navigator.userActivation?.isActive){
      notify('Click the fullscreen button with your mouse or tap it to enter fullscreen.');return;
    }
    if(t.matches('input,textarea'))t.focus();
    t.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,composed:true,view:window,clientX:p.x,clientY:p.y,detail:1}));
  }
  function adjustHold(){
    const p=press,t=p.target;
    if(p.back)return;
    if(t===monitor){placeMonitor(p.origin.left+pos.x-p.x,p.origin.top+pos.y-p.y);return}
    if(t?.id==='timer-track'){ringTimer.handDrag('move',pos.x,pos.y);return}
    if(t?.id==='globe'){
      if(Math.hypot(pos.x-p.x,pos.y-p.y)>9)p.moved=true;
      return;
    }
    const dx=pos.x-p.x,dy=pos.y-p.y;
    const before=t?.value;
    if(t?.type==='range'){
      const b=t.getBoundingClientRect();
      t.value=+t.min+(t.max-t.min)*clamp((pos.x-b.left)/b.width,0,1);
    }else if(dragging&&t?.type==='time'){
      const n=((p.base+Math.round(dx/12)*5-Math.round(dy/24)*60)%1440+1440)%1440;
      t.value=pad(Math.floor(n/60))+':'+pad(n%60);
    }else if(dragging&&t?.type==='number'){
      t.value=clamp(Number(p.value)-Math.round(dy/8),Number(t.min||0),Number(t.max||999));
    }else{
      if(dragging&&p.scroll&&Math.abs(dy)>12){p.scroll.scrollTop=p.top-dy;p.scrolled=true}
      return;
    }
    if(before===t.value)return;
    p.adjust=true;t.dispatchEvent(new Event('input',{bubbles:true}));
  }
  function begin(now){
    const t=candidate?.isConnected&&candidate.getClientRects().length?candidate:hitAt(pos.x,pos.y);
    candidate=null;
    if(flight&&!t?.matches('[data-close],nav a'))return;
    if(flight)finishCamera();
    const el=document.elementFromPoint(pos.x,pos.y);
    let scroll=el;
    while(scroll&&!(scroll.scrollHeight>scroll.clientHeight+2&&/auto|scroll/.test(getComputedStyle(scroll).overflowY)))scroll=scroll.parentElement;
    const d=new Date();
    const back=t?.matches('[data-close]')?t.closest('dialog[open]'):null;
    press={back,origin:panelPosition,target:t,x:pos.x,y:pos.y,at:now,scroll,top:scroll?.scrollTop,value:t?.value,
      base:t?.valueAsNumber>=0?t.valueAsNumber/60000:d.getHours()*60+d.getMinutes()};
    t?.classList.add('hand-held');
    if(t?.id==='timer-track')ringTimer.handDrag('begin',pos.x,pos.y);
    if(t?.type==='range')adjustHold();
    closed=true;armed=false;holding=opened=0;lastInput=Date.now();
  }
  let lastMotion,hitX,hitY,hitTime=-Infinity,cadence=34;
  function moveCursor(now){
    const dt=clamp(now-prevFrame,1,48);prevFrame=now;
    if(!pos||!goal)return;
    if(now-lastSeen>220){clearHand();return}
    dragging=!!press&&(now-press.at>=250||
      ((press.target?.id==='timer-track'||press.target?.type==='range')&&
       now-press.at>=65&&Math.hypot(goal.x-press.x,goal.y-press.y)>12));
    if((!press&&!holding)||(dragging&&!opened&&!press.back)){
      const age=Math.max(0,now-lastSeen);
      const vx=goal.vx||0,vy=goal.vy||0;
      // Interpolate across measured camera intervals, with a bounded lead.
      const lead=press?0:Math.min(age+6,cadence*.92,22/Math.max(.01,Math.hypot(vx,vy)));
      const dx=clamp(goal.x+vx*lead,5,innerWidth-5)-pos.x;
      const dy=clamp(goal.y+vy*lead,5,innerHeight-5)-pos.y;
      const delta=Math.hypot(dx,dy);
      const mix=1-Math.exp(-dt/clamp(14+cadence*.13-delta*.16,10,22));
      if(delta>.65){pos.x+=dx*mix;pos.y+=dy*mix}
      if(!lastMotion||Math.hypot(pos.x-lastMotion.x,pos.y-lastMotion.y)>24){
        lastMotion={...pos};lastInput=Date.now();
      }
    }
    if(gameMode==="catch")movePaddle(pos.x);
    // Read hit geometry before moving the cursor to avoid forcing a second layout.
    const check=!press&&(Math.hypot(pos.x-hitX,pos.y-hitY)>=1.5||now-hitTime>=65||hover&&!hover.isConnected);
    let target;
    if(check||cursor.hidden||cursorHost?.open===false){
      const under=document.elementFromPoint(pos.x,pos.y);
      const panel=under?.closest('dialog[open]');
      if(check)target=hitAt(pos.x,pos.y,under);
      const closeHint=!!panel&&outside(panel,pos.x,pos.y)&&!flight;
      placeCursor(panel);
      cursor.classList.toggle('back-hint',closeHint);
    }
    cursor.classList.toggle('flip-hint',pos.x>innerWidth-(palmHold?.ready ? 220 : 100));
    cursor.style.transform='translate3d('+(pos.x-14)+'px,'+(pos.y-14)+'px,0) scale('+reachScale+')';
    cursor.classList.toggle('closed',closed);
    cursor.classList.toggle('grabbing',dragging);
    // Recheck stationary targets at a lower cadence.
    if(press)mark(press.target);
    else if(check){
      hitX=pos.x;hitY=pos.y;hitTime=now;
      mark(target);
    }
    if(dragging&&!opened&&now-lastSeen<90)adjustHold();
  }
  function update(points,now){
    drawHand(points);
    if(!points){
      holding=opened=0;
      if(now-lastSeen>180){if(pos)clearHand();put(info,'Show one open hand · Shift + H stops the camera')}
      return;
    }
    const aspect=video.videoWidth/video.videoHeight;
    const distance=(a,b)=>Math.hypot((points[a].x-points[b].x)*aspect,points[a].y-points[b].y);
    // Use the wrist-to-knuckle length as a second reference for tilted palms.
    const palm=Math.max(distance(5,17),distance(0,9)*.78);
    if(!Number.isFinite(palm)||palm<.034){holding=opened=0;return}
    const center=axis=>(points[5][axis]+points[9][axis]+points[13][axis]+points[17][axis])/4;
    if(lastSeen&&now-lastSeen>180)clearHand();
    const reach=filter.project((.81-center('x'))/.62,(center('y')-.2)/.6,palm,now);
    reachScale=1+.4*(reach.gain-1);
    const x=5+reach.x*(innerWidth-10),y=5+reach.y*(innerHeight-10);
    const sample=filter.sample(x,y,palm,now,Math.hypot(innerWidth,innerHeight));
    if(!sample){holding=opened=0;return}
    if(now>lastSeen&&now-lastSeen<110)cadence+=.24*(clamp(now-lastSeen,16,66)-cadence);
    lastSeen=now;
    goal=sample;
    if(!pos)pos={x,y};
    off.classList.add('tracked');
    const gap=distance(4,8)/(.6*sample.width+.4*palm);
    // Lock the highlighted target on pinch onset, before the fingers curl.
    // Require separate observations to press and release; never repeat a hold.
    if(gap>.59){
      holding=0;candidate=null;
      if(!opened)opened=now;
      else if(now-opened>=16){
        if(press)release();
        if(!enabled)return;
        armed=true;
      }
    }else if(armed&&gap<((hover===taskOrb||hover===mapTab)?.46:.36)){
      opened=0;
      if(!holding){holding=now;candidate=hover}
      else if(now-holding>=16)begin(now);
    }else{holding=opened=0;candidate=null}
    put(info,palmHold?.ready?'Make a fist to toggle Red Mode':closed?'Holding · Release to click':'Tracking · Pinch to click · Shift + H to stop');
  }

  // The cursor needs one palm. Request both on scan, preview, globe or dual games.
  function handCount(){
    return taskPreview.open||scan.open||!monitor.hidden||isDual()||earth.active()?2:1;
  }
  async function start(){
    if(!navigator.mediaDevices?.getUserMedia||!window.DecompressionStream){
      put(info,'Open this file in a recent Chrome or Edge browser with camera access.');return;
    }
    const id=++generation;
    if(state.prefs.scanHands!==false){
      if(audioContext&&state.prefs.sounds)prepareUIClip('hand-scan',audioContext);
      beginScan();
    }
    shortcut.hidden=true;lastInput=Date.now();
    idleTimer=setTimeout(checkIdle,cameraIdle);
    enabled=true;bar.hidden=off.hidden=false;put(toggle,'Stop');toggle.setAttribute('aria-pressed','true');
    put(info,'Allow camera access in your browser to begin.');
    try{
      const camera=navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'user',width:{ideal:640},height:{ideal:480},frameRate:{ideal:30,max:30}}});
      let count=handCount();
      // Prepare the local model while camera permission and playback settle.
      const preparing=openTracker(count).then(model=>{
        if(id!==generation){model.close();return}
        tracker=model;
        return model;
      },error=>({error}));
      const input=await camera;
      if(id!==generation){input.getTracks().forEach(t=>t.stop());return}
      stream=input;
      input.getVideoTracks()[0].onended=()=>{if(id===generation)stop('Camera disconnected. Enable to try again.')};
      video.srcObject=input;feed.hidden=false;
      put(info,'Starting local hand tracking…');
      await video.play();
      if(id!==generation)return;
      const model=await preparing;
      if(id!==generation)return;
      if(model.error)throw model.error;
      if(scan.open)put($('#scan-status'),'Show both open palms to the camera');
      let last=0,time=-1,videoFrame=-1,busy=false,pendingFrame=false;
      async function detect(now){
        busy=true;
        const mode=gameMode,needed=handCount();
        try{
          if(!model.capture&&needed!==count){
            await model.setOptions({numHands:needed});count=needed;
            if(id!==generation)return;
          }
          const detected=model.capture?await model.capture(now,needed):model.detectForVideo(video,now).landmarks;
          if(id!==generation||mode!==gameMode)return;
          const stamp=performance.now();
          const hands=confirmedHands(detected,stamp,video.videoWidth/video.videoHeight);
          if(scan.open){readScan(hands,stamp);return}
          if(taskPreview.open)drawTaskHands(hands,video.videoWidth/video.videoHeight);
          if(taskPreview.open&&previewZoomPair(hands,video.videoWidth/video.videoHeight,stamp)){
            resetRedHold();
            if(pos)clearHand();
            drawHand(hands[0],hands[1]);
            return;
          }
          if(redGesture(hands,stamp,video.videoWidth/video.videoHeight))return;
          if(earth.pair(hands,stamp,video.videoWidth/video.videoHeight)){
            if(pos)clearHand();
            drawHand(hands[0],hands[1]);
          }else if(!trackPair(hands,stamp))update(hands[0],stamp);
        }catch(error){
          if(id===generation){console.warn(error);stop('Tracking interrupted. Enable to retry.')}
        }finally{
          busy=false;
          // If inference ran past the next frame, sample the newest image immediately.
          if(pendingFrame&&id===generation)sampleCamera(performance.now());
        }
      }
      function sampleCamera(now){
        pendingFrame=false;
        // Prefer a decoded-frame counter, with a timed fallback for hidden video.
        const decoded=video.getVideoPlaybackQuality?.().totalVideoFrames;
        const fresh=decoded?decoded!==videoFrame||now-last>80:now-last>=28;
        if(!fresh||video.readyState<2||video.currentTime===time||now<=last)return;
        if(busy){pendingFrame=true;return}
        videoFrame=decoded;time=video.currentTime;last=now;
        detect(now);
      }
      function step(now){
        if(id!==generation)return;
        sampleCamera(now);
        if(enabled){moveCursor(now);frame=requestAnimationFrame(step)}
      }
      frame=requestAnimationFrame(step);
    }catch(err){
      if(id!==generation)return;
      console.warn('Camera control:',err.name,err.message);
      stop(err.name==='NotAllowedError'?'Camera blocked. Allow camera access in your browser and try again.':
        err.name==='NotFoundError'?'No camera found. Connect a camera and try again.':
        err.name==='NotReadableError'?'Camera busy. Close other camera apps and retry.':'Could not start tracking. Try opening the file in Chrome or Edge.');
    }
  }
  shortcut.onclick=()=>{if(!enabled)start()};
  toggle.onclick=()=>enabled?stop():start();
  off.onclick=()=>stop();
  window.addEventListener('keydown',e=>{
    if(enabled&&e.shiftKey&&e.code==='KeyH'){e.preventDefault();stop()}
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&enabled)stop()});
  window.addEventListener('pagehide',()=>stop());
  return {stop};
})();

const orbitObserver=new ResizeObserver(drawOrbit);
orbitObserver.observe(stage);
graduations();settle(Date.now());settings();route();save();
syncVisibility();
const releaseNotes=$('#release-notes'),releaseKey='orbit.release.1.2';
let releaseTimer;
function showReleaseOnce(){
  if(document.hidden||starting||$('dialog[open]'))return;
  try{if(localStorage.getItem(releaseKey))return}catch{}
  releaseNotes.classList.add('automatic');
  show(releaseNotes);
  releaseTimer=setTimeout(()=>releaseNotes.close(),5000);
  try{localStorage.setItem(releaseKey,'seen')}catch{}
}
releaseNotes.addEventListener('close',()=>{
  clearTimeout(releaseTimer);
  releaseNotes.classList.remove('automatic');
});
$('#release-open').onclick=()=>show(releaseNotes);
startClock();
if(document.hidden){
  document.addEventListener('visibilitychange',showReleaseOnce,{once:true});
}else if(!starting)showReleaseOnce();
// A forecast is independent of the checklist, including its storage and refresh cycle.
{
  const bar=$('#weather'),panel=$('#forecast'),results=$('#cities'),message=$('#city-message');
  const canonicalZone=z=>({'Asia/Saigon':'Asia/Ho_Chi_Minh','Asia/Calcutta':'Asia/Kolkata','Europe/Kiev':'Europe/Kyiv','Asia/Katmandu':'Asia/Kathmandu'}[z]||z);
  const zone=canonicalZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
  const defaultCity=zone==='Asia/Ho_Chi_Minh'?'Ho Chi Minh City':zone.includes('/')&&!zone.startsWith('Etc/')?zone.split('/').pop().replaceAll('_',' '):'';
  const storageKey='daily.forecast.2';
  let place,report,request=0,search=0,updated=0,refreshTimer;
  const airDial=$('#air'),airPanel=$('#air-details');
  function gauge(dial,value,label,percent,available){
    put(dial.querySelector('b'),value);
    put(dial.querySelector('span'),label);
    dial.classList.toggle('unavailable',!available);
    dial.querySelector('.reading').style.strokeDashoffset=100-clamp(percent,0,100);
  }
  const airInterval=20*60*1000;
  let airKey='',airVersion=0,airNext=0,airTimer,airBusy=false;
  function paintAir(data){
    const ok=Number.isFinite(data?.us_aqi)&&data.us_aqi>=0;
    const index=ok?Math.round(data.us_aqi):0;
    const rating=!ok?'N/A':index<=50?'Good':index<=100?'Medium':'Bad';
    gauge(airDial,ok?index:'--',rating,index/3,ok);
    airDial.setAttribute('aria-label','Air quality · '+(place?.name||'Weather city')+' · '+(ok?'US AQI '+index+' '+rating:'Unavailable, retry'));
    put($('#air-city'),place?.name||'Choose a city in Weather');
    const pm=[['PM2.5',data?.pm2_5],['PM10',data?.pm10]].filter(([,v])=>Number.isFinite(v)).map(([k,v])=>k+'  '+v+' µg/m³');
    put($('#air-info'),ok?['US AQI  '+index+' · '+rating,...pm,data.time?'Local time  '+data.time.slice(11,16):''].filter(Boolean).join('\n'):'Air quality unavailable.');
    $('#air-retry').hidden=ok;
  }
  async function checkAir(force=false){
    const valid=Number.isFinite(place?.latitude)&&Number.isFinite(place?.longitude);
    const location=valid?place.latitude+','+place.longitude:'';
    if(location!==airKey||!navigator.onLine||!valid){
      airVersion++;airNext=0;airBusy=false;clearTimeout(airTimer);
      airKey=location;$('#air-retry').disabled=false;paintAir(null);
    }
    if(!valid||!navigator.onLine||document.hidden||saver.open||airBusy)return;
    clearTimeout(airTimer);
    if(force!==true&&Date.now()<airNext){
      airTimer=setTimeout(checkAir,airNext-Date.now());return;
    }
    const version=++airVersion;
    airBusy=true;$('#air-retry').disabled=true;
    try{
      const result=await json('https://air-quality-api.open-meteo.com/v1/air-quality',{
        latitude:place.latitude,longitude:place.longitude,current:'us_aqi,pm2_5,pm10',timezone:'auto'
      });
      if(version===airVersion)paintAir(result.current);
    }catch{if(version===airVersion)paintAir(null)}
    finally{
      if(version===airVersion){
        airBusy=false;$('#air-retry').disabled=false;
        airNext=Date.now()+airInterval;airTimer=setTimeout(checkAir,airInterval);
      }
    }
  }
  airDial.onclick=()=>show(airPanel);
  $('#air-retry').onclick=()=>{
    if(!place){airPanel.close();bar.click();return}
    checkAir(true);
  };
  document.addEventListener('visibilitychange',checkAir);
  saver.addEventListener('close',checkAir);
  window.addEventListener('online',checkAir);
  window.addEventListener('offline',checkAir);

  const cloud='<path d="M2 17v-7h5V5h10v5h5v7Z"/>';
  const precipitation='<g transform="translate(0 -3)">'+cloud+'</g>';
  Object.assign(glyphs,{
    clouds:cloud,
    partly:'<path d="M11 9V6H5v7h2M8 2v1M1 10h1M3 5l1 1m9-2-1 1"/><g transform="translate(4 6) scale(.85)">'+cloud+'</g>',
    rain:precipitation+'<path d="m7 17-1 3m6-3-1 5m6-5-1 3"/>',
    snow:precipitation+'<path d="M6 18h.1M12 20h.1M18 18h.1"/>',
    fog:'<path d="M5 6h14M2 10h16M6 14h16M4 18h14"/>',
    storm:precipitation+'<path d="m13 12-4 6h5l-3 5"/>'
  });
  function condition(code,day=true){
    if(code===0)return [day?'today':'moon','Clear'];
    if(code<=2)return ['partly','Partly cloudy'];
    if(code===3)return ['clouds','Overcast'];
    if(code<=48)return ['fog','Fog'];
    if(code>=95)return ['storm','Thunderstorms'];
    if(code>=71&&code<=77||code>=85)return ['snow','Snow'];
    return ['rain',code<=57?'Drizzle':code>=80?'Showers':'Rain'];
  }
  function reading(temp,code,day){
    const [symbol,label]=condition(code,day);
    return {symbol,label,temp:Math.round(temp)+'°'};
  }
  async function json(url,params){
    const controller=new AbortController(),limit=setTimeout(()=>controller.abort(),10000);
    try{
      const response=await fetch(url+'?'+new URLSearchParams(params),{signal:controller.signal,referrerPolicy:'no-referrer'});
      if(!response.ok)throw Error('Weather service unavailable');
      return await response.json();
    }finally{clearTimeout(limit)}
  }
  async function cities(name){
    const data=await json('https://geocoding-api.open-meteo.com/v1/search',{name,count:10,language:'en'});
    return (data.results||[]).map(c=>({name:c.name,region:[c.admin1?.startsWith(c.name)?null:c.admin1,c.country].filter(Boolean).join(', '),latitude:c.latitude,longitude:c.longitude,timezone:c.timezone}));
  }
  async function forecast({latitude,longitude}){
    const {current:c,hourly:h,daily:d}=await json('https://api.open-meteo.com/v1/forecast',{
      latitude,longitude,timezone:'auto',forecast_days:7,current:'temperature_2m,weather_code,is_day',
      hourly:'temperature_2m,weather_code,is_day',daily:'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max'
    });
    if(d.time.length!==7||!Number.isFinite(c.temperature_2m)||!Number.isFinite(c.weather_code)||
       !d.time.every((date,i)=>Number.isFinite(Date.parse(date))&&Number.isFinite(d.weather_code[i])&&
       Number.isFinite(d.temperature_2m_max[i])&&Number.isFinite(d.temperature_2m_min[i])))throw Error('Invalid forecast');
    const periods=['09','14','19'].map(hour=>{
      const n=h.time.indexOf(d.time[0]+'T'+hour+':00');
      if(!Number.isFinite(h.temperature_2m[n])||!Number.isFinite(h.weather_code[n]))throw Error('Missing period');
      return reading(h.temperature_2m[n],h.weather_code[n],h.is_day[n]);
    });
    const days=d.time.map((date,i)=>({date,code:d.weather_code[i],high:Math.round(d.temperature_2m_max[i]),low:Math.round(d.temperature_2m_min[i]),rain:d.precipitation_probability_max?.[i]}));
    return {current:reading(c.temperature_2m,c.weather_code,c.is_day),periods,days,time:c.time.slice(11,16)};
  }
  function displayWeather(status){
    const now=$('#conditions'),periods=$('#periods'),week=$('#week');
    now.replaceChildren();periods.replaceChildren();week.replaceChildren();
    const city=place?.name||defaultCity||'Set city',r=report?.current;
    const info=el('span','weather-info');
    info.append(el('b','',city),el('small','',r?(status?'Saved · ':'')+r.label:status||'Connecting'));

    if(r)now.append(el('b','',r.temp+'C'));
    now.append(info);
    put($('#weather-title'),place?[place.name,place.region].filter(Boolean).join(' · '):city);
    put($('#weather-status'),status||'Updated '+report.time+' local');
    ['Morning','Afternoon','Evening'].forEach((text,i)=>{
      const cell=el('span','period'),p=report?.periods[i];
      const value=el('span','');
      if(p){value.append(el('span','sr-only',p.label+' '),p.temp)}
      else value.textContent='—';
      const label=el('small','',text);label.dataset.hour=['09','14','19'][i];cell.append(label,value);periods.append(cell);
    });
    const today=new Date();
    const days=report?.days||Array.from({length:7},(_,i)=>({date:stamp(new Date(today.getFullYear(),today.getMonth(),today.getDate()+i))}));
    const min=Math.min(...days.map(d=>d.low)),max=Math.max(...days.map(d=>d.high));
    for(const [i,d] of days.entries()){
      const row=el('div','forecast-day'),date=new Date(d.date+'T12:00:00');
      const name=el('span','day-name',i?date.toLocaleDateString('en',{weekday:'short'}):'Today');
      name.append(el('small','',date.toLocaleDateString('en',{day:'numeric',month:'short'})));
      row.append(name);
      if(report){
        const [symbol,label]=condition(d.code);
        const sky=el('span','sky'),rain=el('span','rain');
        sky.append(label);
        rain.append(d.rain==null?'—':'Rain '+d.rain+'%');
        const range=el('span','temp-range'),line=el('i','');
        line.style.left=(d.low-min)/Math.max(1,max-min)*100+'%';
        line.style.width=(d.high-d.low)/Math.max(1,max-min)*100+'%';
        range.append(line);
        row.append(sky,rain,el('span','low',d.low+'°'),range,el('b','',d.high+'°'));
      }else row.append(el('span','muted','—'));
      week.append(row);
    }
  }
  function localDay(){
    const parts=new Intl.DateTimeFormat('en-CA',{timeZone:place.timezone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts();
    return ['year','month','day'].map(k=>parts.find(v=>v.type===k).value).join('-');
  }
  async function refreshWeather(target=place){
    const id=++request;
    clearTimeout(refreshTimer);
    if(target!==place){place=target;report=null;updated=0}
    if(report&&localDay()!==report.days[0].date)report=null;
    displayWeather('Updating…');
    try{
      if(!target){
        if(!defaultCity)return displayWeather('Choose city');
        const matches=await cities(defaultCity);
        if(id!==request)return;
        target=matches.find(c=>canonicalZone(c.timezone)===zone);
        if(!target)return displayWeather('Choose city');
        place=target;
      }
      checkAir();
      const next=await forecast(target);
      if(id!==request)return;
      report=next;updated=Date.now();
      try{localStorage.setItem(storageKey,JSON.stringify({place,report,updated}))}catch{}
      displayWeather();
    }catch{
      if(id===request)displayWeather(report?'Saved · '+report.time+' local':'Unavailable · Retry');
    }finally{
      if(id===request)refreshTimer=setTimeout(checkWeather,report?60000:300000);
    }
  }
  function checkWeather(){
    if(document.hidden||saver.open)return;
    if(!report||Date.now()-updated>=900000||localDay()!==report.days[0].date)refreshWeather();
    else {clearTimeout(refreshTimer);refreshTimer=setTimeout(checkWeather,60000)}
  }
  $('#city-form').onsubmit=async e=>{
    e.preventDefault();
    const name=$('#city').value.trim(),id=++search;
    results.replaceChildren();put(message,'Searching…');
    try{
      const matches=await cities(name);
      if(id!==search)return;
      put(message,matches.length?'':'No city found. Try another name.');
      for(const city of matches){
        const b=button('city-choice',null,null,()=>{
          results.replaceChildren();$('#city').value='';refreshWeather(city);
        });
        b.append(city.name,el('small','',city.region));results.append(b);
      }
    }catch{if(id===search)put(message,'City search unavailable. Check your connection.')}
  };
  $('#city').oninput=()=>{search++;results.replaceChildren();put(message,'')};
  $('#retry').onclick=()=>refreshWeather();
  bar.onclick=()=>{show(panel);bar.setAttribute('aria-expanded','true');panel.scrollTop=0};
  panel.addEventListener('close',()=>{bar.setAttribute('aria-expanded','false');$('#city').value='';$('#city').oninput()});
  saver.addEventListener('close',checkWeather);
  document.addEventListener('visibilitychange',checkWeather);
  window.addEventListener('online',()=>refreshWeather());
  try{
    const cache=JSON.parse(localStorage.getItem(storageKey));
    if(cache?.place&&Array.isArray(cache.report?.days)&&cache.report.days.length===7&&
       cache.report.days.every(d=>Number.isFinite(d?.high)&&Number.isFinite(d.low)&&Number.isFinite(d.code))&&
       cache.report.current?.temp&&cache.report.periods?.length===3){
      place=cache.place;
      if(cache.report.days[0].date===localDay()){report=cache.report;updated=cache.updated;displayWeather()}
    }
  }catch{place=report=null}
  if(document.hidden&&!report)displayWeather('Connecting');
  checkWeather();
  checkAir();
}

// Render hints in the app's typeface, including within native modal top layers.
{
  const hint=el('div','tooltip');
  hint.hidden=true;
  let delay;
  function hide(){clearTimeout(delay);hint.hidden=true}
  document.addEventListener('pointerover',e=>{
    hide();
    const control=e.target.closest('[data-tip]');
    if(!control||e.pointerType==='touch')return;
    delay=setTimeout(()=>{
      if(!control.matches(':hover'))return;
      (control.closest('dialog')||document.body).append(hint);
      put(hint,control.dataset.tip);hint.hidden=false;
      const b=control.getBoundingClientRect(),w=hint.offsetWidth;
      hint.style.left=clamp(b.left+(b.width-w)/2,6,innerWidth-w-6)+'px';
      hint.style.top=(b.top>54?b.top-hint.offsetHeight-6:b.bottom+6)+'px';
    },480);
    control.addEventListener('pointerleave',hide,{once:true});
  });
  for(const event of ['click','keydown','scroll','pointerdown','close'])document.addEventListener(event,hide,true);
}

})();
