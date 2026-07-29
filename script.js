const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];const WA='919929562585';
const images={
consult:'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=2200',
team:'https://images.pexels.com/photos/6129045/pexels-photo-6129045.jpeg?auto=compress&cs=tinysrgb&w=2200',
doctor:'https://images.pexels.com/photos/5207102/pexels-photo-5207102.jpeg?auto=compress&cs=tinysrgb&w=2200',
pediatric:'https://images.pexels.com/photos/7659564/pexels-photo-7659564.jpeg?auto=compress&cs=tinysrgb&w=2200',
clinic:'https://images.pexels.com/photos/3845126/pexels-photo-3845126.jpeg?auto=compress&cs=tinysrgb&w=2200',
care:'https://images.pexels.com/photos/5214958/pexels-photo-5214958.jpeg?auto=compress&cs=tinysrgb&w=2200',
lab:'https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg?auto=compress&cs=tinysrgb&w=2200',
female:'https://images.pexels.com/photos/5998474/pexels-photo-5998474.jpeg?auto=compress&cs=tinysrgb&w=2200',
hospital:'https://images.pexels.com/photos/668300/pexels-photo-668300.jpeg?auto=compress&cs=tinysrgb&w=2200',
senior:'https://images.pexels.com/photos/7578803/pexels-photo-7578803.jpeg?auto=compress&cs=tinysrgb&w=2200'
};
const colors=[{name:'Clinical Teal',hex:'#0d6f75'},{name:'Medical Blue',hex:'#2d6fb8'},{name:'Soft Green',hex:'#3d8a72'},{name:'Calm Violet',hex:'#6d63a8'},{name:'Rose',hex:'#b55f72'},{name:'Navy',hex:'#3f5875'},{name:'Warm Coral',hex:'#c36f52'},{name:'Slate',hex:'#6c7b83'}];
const texts=[
{name:'Listening',k:'Doctors · Diagnostics · Everyday Care',t:'Care That Starts With Listening.',p:'Clear information, practical support and simple appointments.'},
{name:'Everyday',k:'Primary Care · Preventive Health',t:'The Right Care, Closer to Home.',p:'Everyday consultations with a clear next step.'},
{name:'Specialists',k:'Specialists · Coordinated Care',t:'One Place to Begin the Conversation.',p:'Specialist access with organised appointment support.'},
{name:'Children',k:'Paediatrics · Family Support',t:'Care for Growing Families.',p:'Calm consultations and practical guidance for parents.'},
{name:'Diagnostics',k:'Tests · Reports · Follow-up',t:'Know What to Expect Before the Test.',p:'Preparation, timing and report details made clear.'},
{name:'Women',k:'Women’s Health · Preventive Care',t:'Care That Respects the Whole Picture.',p:'Thoughtful consultations with privacy and clarity.'},
{name:'Senior',k:'Senior Care · Follow-up · Support',t:'More Time for the Questions That Matter.',p:'Clear reviews, medicine lists and family coordination.'}
];
const heroStyles=[
{name:'Calm Consultation',className:'hero-01',photo:images.consult,color:'#0d6f75',text:0},
{name:'Care Team',className:'hero-02',photo:images.team,color:'#2d6fb8',text:2},
{name:'Doctor Portrait',className:'hero-03',photo:images.doctor,color:'#3d8a72',text:1},
{name:'Paediatric Care',className:'hero-04',photo:images.pediatric,color:'#b55f72',text:3},
{name:'Bright Clinic',className:'hero-05',photo:images.clinic,color:'#6c7b83',text:1},
{name:'Consultation Glass',className:'hero-06',photo:images.care,color:'#6d63a8',text:0},
{name:'Diagnostics Morning',className:'hero-07',photo:images.lab,color:'#2d6fb8',text:4},
{name:'Women’s Health',className:'hero-08',photo:images.female,color:'#b55f72',text:5},
{name:'Hospital Access',className:'hero-09',photo:images.hospital,color:'#3f5875',text:2},
{name:'Senior Care',className:'hero-10',photo:images.senior,color:'#c36f52',text:6}
];
const departments=[
{name:'General Medicine',icon:'GM',desc:'Everyday illness, follow-up and preventive care.'},
{name:'Cardiology',icon:'CV',desc:'Heart-related consultation and coordinated testing.'},
{name:'Dermatology',icon:'SK',desc:'Skin, hair and nail concerns assessed by a specialist.'},
{name:'Paediatrics',icon:'PD',desc:'Consultations for infants, children and adolescents.'},
{name:'Orthopaedics',icon:'OR',desc:'Bone, joint, injury and mobility-related consultation.'},
{name:'Diagnostics',icon:'DX',desc:'Tests, preparation guidance and report coordination.'}
];
const doctors=[
{name:'Dr. Meera Joshi',focus:'General Medicine',photo:images.female},
{name:'Dr. Arjun Rao',focus:'Cardiology',photo:images.doctor},
{name:'Dr. Naina Kapoor',focus:'Paediatrics',photo:images.pediatric}
];
let state={style:0,color:0,text:0,styleLocked:false,colorLocked:false,textLocked:false,fontLocked:false,auto:true},styleTimer,colorTimer,textTimer;

function rgb(hex){hex=hex.replace('#','');const n=parseInt(hex,16);return[(n>>16)&255,(n>>8)&255,n&255].join(',')}
function save(){localStorage.setItem('aarogya-settings',JSON.stringify({style:state.style,color:state.color,text:state.text,styleLocked:state.styleLocked,colorLocked:state.colorLocked,textLocked:state.textLocked,fontLocked:state.fontLocked,theme:document.documentElement.dataset.theme,font:document.documentElement.style.getPropertyValue('--font')}))}
function restore(){try{const s=JSON.parse(localStorage.getItem('aarogya-settings')||'{}');if(Number.isInteger(s.style))state.style=s.style;if(Number.isInteger(s.color))state.color=s.color;if(Number.isInteger(s.text))state.text=s.text;state.styleLocked=!!s.styleLocked;state.colorLocked=!!s.colorLocked;state.textLocked=!!s.textLocked;state.fontLocked=!!s.fontLocked;if(s.theme)document.documentElement.dataset.theme=s.theme;if(s.font)document.documentElement.style.setProperty('--font',s.font)}catch{}}
function setColor(hex,index=null){document.documentElement.style.setProperty('--accent',hex);document.documentElement.style.setProperty('--accent-rgb',rgb(hex));$('#colorPicker').value=hex;if(index!==null)state.color=index;save()}
function setText(i){state.text=(i+texts.length)%texts.length;const x=texts[state.text];$('#heroKicker').textContent=x.k;$('#heroTitle').textContent=x.t;$('#heroText').textContent=x.p;$$('#textList button').forEach((b,n)=>b.classList.toggle('active',n===state.text));save()}
function setStyle(i,user=false){state.style=(i+heroStyles.length)%heroStyles.length;const x=heroStyles[state.style];$('.hero').className=`hero ${x.className}`;$('#heroImage').style.backgroundImage=`url("${x.photo}")`;$('#styleName').textContent=`${String(state.style+1).padStart(2,'0')} · ${x.name}`;$$('#styleDots button').forEach((b,n)=>b.classList.toggle('active',n===state.style));$$('#styleList button').forEach((b,n)=>b.classList.toggle('active',n===state.style));if(!state.colorLocked)setColor(x.color,colors.findIndex(c=>c.hex===x.color));if(!state.textLocked)setText(x.text);save();if(user)restartAuto()}
function restartAuto(){clearInterval(styleTimer);clearInterval(colorTimer);clearInterval(textTimer);if(!state.auto)return;styleTimer=setInterval(()=>{if(!state.styleLocked)setStyle(state.style+1)},60000);colorTimer=setInterval(()=>{if(!state.colorLocked){state.color=(state.color+1)%colors.length;setColor(colors[state.color].hex,state.color)}},18000);textTimer=setInterval(()=>{if(!state.textLocked)setText(state.text+1)},24000)}

heroStyles.forEach((x,i)=>{const d=document.createElement('button');d.textContent=String(i+1).padStart(2,'0');d.onclick=()=>setStyle(i,true);$('#styleDots').appendChild(d);const b=document.createElement('button');b.textContent=x.name;b.onclick=()=>setStyle(i,true);$('#styleList').appendChild(b)});
colors.forEach((c,i)=>{const b=document.createElement('button');b.style.background=c.hex;b.title=c.name;b.setAttribute('aria-label',c.name);b.onclick=()=>setColor(c.hex,i);$('#colorList').appendChild(b)});
texts.forEach((x,i)=>{const b=document.createElement('button');b.textContent=x.name;b.onclick=()=>setText(i);$('#textList').appendChild(b)});

$('#departmentGrid').innerHTML=departments.map(d=>`<article class="department-card reveal visible"><div class="department-icon">${d.icon}</div><h3>${d.name}</h3><p>${d.desc}</p><button data-department="${d.name}">Request Appointment →</button></article>`).join('');
$$('[data-department]').forEach(b=>b.onclick=()=>wa(`Clinic appointment enquiry\nDepartment: ${b.dataset.department}\nPlease share available doctors and timings.`));

$('#doctorGrid').innerHTML=doctors.map(d=>`<article class="doctor-card reveal visible"><div class="doctor-photo" style="background-image:url('${d.photo}')"></div><div class="doctor-body"><span>CONCEPT PROFILE</span><h3>${d.name}</h3><b>${d.focus}</b><p>Replace qualifications, registration number, experience and schedule with verified information.</p><button data-doctor="${d.name}">Request Appointment →</button></div></article>`).join('');
$$('[data-doctor]').forEach(b=>b.onclick=()=>wa(`Doctor appointment enquiry\nDoctor: ${b.dataset.doctor}\nPlease confirm the verified schedule and availability.`));

function wa(message){window.open(`https://wa.me/${WA}?text=${encodeURIComponent(message)}`,'_blank')}
$('#diagnosticEnquiry').onclick=()=>wa('Diagnostic test enquiry\nPlease share the test name, preparation, availability, price and report timeline.');
$('#appointmentForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.currentTarget);wa(`Clinic appointment request\nPatient: ${f.get('name')}\nPhone: ${f.get('phone')}\nDepartment: ${f.get('department')}\nVisit type: ${f.get('visit')}\nPreferred date: ${f.get('date')}\nPreferred time: ${f.get('time')}\nBrief note: ${f.get('notes')}\nPlease confirm availability.`)};
$('#contactForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.currentTarget);wa(`Clinic website enquiry\nName: ${f.get('name')}\nBusiness: ${f.get('business')}\nPhone: ${f.get('phone')}\nBusiness type: ${f.get('type')}\nRequirement: ${f.get('message')}`)};

function lockButton(id,key,label){const b=$(id);b.onclick=()=>{state[key]=!state[key];b.classList.toggle('locked',state[key]);b.textContent=state[key]?`${label} Locked`:`Lock ${label}`;save()}}
lockButton('#lockStyle','styleLocked','Style');lockButton('#lockColor','colorLocked','Color');lockButton('#lockText','textLocked','Text');lockButton('#lockFont','fontLocked','Font');
$('#previousStyle').onclick=()=>setStyle(state.style-1,true);
$('#nextStyle').onclick=()=>setStyle(state.style+1,true);
$('#customizerToggle').onclick=()=>$('#customizerPanel').classList.toggle('open');
$('#autoToggle').onclick=e=>{state.auto=!state.auto;e.target.textContent=state.auto?'Pause Auto':'Play Auto';restartAuto()};
$('#colorPicker').oninput=e=>setColor(e.target.value);
$('#colorSearch').onchange=e=>{const v=e.target.value.trim().toLowerCase(),found=colors.find(c=>c.name.toLowerCase().includes(v));if(found)setColor(found.hex,colors.indexOf(found));else if(/^#[0-9a-f]{6}$/i.test(v))setColor(v)};
$('#fontSelect').onchange=e=>{document.documentElement.style.setProperty('--font',e.target.value);save()};
$('#fontSearch').onchange=e=>{const v=e.target.value.trim();if(v){document.documentElement.style.setProperty('--font',`${v}, Arial, sans-serif`);save()}};
$('#themeToggle').onclick=e=>{const dark=document.documentElement.dataset.theme!=='dark';document.documentElement.dataset.theme=dark?'dark':'light';e.target.textContent=dark?'Light Mode':'Dark Mode';save()};
$('#menuButton').onclick=()=>{const n=$('#navLinks');n.classList.toggle('open');$('#menuButton').setAttribute('aria-expanded',n.classList.contains('open'))};
$$('#navLinks a').forEach(a=>a.onclick=()=>$('#navLinks').classList.remove('open'));
$('#emergencyClose').onclick=()=>$('.emergency-bar')?.remove();

const observer=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)x.target.classList.add('visible')}),{threshold:.1});
$$('.reveal').forEach(x=>observer.observe(x));

restore();
setStyle(state.style);
if(state.colorLocked)setColor(colors[state.color]?.hex||colors[0].hex,state.color);
if(state.textLocked)setText(state.text);
[['#lockStyle','styleLocked','Style'],['#lockColor','colorLocked','Color'],['#lockText','textLocked','Text'],['#lockFont','fontLocked','Font']].forEach(([id,key,label])=>{const b=$(id);b.classList.toggle('locked',state[key]);b.textContent=state[key]?`${label} Locked`:`Lock ${label}`});
$('#themeToggle').textContent=document.documentElement.dataset.theme==='dark'?'Light Mode':'Dark Mode';
restartAuto();