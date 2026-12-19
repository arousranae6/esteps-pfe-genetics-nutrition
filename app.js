
const weeklyData = [{"label": "01 Sep", "steps": 4697}, {"label": "08 Sep", "steps": 4847}, {"label": "15 Sep", "steps": 4507}, {"label": "22 Sep", "steps": 4671}, {"label": "29 Sep", "steps": 2117}, {"label": "06 Oct", "steps": 1318}, {"label": "13 Oct", "steps": 1622}, {"label": "20 Oct", "steps": 2056}, {"label": "27 Oct", "steps": 2495}, {"label": "03 Nov", "steps": 2572}, {"label": "10 Nov", "steps": 2677}, {"label": "17 Nov", "steps": 3042}, {"label": "24 Nov", "steps": 3098}];

const hedi = {
  fullName:"Hédi Mansour", patientFile:"ZFC-0417", dob:"1955-03-14", visitDate:"2026-11-25",
  livesWith:"my daughter", height:172, weightNow:68, weightBefore:74, unplanned:"yes",
  meals:2, appetite:"Less than before", eggs:2, meat:1, fish:0, legumes:3,
  dairy:"1 yogurt", water:"3 glasses", chewing:"yes", chewingDetail:"dentures hurt",
  supplements:"none", walking:"walks less since the fall in October", falls:1,
  fallDate:"2026-10-01", insole:"yes", medicines:"for blood pressure",
  daylight:"rarely goes out", dnaConsent:false
};

function $(id){return document.getElementById(id)}
function setRadio(name,val){ document.querySelectorAll(`input[name="${name}"]`).forEach(x=>x.checked=x.value===val); }
function getRadio(name){ return document.querySelector(`input[name="${name}"]:checked`)?.value || ""; }

function loadHedi(){
  Object.entries(hedi).forEach(([k,v])=>{
    if(["unplanned","chewing","insole"].includes(k)) setRadio(k,v);
    else if($(k)) {
      if($(k).type==="checkbox") $(k).checked=!!v; else $(k).value=v;
    }
  });
  toggleChewing();
}

function getData(){
  const ids=["fullName","patientFile","dob","visitDate","livesWith","height","weightNow","weightBefore","meals","appetite","eggs","meat","fish","legumes","dairy","water","chewingDetail","supplements","walking","falls","fallDate","medicines","daylight"];
  const o={}; ids.forEach(id=>o[id]=$(id).value);
  o.unplanned=getRadio("unplanned"); o.chewing=getRadio("chewing"); o.insole=getRadio("insole"); o.dnaConsent=$("dnaConsent").checked;
  return o;
}

function calculate(d){
  const h=Number(d.height)/100, w=Number(d.weightNow), old=Number(d.weightBefore);
  const bmi=(h>0&&w>0)?w/(h*h):null;
  const loss=(old>0&&w>0&&old>w)?((old-w)/old*100):0;
  return {bmi,loss};
}

function flagHtml(cls,title,body){
  return `<div class="flag ${cls}"><h4>${title}</h4><p>${body}</p></div>`;
}

function renderClinician(d){
  const c=calculate(d);
  $("clinicianName").textContent=d.fullName || "Unnamed patient";
  $("clinicianMeta").textContent=`${d.patientFile || "No file number"} • visit ${d.visitDate || "date not set"}`;
  $("mBmi").textContent=c.bmi?c.bmi.toFixed(1):"—";
  $("mWeightLoss").textContent=c.loss?`${c.loss.toFixed(1)}% loss`:"—";

  let flags=[];
  if(d.unplanned==="yes" && c.loss>=5){
    flags.push(flagHtml(c.loss>=10?"high":"medium",
      `Unplanned weight loss: ${c.loss.toFixed(1)}%`,
      "Flag for dietitian assessment. The prototype uses a conservative review threshold of ≥5% unplanned loss over ~3–6 months; it does not diagnose malnutrition."
    ));
  }
  const lowIntake=(Number(d.meals)>0 && Number(d.meals)<=2) || d.appetite==="Less than before" || d.chewing==="yes";
  if(lowIntake){
    const reasons=[];
    if(Number(d.meals)>0 && Number(d.meals)<=2) reasons.push(`${d.meals} meals/day`);
    if(d.appetite==="Less than before") reasons.push("appetite less than before");
    if(d.chewing==="yes") reasons.push(`chewing difficulty${d.chewingDetail?": "+d.chewingDetail:""}`);
    flags.push(flagHtml("medium","Reduced intake / eating difficulty", `${reasons.join("; ")}. Dietitian to assess intake, oral/dental barriers and suitable food options.`));
  }
  if(Number(d.falls)>=1 || /less/i.test(d.walking)){
    flags.push(flagHtml("medium","Mobility decline after fall",
      "Self-report plus insole data support review: average valid-wear steps fell from 4,657/day before 1 Oct to 2,268/day after it. This is descriptive, not a diagnosis."
    ));
  }
  if(!flags.length) flags.push(flagHtml("ok","No automatic review flag","No rule fired from the current entries. Clinician judgment still applies."));
  $("flags").innerHTML=flags.join("");
}

function saveForm(e){
  e.preventDefault();
  const d=getData();
  localStorage.setItem("zeroClinicAssessment",JSON.stringify(d));
  renderClinician(d); drawChart();
  $("saveStatus").textContent="Saved in this browser.";
  document.querySelector('[data-target="clinicianView"]').click();
}

function toggleChewing(){
  const show=getRadio("chewing")==="yes";
  $("chewingDetailWrap").style.display=show?"block":"none";
}

function drawChart(){
  const el=$("stepChart"), W=900,H=220,pad=35;
  const max=5500,min=0;
  const x=i=>pad+i*(W-2*pad)/(weeklyData.length-1);
  const y=v=>H-pad-(v-min)/(max-min)*(H-2*pad);
  let grid="";
  [0,2500,5000].forEach(v=>{grid+=`<line x1="${pad}" y1="${y(v)}" x2="${W-pad}" y2="${y(v)}" stroke="#e5e8ee"/><text x="2" y="${y(v)+4}" font-size="11" fill="#7a8494">${v}</text>`;});
  const path=weeklyData.map((d,i)=>`${i?"L":"M"}${x(i)},${y(d.steps)}`).join(" ");
  const dots=weeklyData.map((d,i)=>`<circle cx="${x(i)}" cy="${y(d.steps)}" r="3.5" fill="#3f6f57"><title>${d.label}: ${d.steps} steps/day</title></circle>`).join("");
  const labels=weeklyData.map((d,i)=> i%2===0?`<text x="${x(i)}" y="${H-8}" text-anchor="middle" font-size="10" fill="#7a8494">${d.label}</text>`:"").join("");
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img"><title>Weekly average steps</title>${grid}<path d="${path}" fill="none" stroke="#3f6f57" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${dots}${labels}</svg>`;
}

document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".tab").forEach(b=>b.classList.remove("active"));
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));
  btn.classList.add("active"); $(btn.dataset.target).classList.add("active");
}));
$("loadHedi").addEventListener("click",loadHedi);
$("patientForm").addEventListener("submit",saveForm);
document.querySelectorAll('input[name="chewing"]').forEach(x=>x.addEventListener("change",toggleChewing));

const saved=localStorage.getItem("zeroClinicAssessment");
if(saved){
  const d=JSON.parse(saved);
  Object.entries(d).forEach(([k,v])=>{
    if(["unplanned","chewing","insole"].includes(k)) setRadio(k,v);
    else if($(k)){ if($(k).type==="checkbox")$(k).checked=!!v; else $(k).value=v; }
  });
  toggleChewing(); renderClinician(d);
} else {
  loadHedi();
}
drawChart();
