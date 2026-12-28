// A003 STATE + NAV
let S=JSON.parse(localStorage.getItem("silvervale_v1")||"null")||{silver:120,stamina:100,inv:{},bank:{},equip:{},orders:[],quest:0,questDone:false,tier:0,xp:0,name:"Newcomer"};if(!S.bank)S.bank={};if(!S.name)S.name="Newcomer";if(S.equip&&S.equip.Hand&&!S.equip["Right Hand"]){S.equip["Right Hand"]=S.equip.Hand;delete S.equip.Hand}
let currentTab="map";let selectedMap="farm";let craftSel={item:0,tier:0,qual:"Low"};let selectedBag=null;let selectedBank=null;let craftSlotFilter="All";let craftSearch="";let bagTab="Materials";let bankTab="Materials";let lastCrafted=null;let bagKeep=new Set();
function parseItem(k){let m=k.match(/^(.*) T(\d) - (.+)$/);if(!m)return{name:k,tier:"",qual:""};return{name:m[1],tier:"T"+m[2],qual:m[3]}}
function recipeForItem(fullName){let base=parseItem(fullName).name;return RECIPES.find(r=>r.name===base)}
function esc(s){return s.replace(/'/g,"\\'")}
function save(){localStorage.setItem("silvervale_v1",JSON.stringify(S));render()}
function log(m){let d=document.getElementById("log");d.innerHTML="<div>"+m+"</div>"+d.innerHTML}
function toast(m){let t=document.getElementById("toast");t.textContent=m;t.style.display="block";setTimeout(()=>t.style.display="none",2600)}
function add(item,qty){S.inv[item]=(S.inv[item]||0)+qty}
function countInv(){return Object.values(S.inv).reduce((a,b)=>a+b,0)}
function countBank(){return Object.values(S.bank).reduce((a,b)=>a+b,0)}
function qualityFor(zone){return zone==="Deep"?"High":zone==="Danger"?"Rare":Math.random()<.55?"Low":"Middle"}
function pickTier(map,zone){let tiers=[...map.tier].sort((a,b)=>a-b);let min=Math.min(...tiers),max=Math.max(...tiers);let weights=tiers.map(t=>{if(zone==="Danger")return (t-min+1)*(t-min+1);if(zone==="Deep")return (max-t+1);return (max-t+1)*(max-t+1)});let total=weights.reduce((a,b)=>a+b,0),r=Math.random()*total,acc=0;for(let i=0;i<tiers.length;i++){acc+=weights[i];if(r<=acc)return tiers[i]}return tiers[0]}
function equippedSet(){let sets={};for(let k in S.equip){let it=S.equip[k];if(it)sets[it.set]=(sets[it.set]||0)+1}let best="";let mx=0;for(let k in sets)if(sets[k]>mx){mx=sets[k];best=k}return{set:best,count:mx}}
function goTo(tab){currentTab=tab;window.scrollTo({top:0,behavior:"smooth"});render()}
function goTabByName(name){goTo(name)}
function selectGate(id){selectedMap=id;currentTab="gather";window.scrollTo({top:0,behavior:"smooth"});render()}
function backBtn(){return `<button class="back" onclick="goTo('map')">← Back to Silvervale Map</button>`}
