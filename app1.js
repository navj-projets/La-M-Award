/* LA MÉ AWARD · app1.js (partie 1 sur 2) */
/* ============ RÉGLAGES ============ */
const WB="https://pay.wave.com/m/M_ci_BsVtsF_0PH8q/c/ci/?amount=";
const C={
 quand:"Vacances 2027",
 date:"2027-08-07T19:00:00",                     // date du compte à rebours : à remplacer par la date exacte
 lieu:"À définir, région de La Mé",
 gif:"akye.gif",
 tel:"+2250564939858",
 emails:["navjboutique@gmail.com","navjboutique225@gmail.com","axnheritierbassaw@gmail.com"],
 adminEmail:"navjboutique@gmail.com",            // SEUL cet e-mail peut entrer dans l'espace organisateur
 firebase:{apiKey:"AIzaSyBsWJAFWPfh-V8mSuBMtbpEdfQ_ZevJDh8",authDomain:"la-me-award.firebaseapp.com",projectId:"la-me-award",storageBucket:"la-me-award.firebasestorage.app",messagingSenderId:"621421996889",appId:"1:621421996889:web:1a1f671df9e9bd0e9bfa48"},
 liens:{},
 passes:[
  {id:"bronze",nom:"BRONZE",prix:3000,cls:"t-br",desc:"L'entrée à la cérémonie",av:["Entrée à la cérémonie","Place debout"]},
  {id:"argent",nom:"ARGENT",prix:5000,cls:"t-ag",desc:"Une place assise",av:["Entrée à la cérémonie","Place assise"]},
  {id:"or",nom:"OR",prix:10000,cls:"t-or",desc:"Placement privilégié",av:["Placement privilégié","Rafraîchissement offert","10 votes offerts"]},
  {id:"platine",nom:"PLATINE",prix:20000,cls:"t-pl",desc:"Le cercle des invités d'honneur",av:["Table VIP","Cocktail et mignardises offerts","Photo avec les artistes","30 votes offerts"]}],
 bonus:{bronze:0,argent:0,or:10,platine:30},
 /* VOTES : 1 vote = 200 FCFA */
 packs:[{n:1,p:200},{n:5,p:1000},{n:10,p:2000},{n:25,p:5000},{n:50,p:10000}],
 /* PARTENAIRES : ne promets que ce que tu peux tenir */
 partenaires:[
  {id:"bronze",nom:"BRONZE",prix:25000,cls:"t-br",av:["Logo sur la page Partenaires","Remerciement sur nos réseaux"]},
  {id:"argent",nom:"ARGENT",prix:50000,cls:"t-ag",av:["Logo sur la page d'accueil","Annonce pendant la cérémonie"]},
  {id:"or",nom:"OR",prix:100000,cls:"t-or",av:["Logo en grand sur la page d'accueil","Annonce pendant la cérémonie","Espace de présentation le jour J"]},
  {id:"platine",nom:"PLATINE",prix:250000,cls:"t-pl",av:["Partenaire principal","Logo en tête de l'accueil","Banderole le jour J","Prise de parole sur scène"]}],
 /* ESPACE PUBLICITAIRE */
 pubOffres:[
  {id:"d1",cat:"Débutant",nom:"DÉCOUVERTE",prix:2000,jours:7,fiches:false,av:["Ta bannière dans l'espace publicitaire de l'accueil","Visible pendant 7 jours","Lien direct vers ta page"]},
  {id:"d2",cat:"Débutant",nom:"ESSENTIEL",prix:5000,jours:30,fiches:false,av:["Ta bannière dans l'espace publicitaire de l'accueil","Visible pendant 30 jours","Lien direct vers ta page"]},
  {id:"p1",cat:"Pro",nom:"PRO",prix:10000,jours:30,fiches:false,av:["Bannière en tête de l'espace publicitaire","Visible pendant 30 jours","Lien direct vers ta page"]},
  {id:"p2",cat:"Pro",nom:"PRO PLUS",prix:25000,jours:90,fiches:true,av:["Bannière en tête de l'accueil","Affichée aussi sur les fiches des artistes","Visible pendant 90 jours"]}],
 /* AGENDA CULTUREL : annonces de concerts et d'événements */
 annOffres:[
  {id:"a1",nom:"ANNONCE",prix:1000,jours:7,vedette:false,av:["Ton annonce dans l'agenda culturel Akyé","Visible jusqu'à la date de l'événement (7 jours maximum)","Boutons Appeler et WhatsApp"]},
  {id:"a2",nom:"VEDETTE",prix:5000,jours:30,vedette:true,av:["En tête de l'agenda et sur la page d'accueil","Visible jusqu'à la date de l'événement (30 jours maximum)","Boutons Appeler, WhatsApp et billetterie"]}],
 annTypes:["Concert","Festival","Cérémonie traditionnelle","Spectacle","Soirée culturelle","Lancement d'album ou de clip","Autre événement culturel"],
 premiumPrix:5000,
 dons:[1000,2000,5000,10000,20000,50000],
 rangs:[{min:50000,nom:"Parrain d'honneur"},{min:20000,nom:"Grand parrain"},{min:5000,nom:"Parrain"},{min:0,nom:"Ami de la culture"}],
 /* CATÉGORIES DE RÉCOMPENSES (une candidature = une catégorie) */
 cats:[
  {g:"Musique",l:["Artiste de l'année","Meilleur chanteur","Meilleure chanteuse","Meilleur groupe","Meilleur album","Meilleur single de l'année","Meilleure collaboration","Révélation de l'année","Meilleur instrumentiste","Meilleur clip vidéo","Meilleure production musicale","Meilleur arrangeur / beatmaker"]},
  {g:"Tradition et culture Akyé",l:["Meilleur chant traditionnel","Meilleure danse traditionnelle","Meilleur tambourinaire","Meilleur conteur","Meilleure tenue traditionnelle","Ambassadeur de la culture Akyé"]},
  {g:"Scène et spectacle",l:["Meilleur humoriste","Meilleur danseur / danseuse","Meilleur groupe de danse","Meilleur animateur / MC","Meilleur DJ"]},
  {g:"Mode et beauté",l:["Meilleur styliste","Meilleur modèle","Meilleur coiffeur / maquilleur"]},
  {g:"Médias et création",l:["Meilleur réalisateur / vidéaste","Meilleur photographe","Meilleur créateur de contenu digital","Meilleure émission ou média local"]},
  {g:"Business et promotion",l:["Meilleur promoteur d'événements","Meilleur producteur","Meilleur label / maison de production","Meilleur manager d'artiste","Meilleur entrepreneur culturel"]},
  {g:"Jeunesse",l:["Jeune talent de l'année"]},
  {g:"Rencontre des cultures (artistes invités)",l:["Artiste invité de l'année","Meilleure collaboration interculturelle","Meilleur hommage à la culture Akyé"]}],
 jury:["Prix d'honneur (carrière)","Prix spécial du jury","Prix de l'engagement pour la culture Akyé"],
 /* DÉPARTEMENTS, SOUS-PRÉFECTURES ET VILLAGES : pour ajouter un village, mets une virgule puis "Nom" dans la liste v */
 sp:[
  {d:"Adzopé",s:"Adzopé",v:["Abousekakoi","Adzopé","Ahokoi","Ahouabo","Annanguié","Biasso","Bouapé","Djougbosso","Duquesne-Crémone","Miadzin","Moapé","N'Koupé","Zodji"]},
  {d:"Adzopé",s:"Agou",v:["Agou","Andé","Ayalo","Boudépé","Diapé","Grand Akoudzin","N'Guessankoi"]},
  {d:"Adzopé",s:"Annépé",v:["Annépé","Bassadzin","Diasson","Lobo-Akoudzi","Nyan"]},
  {d:"Adzopé",s:"Assikoi",v:["Adonkoi","ApiAdji","Assikoi","Lobé-Hopé","Massandji"]},
  {d:"Adzopé",s:"Bécédi-Brignan",v:[]},
  {d:"Adzopé",s:"Yakassé-Mé",v:[]},
  {d:"Akoupé",s:"Akoupé",v:[]},{d:"Akoupé",s:"Afféry",v:[]},{d:"Akoupé",s:"Bécouéfin",v:[]},
  {d:"Alépé",s:"Alépé",v:[]},{d:"Alépé",s:"Oghlwapo",v:[]},{d:"Alépé",s:"Aboisso-Comoé",v:[]},{d:"Alépé",s:"Allosso",v:[]},{d:"Alépé",s:"Danguira",v:[]},
  {d:"Yakassé-Attobrou",s:"Yakassé-Attobrou",v:[]},{d:"Yakassé-Attobrou",s:"Biéby",v:[]},{d:"Yakassé-Attobrou",s:"Abongoua",v:[]}],
 /* REPRÉSENTANTS : exemple  "Agou":{rep:"Nom Prénom",tel:"+2250700000000"} */
 reps:{}
};
[200,1000,2000,3000,5000,10000,20000,25000,50000,100000,250000].forEach(n=>C.liens[n]=WB+n);
C.sp.forEach(x=>{if(!x.v.includes(x.s))x.v.unshift(x.s)});
const allV=()=>[...new Set(C.sp.flatMap(x=>x.v))].sort((a,b)=>a.localeCompare(b,'fr'));
const MERCI="Merci à toutes celles et tous ceux qui soutiennent la culture Akyé. Grâce à vous, nos traditions, nos artistes et nos villages sont honorés. Que chaque geste de générosité nous rapproche et fasse rayonner la culture Akyé.";
const DUP="Cet ID de transaction est déjà utilisé, ou la demande est refusée. Vérifie l'ID.";
/* ============ OUTILS ============ */
const $=s=>document.querySelector(s);
const g=x=>$('#'+x)?$('#'+x).value.trim():'';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=u=>/^https?:\/\//i.test(u||'')?esc(u):'';
const fmt=n=>Number(n).toLocaleString('fr-FR')+' FCFA';
const uid=()=>Math.random().toString(36).slice(2,10);
const wa=t=>`https://wa.me/${C.tel.replace(/\D/g,'')}?text=${encodeURIComponent(t)}`;
const waNum=t=>{const d=String(t||'').replace(/\D/g,'');return d.length==10?'225'+d:d};
const vt=n=>n+' vote'+(n>1?'s':'');
const mail=e=>/^\S+@\S+\.\S+$/.test(e);
const rang=m=>(C.rangs.find(r=>m>=r.min)||C.rangs[C.rangs.length-1]).nom;
const LOAD='<div class="box mu">Chargement…</div>';
const dfull=ms=>new Date(ms).toLocaleString('fr-FR',{dateStyle:'full',timeStyle:'short'});
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),3600)}
async function run(f){try{await f()}catch(e){console.error(e);toast(e.code=='permission-denied'?'Action refusée par la sécurité du site.':'Erreur. Vérifie ta connexion et réessaie.')}}
function partager(t,h){const u=location.href.split('#')[0]+(h?'#'+h:'');
 if(navigator.share)navigator.share({title:'LA MÉ AWARD',text:t,url:u}).catch(()=>{});else window.open('https://wa.me/?text='+encodeURIComponent(t+' '+u),'_blank')}
function shareSite(){partager('LA MÉ AWARD : honorons la culture Akyé ! Vote pour ton artiste.')}
function share(i){const a=S.artists.find(x=>x.id==i);if(a)partager(`Vote pour ${a.nom} (${a.village}) à LA MÉ AWARD !`,'a-'+i)}
function shareU(i){const a=S.artists.find(x=>x.id==i);if(a)partager(`Découvre l'univers de ${a.nom} sur LA MÉ AWARD !`,'u-'+i)}
function shEv(i){const e=S.annonces.find(x=>x.id==i);if(e)partager(`${e.titre} · ${dfull(e.date)} · ${e.lieu} — Agenda culturel Akyé sur LA MÉ AWARD`,'agenda')}
function guideShare(){partager("Comment payer sur LA MÉ AWARD : 1) choisis ton achat, 2) paie avec Wave (ou MTN Money pour les dons, partenariats, publicités et annonces), 3) copie l'ID de transaction du reçu, 4) colle-le sur le site et envoie. Ton achat est activé après vérification.",'aide')}
function shareDon(){partager('Je soutiens la culture Akyé avec LA MÉ AWARD ! Rejoins le mouvement et deviens parrain.','donateurs')}
function copier(t){if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>toast('Numéro copié'),()=>toast(t));else toast(t)}
function readImg(f,mx,t){return new Promise(r=>{if(!f)return r('');const i=new Image(),u=URL.createObjectURL(f);
 i.onload=()=>{const k=Math.min(1,mx/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);r(t=='png'?c.toDataURL('image/png'):c.toDataURL('image/jpeg',.7))};
 i.onerror=()=>r('');i.src=u})}
const NET={tiktok:/(^|\.)tiktok\.com$/,facebook:/(^|\.)(facebook\.com|fb\.com|fb\.watch)$/,instagram:/(^|\.)instagram\.com$/,youtube:/(^|\.)(youtube\.com|youtu\.be)$/};
function okLink(n,u){if(!u)return true;try{return /^https?:/.test(u)&&NET[n].test(new URL(u).hostname.replace(/^www\./,''))}catch(e){return false}}
function checkLinks(){for(const[n,id,t]of[['tiktok','tk','TikTok'],['facebook','fb','Facebook'],['instagram','ig','Instagram'],['youtube','yt','YouTube']]){if(!okLink(n,g(id))){toast('Lien '+t+' invalide : colle le lien de ta page '+t);return false}}return true}
const pct=a=>{const k=[a.photo,a.bio,a.tel,a.tiktok,a.facebook,a.instagram,a.youtube,(a.videos||[]).length>0];return Math.round(k.filter(Boolean).length/k.length*100)};
/* liens musique et vidéo : seuls les sites connus sont acceptés (protection contre les faux liens) */
const MH=["youtube.com","youtu.be","spotify.com","music.apple.com","audiomack.com","boomplay.com","deezer.com","soundcloud.com","tiktok.com","facebook.com","fb.watch","instagram.com","vimeo.com"];
const hostOk=(u,d)=>{try{const x=new URL(u),h=x.hostname.replace(/^www\./,'');return x.protocol=='https:'&&(h==d||h.endsWith('.'+d))}catch(e){return false}};
const okMedia=u=>MH.some(d=>hostOk(u,d));
const PF=[["spotify","Spotify"],["apple","Apple Music"],["audiomack","Audiomack"],["boomplay","Boomplay"],["deezer","Deezer"],["ytmusic","YouTube Music"],["soundcloud","SoundCloud"]];
const PFH={spotify:"spotify.com",apple:"music.apple.com",audiomack:"audiomack.com",boomplay:"boomplay.com",deezer:"deezer.com",ytmusic:"youtube.com",soundcloud:"soundcloud.com"};
function yid(u){try{const x=new URL(u),h=x.hostname.replace(/^www\.|^m\./,'');let i='';
 if(h=='youtu.be')i=x.pathname.slice(1);
 else if(h=='youtube.com'||h=='music.youtube.com'){if(x.pathname=='/watch')i=x.searchParams.get('v')||'';else{const m=x.pathname.match(/^\/(shorts|embed|live)\/([\w-]+)/);if(m)i=m[2]}}
 return /^[\w-]{6,15}$/.test(i)?i:''}catch(e){return ''}}
const media=m=>{const i=yid(m.u);return `<div class="box"><b>${esc(m.t)}</b>${i?`<div class="yt" style="background-image:url(https://i.ytimg.com/vi/${i}/hqdefault.jpg)" onclick="playYT(this,'${i}')"></div>`:''}<a class="btn o" target="_blank" rel="noopener" href="${url(m.u)}">Ouvrir le lien</a></div>`};
function playYT(e,i){e.classList.add('on');e.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${i}?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;e.onclick=null}
/* ============ BASE DE DONNÉES ET CONNEXION (Firebase) ============ */
let fs=null,FV=null,AU=null,OK=false,LAST=0,LOADED=false,LP=null;
try{firebase.initializeApp(C.firebase);fs=firebase.firestore();FV=firebase.firestore.FieldValue;AU=firebase.auth();OK=true}catch(e){}
const S={artists:[],vit:[],partners:[],dons:[],pubs:[],annonces:[],user:null,admin:false,owned:[]};
let view='home',arg=null,CUR={},POST=null,RID=0,NEXT=null,authRes,VOTING=false,UV=null;
const AUTHP=new Promise(r=>authRes=r);
const API={
 load(force){if(!OK)return Promise.resolve(false);if(LP)return LP;if(!force&&LOADED&&Date.now()-LAST<90000)return Promise.resolve(false);
  LP=(async()=>{try{
   const t=new Promise((_,r)=>setTimeout(()=>r(new Error('t')),25000));
   const[a,v]=await Promise.race([Promise.all([fs.collection('artists').where('statut','==','ok').get(),fs.collection('vitrine').get()]),t]);
   const m=s=>s.docs.map(x=>({...x.data(),id:x.id}));S.artists=m(a);S.vit=m(v);
   S.partners=S.vit.filter(x=>x.type=='partner');S.dons=S.vit.filter(x=>x.type=='don');S.pubs=S.vit.filter(x=>x.type=='pub');S.annonces=S.vit.filter(x=>x.type=='annonce');
   LOADED=true;LAST=Date.now();return true}
  catch(e){toast('Chargement lent. Vérifie ta connexion internet.');return false}finally{LP=null}})();return LP},
 async add(c,o){return(await fs.collection(c).add(o)).id},
 async get(c,id){const d=await fs.collection(c).doc(id).get();return d.exists?{...d.data(),id:d.id}:null},
 async upd(c,id,p){await fs.collection(c).doc(id).update(p)},
 async del(c,id){await fs.collection(c).doc(id).delete()},
 async q(c,k,v){const s=await fs.collection(c).where(k,'==',v).get();return s.docs.map(d=>({...d.data(),id:d.id}))},
 async getUser(e){const d=await fs.collection('users').doc(e).get();return d.exists?d.data():null},
 async addRef(c,o){const b=fs.batch(),r=fs.collection(c).doc();
  b.set(fs.collection('refs').doc(encodeURIComponent(String(o.ref).toUpperCase())),{c,ts:Date.now()});b.set(r,o);
  try{await b.commit();return r.id}catch(e){if(e.code=='permission-denied')return null;throw e}}
};
const hs=async s=>{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('lame|'+s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')};
const pw=async(e,c)=>(await hs(e+'|'+c)).slice(0,24);
async function signUserIn(e,c){const p=await pw(e,c);
 try{await AU.signInWithEmailAndPassword(e,p)}
 catch(x){
  if(x.code=='auth/wrong-password')throw new Error('code');
  if(['auth/user-not-found','auth/invalid-credential','auth/invalid-login-credentials'].includes(x.code)){
   try{await AU.createUserWithEmailAndPassword(e,p)}catch(y){if(y.code=='auth/email-already-in-use')throw new Error('code');throw y}
  }else throw x}}
const authErr=x=>({'auth/operation-not-allowed':"La connexion n'est pas encore activée dans Firebase (Authentication).",'auth/too-many-requests':"Trop d'essais. Réessaie dans quelques minutes.",'auth/network-request-failed':'Connexion internet instable.','auth/invalid-email':'E-mail invalide.'}[x.code]||('Erreur de connexion ('+(x.code||x.message)+')'));
function onAuth(u){S.admin=!!u&&u.email==C.adminEmail;
 if(u){if(!S.user||S.user.email!=u.email)S.user={email:u.email,credits:0};
  API.getUser(u.email).then(x=>{if(x){S.user=x;if(view=='artist')render()}}).catch(()=>{});
  API.q('owners','email',u.email).then(x=>{S.owned=x.map(o=>o.id)}).catch(()=>{})}
 else{S.user=null;S.owned=[]}
 authRes()}
if(OK)AU.onAuthStateChanged(onAuth);else authRes();
function needAuth(v,a){NEXT={v,a};toast('Connecte-toi à « Mon espace » pour continuer');setTimeout(()=>go('space'),0);return''}
function logAct(act,info){if(OK&&S.admin)fs.collection('journal').add({act,info:String(info||'').slice(0,200),by:S.user?S.user.email:'',ts:Date.now()}).catch(()=>{})}
/* ============ AFFICHAGE ============ */
const IC={home:"M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",artists:"M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3",pass:"M3 7h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4z",support:"M12 21s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z",space:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0"};
const ele=c=>`<svg class="ele ${c||''}" viewBox="0 0 120 90"><use href="#ele"/></svg>`;
const flag=(id,w)=>`<svg class="flag" width="${w}" height="${Math.round(w*.75)}" viewBox="-6 -12 112 84"><defs><clipPath id="${id}"><path d="M0 6 Q25 -4 50 6 T100 6 L100 62 Q75 72 50 62 T0 62 Z"><animate attributeName="d" dur="2.6s" repeatCount="indefinite" values="M0 6 Q25 -4 50 6 T100 6 L100 62 Q75 72 50 62 T0 62 Z;M0 6 Q25 16 50 6 T100 6 L100 62 Q75 52 50 62 T0 62 Z;M0 6 Q25 -4 50 6 T100 6 L100 62 Q75 72 50 62 T0 62 Z"/></path></clipPath><linearGradient id="${id}s" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset=".25" stop-color="#fff" stop-opacity=".14"/><stop offset=".5" stop-color="#000" stop-opacity=".16"/><stop offset=".75" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient></defs><g clip-path="url(#${id})"><rect x="0" y="-12" width="34" height="84" fill="#F77F00"/><rect x="33" y="-12" width="34" height="84" fill="#fff"/><rect x="66" y="-12" width="35" height="84" fill="#009E60"/><rect x="0" y="-12" width="101" height="84" fill="url(#${id}s)"/></g><rect x="-4" y="-10" width="3.5" height="84" rx="1.5" fill="url(#gg)"/></svg>`;
const parade=()=>{const r=Array.from({length:8},()=>ele()).join('');return `<div class="parade"><div>${r}${r}</div></div>`};
const catSel=(id,fn,all)=>`<select id="${id}"${fn?` onchange="${fn}"`:''}>${all?'<option value="">Toutes les catégories</option>':''}${C.cats.map(x=>`<optgroup label="${esc(x.g)}">${x.l.map(c=>`<option>${esc(c)}</option>`).join('')}</optgroup>`).join('')}</select>`;
const ph=a=>a.photo?`<img class="ph" src="${esc(a.photo)}" alt="">`:`<div class="ph ini">${esc((a.nom||'?')[0])}</div>`;
const card=a=>`<div class="ac" onclick="go('artist','${a.id}')">${ph(a)}<h3>${esc(a.nom)}</h3><p class="mu">${esc(a.village)}</p><p class="mu">${esc(a.cat)}</p><p class="lab" style="color:var(--or2);font-size:12px">${a.votes||0} votes</p>${a.premium?'<span class="star lab">★ Vérifié</span> ':''}${a.sp=='Invité'?'<span class="star lab">Artiste invité</span>':''}</div>`;
const ads=()=>S.pubs.filter(p=>p.fin>Date.now()).sort((a,b)=>b.montant-a.montant);
const adCard=p=>`<a class="ad" href="${url(p.lien)}" target="_blank" rel="noopener sponsored" onclick="adClick('${p.id}')"><img src="${esc(p.banniere)}" alt="${esc(p.marque)}"><span class="lab">Publicité · ${esc(p.marque)}</span><p>${esc(p.texte)}</p></a>`;
function adClick(id){if(OK)fs.collection('vitrine').doc(id).update({clics:FV.increment(1)}).catch(()=>{})}
const adSlot=()=>`<div class="box"><p class="lab" style="color:var(--or2)">Espace publicitaire</p><p class="mu">Ta marque ici, vue par tous les visiteurs. Offres Débutant dès ${fmt(2000)}, offres Pro dès ${fmt(10000)}.</p><button class="btn" onclick="go('pubs')">Faire ma publicité</button></div>`;
const evs=()=>S.annonces.filter(x=>x.fin>Date.now()).sort((a,b)=>(b.vedette?1:0)-(a.vedette?1:0)||a.date-b.date);
const evCard=e=>`<div class="ad" style="cursor:default"><img src="${esc(e.affiche)}" alt=""><span class="lab">${esc(e.typ)}${e.vedette?' · ★ À la une':''}</span><div style="padding:2px 12px 12px"><h3>${esc(e.titre)}</h3><p class="mu">${esc(dfull(e.date))}</p><p class="mu">${esc(e.lieu)}${e.village?' · '+esc(e.village):''}</p><p>${esc(e.desc)}</p>${e.tel?`<a class="btn o" href="tel:${esc(e.tel)}">Appeler</a><a class="btn o" target="_blank" rel="noopener" href="https://wa.me/${waNum(e.tel)}">WhatsApp</a>`:''}${e.lien?`<a class="btn o" target="_blank" rel="noopener" href="${url(e.lien)}">Billetterie / infos</a>`:''}<button class="btn o" onclick="shEv('${e.id}')">Partager</button></div></div>`;
const artOpts=()=>S.artists.map(a=>`<option value="${a.id}"${a.id==S.owned[0]?' selected':''}>${esc(a.nom)} · ${esc(a.village)}</option>`).join('')||`<option value="">${LOADED?'Aucun artiste publié':'Chargement…'}</option>`;
const dnom=d=>`${esc(d.prenom)} ${esc(d.ini||'')}.`;
const ri=d=>{const i=C.rangs.findIndex(r=>r.nom==d.rang);return i<0?99:i};
function wallHtml(full){
 if(!LOADED)return LOAD;
 if(!S.dons.length)return '<div class="box mu">Sois le premier à soutenir la culture Akyé.</div>';
 const w=S.dons.filter(d=>d.affiche),an=S.dons.length-w.length;
 if(!full){const t=[...w].sort((a,b)=>ri(a)-ri(b)).slice(0,12);
  return `<div class="box">${t.map(d=>`<span class="chip">${dnom(d)}${d.village?' · '+esc(d.village):''}</span>`).join('')}<p class="mu">${w.length>12||an>0?'… et tous nos autres donateurs. Merci !':"Merci à chacun d'entre vous !"}</p></div>`}
 return C.rangs.map(r=>{const l=w.filter(d=>d.rang==r.nom);return l.length?`<div class="box"><h3>${esc(r.nom)}</h3>${l.map(d=>`<span class="chip">${dnom(d)}${d.village?' · '+esc(d.village):''}</span>`).join('')}</div>`:''}).join('')+(an>0?`<div class="box"><p class="mu">Et ${an} donateur${an>1?'s qui ont choisi de rester discrets':' qui a choisi de rester discret'}. Merci à vous aussi !</p></div>`:'')}
const donCard=(x,st)=>x.statut=='ok'?`<div class="box cert"><p class="lab" style="color:var(--or2);font-size:11px">Certificat de remerciement</p><h2>Merci ${esc(x.prenom)} ${esc(x.nom)} !</h2><p class="lab" style="color:var(--or2)">${esc(rang(x.montant))}</p><p>Ton soutien honore la culture Akyé et aide nos artistes, nos villages et nos traditions à rayonner. Toute l'équipe de LA MÉ AWARD te remercie du fond du cœur.</p>${x.village?`<p class="mu">Parrain du village de ${esc(x.village)}</p>`:''}<button class="btn" onclick="shareDon()">Partager mon soutien</button></div>`:`<div class="box"><b>Don</b> · ${fmt(x.montant)}<p class="mu">${st[x.statut]||x.statut}</p></div>`;
function tickets(){return `<div class="car"><button class="ar l" onclick="sl('tk',-1)">‹</button><div class="trk" id="tk" onscroll="dots('tk')">${C.passes.map(p=>`<div class="tk ${p.cls}"><div class="tk-h"><span>LA MÉ AWARD</span><span>Admission</span></div><h3>${p.nom}</h3><p class="tk-d">${esc(p.desc)}</p><div class="tk-p">${p.prix.toLocaleString('fr-FR')}<small>FCFA</small></div><div class="sep"></div><ul>${p.av.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><button class="btn" onclick="go('pay',{type:'pass',id:'${p.id}'})">Payer avec Wave</button></div>`).join('')}</div><button class="ar r" onclick="sl('tk',1)">›</button></div><div class="dots" id="d-tk"></div>`}
function sl(id,d){const t=$('#'+id);t.scrollBy({left:d*t.clientWidth*.8,behavior:'smooth'})}
function dots(id){const t=$('#'+id),d=$('#d-'+id);if(!t||!d)return;const n=t.children.length,i=Math.round(t.scrollLeft/(t.scrollWidth/n));d.innerHTML=Array.from({length:n},(_,k)=>`<i class="${k==i?'on':''}"></i>`).join('')}
function tick(){const e=$('#cd');if(!e)return;let s=Math.max(0,Math.floor((new Date(C.date)-new Date())/1e3));
 e.innerHTML=[[86400,'Jours'],[3600,'Heures'],[60,'Min'],[1,'Sec']].map(([k,l])=>{const v=Math.floor(s/k);s%=k;return `<div><b>${String(v).padStart(2,'0')}</b><small>${l}</small></div>`}).join('')}
setInterval(tick,1000);
function payHtml(mtn){return `<div class="box"><h3>Paiement</h3>${mtn?'<select id="mo" onchange="moy(CUR.amt())"><option>Wave</option><option>MTN Money</option></select>':''}<div id="mi"></div><input id="rf" placeholder="ID de transaction (reçu par SMS)"><p class="mu"><a class="lk" onclick="go('aide')">Où trouver mon ID de transaction ?</a></p><p class="mu">Ton achat est activé après vérification du paiement par les organisateurs.</p></div>`}
function moy(m){const e=$('#mi');if(!e)return;
 if(!m){e.innerHTML='<p class="mu">Choisis un montant.</p>';return}
 const w=!$('#mo')||$('#mo').value=='Wave';
 if(w){const l=C.liens[m];
  e.innerHTML=l?`<p><b>1.</b> Paie avec Wave :</p><a class="btn" target="_blank" rel="noopener" href="${l}">Payer ${fmt(m)} avec Wave</a><p><b>2.</b> Entre l'ID de transaction du reçu :</p>`
  :`<p>Le lien Wave de ${fmt(m)} n'est pas encore disponible. Écris-nous sur WhatsApp pour payer.</p><a class="btn o" target="_blank" rel="noopener" href="${wa('Bonjour, je veux payer '+m+' FCFA')}">Écrire sur WhatsApp</a>`}
 else e.innerHTML=`<p><b>1.</b> Envoie ${fmt(m)} par MTN Money au numéro :</p><p class="lab" style="font-size:20px;color:var(--or2)">${C.tel}</p><p><b>2.</b> Entre l'ID de transaction du SMS :</p>`}
const V={};
V.home=()=>{const top=[...S.artists].sort((a,b)=>(b.premium?1:0)-(a.premium?1:0)||(b.votes||0)-(a.votes||0)).slice(0,8),pa=[...S.partners].sort((a,b)=>b.montant-a.montant),ad=ads(),ev=evs();
 return `<section class="hero"><div class="yr">${new Date(C.date).getFullYear()}</div><div class="flagrow">${flag('fh',92)}</div><p class="lab" style="position:relative;color:var(--mu);font-size:12px">Cérémonie des talents Akyé</p>
 <div class="ttl">${ele('fl')}<h1 class="gold">LA MÉ<br>AWARD</h1>${ele('')}</div>
 <p class="lab" style="position:relative;color:var(--or2);font-size:15px">${esc(C.quand)}</p><div id="cd"></div><p class="lab" style="font-size:12px;color:var(--mu)">Date exacte bientôt annoncée · ${esc(C.lieu)}</p>
 <div style="margin-top:16px"><button class="btn" onclick="go('artists')">Voter</button><button class="btn o" onclick="go('pass')">Mon pass</button><button class="btn o" onclick="go('results')">Résultats</button><button class="btn o" onclick="shareSite()">Partager</button></div></section>
 <div class="kente"></div>
 ${C.gif?`<div class="gifbox"><img src="${esc(C.gif)}" alt="Tenue traditionnelle Akyé" onerror="this.parentNode.remove()"><p class="lab">Culture Akyé · Honneur et tradition</p></div>`:''}
 <div class="box cert"><h3>Les récompenses</h3><p class="mu">${C.cats.reduce((n,x)=>n+x.l.length,0)} catégories : musique, tradition, scène, mode, médias, business, jeunesse et rencontre des cultures. Comme une vraie cérémonie.</p><button class="btn" onclick="go('categories')">Voir les catégories</button><button class="btn o" onclick="go('apply')">Candidater</button></div>
 <div class="box"><h3>Sécurité et confiance</h3><p class="mu">Paiements vérifiés un par un, numéros d'artistes vérifiés par appel, signalement possible. Découvre comment nous protégeons chacun.</p><button class="btn" onclick="go('confiance')">Pourquoi nous faire confiance</button></div>
 <h2 class="pad" style="margin-top:14px">Achète ton pass</h2>${tickets()}
 <h2 class="pad" style="margin-top:22px">Talents en vedette</h2>
 ${!LOADED?LOAD:top.length?`<div class="car"><button class="ar l" onclick="sl('fv',-1)">‹</button><div class="trk" id="fv" onscroll="dots('fv')">${top.map(card).join('')}</div><button class="ar r" onclick="sl('fv',1)">›</button></div><div class="dots" id="d-fv"></div>`:'<div class="box mu">Les premiers artistes seront publiés bientôt.</div>'}
 <h2 class="pad" style="margin-top:22px">Agenda culturel Akyé</h2>
 ${!LOADED?LOAD:ev.length?`<div class="car"><button class="ar l" onclick="sl('ag',-1)">‹</button><div class="trk" id="ag" onscroll="dots('ag')">${ev.slice(0,6).map(evCard).join('')}</div><button class="ar r" onclick="sl('ag',1)">›</button></div><div class="dots" id="d-ag"></div><div class="pad"><button class="btn o" onclick="go('agenda')">Tout l'agenda</button><button class="btn o" onclick="go('annoncer')">Annoncer un événement</button></div>`:`<div class="box"><p class="mu">Concerts, festivals, cérémonies traditionnelles : annonce ton événement Akyé ici.</p><button class="btn" onclick="go('annoncer')">Annoncer un événement</button></div>`}
 <h2 class="pad" style="margin-top:22px">Ils soutiennent la culture Akyé</h2>
 ${wallHtml(false)}
 <div class="box cert"><p>${MERCI}</p><button class="btn" onclick="go('dons')">Devenir parrain</button><button class="btn o" onclick="go('donateurs')">Tous les donateurs</button></div>
 <h2 class="pad" style="margin-top:22px">Espace publicitaire</h2>
 ${!LOADED?LOAD:ad.length?`<div class="car"><button class="ar l" onclick="sl('pb',-1)">‹</button><div class="trk" id="pb" onscroll="dots('pb')">${ad.map(adCard).join('')}</div><button class="ar r" onclick="sl('pb',1)">›</button></div><div class="dots" id="d-pb"></div><div class="pad"><button class="btn o" onclick="go('pubs')">Faire ma publicité</button></div>`:adSlot()}
 <h2 class="pad" style="margin-top:22px">Nos partenaires</h2>
 ${!LOADED?LOAD:pa.length?`<div class="car"><button class="ar l" onclick="sl('pt',-1)">‹</button><div class="trk" id="pt" onscroll="dots('pt')">${pa.map(p=>`<div class="logo-c"><img src="${esc(p.logo)}" alt="${esc(p.societe)}"></div>`).join('')}</div><button class="ar r" onclick="sl('pt',1)">›</button></div><div class="dots" id="d-pt"></div>`:'<div class="box"><p class="mu">Ta marque peut être ici.</p><button class="btn" onclick="go(\'partners\')">Devenir partenaire</button></div>'}
 <div class="box"><h3>Comment voter</h3><p>1. Crée ton espace avec ton e-mail et un code à 4 chiffres que tu choisis toi-même.</p><p>2. Achète des votes avec Wave : 1 vote = 200 FCFA.</p><p>3. Les organisateurs confirment ton paiement, puis tes votes sont activés.</p><button class="btn" onclick="go('packs')">Acheter des votes</button><button class="btn o" onclick="go('aide')">Aide au paiement</button></div>
 <div class="box"><h3>Tu es artiste ?</h3><p class="mu">Présente-toi toi-même ou propose un artiste de ton village. Gère ton profil, tes photos, tes clips et ton calendrier depuis ton espace artiste. Artiste d'une autre culture ? Tu es le bienvenu comme artiste invité.</p><button class="btn" onclick="go('apply')">Candidater</button><button class="btn o" onclick="go('artspace')">Espace artiste</button><button class="btn o" onclick="go('apply','prop')">Proposer un artiste</button><button class="btn o" onclick="go('villages')">Les villages</button></div>
 <div class="box"><h3>Soutenir le mouvement</h3><p class="mu">Honorer la culture Akyé, c'est l'affaire de tous.</p><button class="btn" onclick="go('support')">Devenir partenaire ou parrain</button><button class="btn o" onclick="shareSite()">Partager le site</button></div>
 <div class="box"><h3>Contact</h3><p><a class="btn o" href="tel:${C.tel}">Appeler</a><a class="btn o" target="_blank" rel="noopener" href="${wa('Bonjour')}">WhatsApp</a></p>${C.emails.map(e=>`<p class="mu">${esc(e)}</p>`).join('')}<p class="mu" onclick="go('admin')" style="margin-top:14px">Espace organisateur</p></div>`};

V.categories=()=>`<div class="pad" style="margin-top:16px"><h2>Les récompenses</h2><p class="mu">Les catégories de LA MÉ AWARD. Les gagnants sont désignés par les votes du public.</p></div>`+
 C.cats.map(x=>`<div class="box"><h3>${esc(x.g)}</h3>${x.l.map(c=>`<p>★ ${esc(c)}</p>`).join('')}</div>`).join('')+
 `<div class="box cert"><h3>Prix décernés par l'organisation</h3>${C.jury.map(c=>`<p>★ ${esc(c)}</p>`).join('')}<p class="mu">Prix du public : l'artiste qui reçoit le plus de votes au total.</p></div>
 <div class="box"><h3>Rencontre des cultures</h3><p class="mu">Artiste d'un autre peuple ou d'une autre région ? Tu es le bienvenu à LA MÉ AWARD en tant qu'artiste invité : tu peux concourir dans toutes les catégories et dans les catégories « Rencontre des cultures ».</p></div>
 <div class="pad"><button class="btn" onclick="go('apply')">Candidater</button><button class="btn o" onclick="go('artists')">Voter</button></div>`;

V.artists=()=>`<div class="pad" style="margin-top:16px"><h2>Les artistes</h2>
 <input id="q" placeholder="Rechercher un artiste" oninput="list()">
 <select id="fsp" onchange="list()"><option value="">Toutes les sous-préfectures</option><option value="Invité">Artistes invités</option>${C.sp.map(x=>`<option>${esc(x.s)}</option>`).join('')}</select>
 ${catSel('fcat','list()',true)}
 <button class="btn o" onclick="go('results')">Voir les résultats</button><button class="btn o" onclick="go('categories')">Les catégories</button><button class="btn o" onclick="shareSite()">Partager</button></div>
 <div class="grid" id="lst" style="margin-top:10px"></div>`;
function list(){const e=$('#lst');if(!e)return;if(!LOADED){e.innerHTML='<p class="mu" style="grid-column:1/-1">Chargement des artistes…</p>';return}
 const q=g('q').toLowerCase(),fs_=g('fsp'),fc=g('fcat');
 const r=S.artists.filter(a=>(!q||a.nom.toLowerCase().includes(q))&&(!fs_||a.sp==fs_)&&(!fc||a.cat==fc)).sort((a,b)=>(b.premium?1:0)-(a.premium?1:0));
 e.innerHTML=r.length?r.map(card).join(''):'<p class="mu" style="grid-column:1/-1">Aucun artiste pour cette recherche.</p>'}

V.artist=i=>{const a=S.artists.find(x=>x.id==i);if(!a)return `<div class="box" style="margin-top:20px"><p>${LOADED?'Artiste introuvable.':'Chargement…'}</p><button class="btn" onclick="go('artists')">Voir les artistes</button></div>`;
 const B=(u,t)=>url(u)?`<a class="btn o" target="_blank" rel="noopener" href="${url(u)}">${t}</a>`:'';const n=String(a.tel||'').replace(/\D/g,''),af=ads().filter(p=>p.fiches),pub=af.length?af[Math.floor(Date.now()/60000)%af.length]:null;
 return `<div class="pad" style="margin-top:12px"><button class="btn o" onclick="go('artists')">Retour</button></div>
 <div class="box" style="text-align:center"><div style="max-width:240px;margin:auto">${ph(a)}</div><h2 style="margin-top:12px">${esc(a.nom)}</h2><p class="mu">${esc(a.village)}${a.sp&&a.sp!='Invité'?' · '+esc(a.sp):''}</p><p class="lab" style="color:var(--or2);font-size:12px">${esc(a.cat)}</p>${a.oeuvre?`<p class="mu">Œuvre : ${esc(a.oeuvre)}</p>`:''}${a.premium?'<p class="star lab">★ Artiste vérifié</p>':''}${a.sp=='Invité'?'<p class="star lab">Artiste invité · Rencontre des cultures</p>':''}<p class="lab" style="color:var(--or2)">${a.votes||0} votes</p>
 <p style="text-align:left;margin:10px 0">${esc(a.bio)}</p><button class="btn" onclick="run(()=>vote('${a.id}'))">Voter pour ${esc(a.nom)}</button><button class="btn o" onclick="go('univers','${a.id}')">Son univers</button><button class="btn o" onclick="go('soutien','${a.id}')">Soutenir ses œuvres</button><button class="btn o" onclick="share('${a.id}')">Partager</button>
 ${S.user?`<p class="mu">Tes votes disponibles : ${S.user.credits||0}</p>`:''}<button class="btn o" onclick="go('packs')">Acheter des votes</button></div>
 ${(a.tiktok||a.facebook||a.instagram||a.youtube)?`<div class="box"><h3>Ses plateformes</h3>${B(a.tiktok,'TikTok')}${B(a.facebook,'Facebook')}${B(a.instagram,'Instagram')}${B(a.youtube,'YouTube')}</div>`:''}
 ${(a.videos||[]).length?`<div class="box"><h3>Ses vidéos</h3>${a.videos.map((v,k)=>url(v)?`<a class="btn o" target="_blank" rel="noopener" href="${url(v)}">Vidéo ${k+1}</a>`:'').join('')}</div>`:''}
 ${n?`<div class="box"><h3>Contacter l'artiste</h3><a class="btn" href="tel:+${n}">Appeler</a><a class="btn o" target="_blank" rel="noopener" href="https://wa.me/${n}">WhatsApp</a></div>`:''}
 ${pub?`<div class="box">${adCard(pub)}</div>`:''}`};
/* vote : un crédit consommé et un vote ajouté dans la MÊME opération, vérifiée par les règles de sécurité */
async function vote(id){if(VOTING)return;VOTING=true;
 try{await AUTHP;if(!S.user){needAuth('artist',id);return}
  const u=await API.getUser(S.user.email);
  if(!u||(u.credits||0)<1){if(confirm("Tu n'as plus de votes. En acheter avec Wave ?"))go('packs');return}
  const b=fs.batch();
  b.update(fs.collection('users').doc(u.email),{credits:FV.increment(-1)});
  b.update(fs.collection('artists').doc(id),{votes:FV.increment(1)});
  b.set(fs.collection('votes').doc(),{aid:id,email:u.email,ts:Date.now()});
  await b.commit();u.credits--;S.user=u;const a=S.artists.find(x=>x.id==id);if(a)a.votes=(a.votes||0)+1;toast('Vote enregistré');render()
 }finally{VOTING=false}}

/* ============ UNIVERS DE L'ARTISTE ============ */
V.univers=async id=>{await API.load();const a=S.artists.find(x=>x.id==id);
 if(!a)return `<div class="box" style="margin-top:20px"><p>${LOADED?'Artiste introuvable.':'Chargement…'}</p><button class="btn" onclick="go('artists')">Voir les artistes</button></div>`;
 let u=null;try{u=await API.get('univers',id)}catch(e){}
 u=u||{};
 const phs=u.photos||[],ti=(u.titres||[]).filter(m=>okMedia(m.u)),pf=u.pf||{},
  dt=(u.dates||[]).filter(d=>d.d>Date.now()-864e5).sort((x,y)=>x.d-y.d),
  cl=[...(u.clips||[]).filter(m=>okMedia(m.u)),...(a.videos||[]).filter(okMedia).map((v,i)=>({t:'Vidéo '+(i+1),u:v}))],
  pl=PF.filter(([k])=>pf[k]&&hostOk(pf[k],PFH[k]));
 const vide=!phs.length&&!ti.length&&!cl.length&&!pl.length&&!dt.length;
 return `<div class="pad" style="margin-top:12px"><button class="btn o" onclick="go('artist','${a.id}')">Retour à sa fiche</button></div>
 <div class="box" style="text-align:center"><h2>L'univers de ${esc(a.nom)}</h2><p class="mu">${esc(a.cat)} · ${esc(a.village)}</p>
 <button class="btn" onclick="go('soutien','${a.id}')">Soutenir ses œuvres</button><button class="btn o" onclick="run(()=>vote('${a.id}'))">Voter</button><button class="btn o" onclick="shareU('${a.id}')">Partager</button></div>
 ${vide?'<div class="box mu">Cet artiste prépare son univers : photos, titres, clips et dates arrivent bientôt.</div>':''}
 ${phs.length?`<div class="pad"><h2>Photos</h2></div><div class="car"><button class="ar l" onclick="sl('gl',-1)">‹</button><div class="trk" id="gl" onscroll="dots('gl')">${phs.map(p=>`<img class="gimg" src="${esc(p)}" alt="">`).join('')}</div><button class="ar r" onclick="sl('gl',1)">›</button></div><div class="dots" id="d-gl"></div>`:''}
 ${ti.length?`<div class="pad"><h2>Ses titres</h2></div>${ti.map(m=>media(m)).join('')}`:''}
 ${cl.length?`<div class="pad"><h2>Ses clips et vidéos</h2></div>${cl.map(m=>media(m)).join('')}`:''}
 ${pl.length?`<div class="box"><h3>Écouter sur</h3>${pl.map(([k,t])=>`<a class="btn o" target="_blank" rel="noopener" href="${url(pf[k])}">${t}</a>`).join('')}</div>`:''}
 ${dt.length?`<div class="box"><h3>Ses prochaines dates</h3>${dt.map(d=>`<p><b>${esc(d.t)}</b><br><span class="mu">${esc(dfull(d.d))} · ${esc(d.l)}</span></p>`).join('')}</div>`:''}`};
V.univedit=async id=>{await AUTHP;if(!S.user)return needAuth('univedit',id);
 let u=null;try{u=await API.get('univers',id)}catch(e){}
 u=u||{};UV={id,photos:[...(u.photos||[])],titres:[...(u.titres||[])],clips:[...(u.clips||[])],dates:[...(u.dates||[])]};
 const pf=u.pf||{};POST=()=>uvRender();
 return `<div class="box" style="margin-top:20px"><h2>Mon univers</h2><p class="mu">Ajoute tes photos, tes titres, tes clips, ton calendrier et tes plateformes d'écoute. Les liens doivent venir de YouTube, Spotify, Apple Music, Audiomack, Boomplay, Deezer, SoundCloud, TikTok, Facebook ou Instagram. Tu es responsable des contenus que tu publies : n'ajoute que ce dont tu as les droits.</p></div>
 <div id="uvbox"></div>
 <div class="box"><h3>Mes plateformes d'écoute</h3>${PF.map(([k,t])=>`<input id="pf_${k}" placeholder="Lien ${t}" value="${esc(pf[k]||'')}">`).join('')}</div>
 <div class="pad"><button class="btn" onclick="run(saveUniv)">Enregistrer mon univers</button><button class="btn o" onclick="go('artspace')">Retour</button></div>`};
function uvRender(){const e=$('#uvbox');if(!e||!UV)return;
 const L=(k,t,n)=>`<div class="box"><h3>${t} (${UV[k].length}/${n})</h3>${UV[k].map((m,i)=>`<p>${esc(m.t)} <a class="lk" onclick="uvDel('${k}',${i})">retirer</a></p>`).join('')}<input id="${k}_t" placeholder="Titre"><input id="${k}_u" placeholder="Lien (https://...)"><button class="btn o" onclick="uvAdd('${k}',${n})">Ajouter</button></div>`;
 e.innerHTML=`<div class="box"><h3>Photos (${UV.photos.length}/6)</h3><div class="grid" style="padding:0">${UV.photos.map((p,i)=>`<div><img class="ph" src="${esc(p)}" alt=""><button class="btn o" onclick="uvDel('photos',${i})">Retirer</button></div>`).join('')}</div>${UV.photos.length<6?'<span class="lbl">Ajouter une photo</span><input id="uvph" type="file" accept="image/*" onchange="run(uvAddPhoto)">':''}</div>
 ${L('titres','Mes titres (chansons)',12)}${L('clips','Mes clips et vidéos',8)}
 <div class="box"><h3>Mon calendrier (${UV.dates.length}/12)</h3>${UV.dates.map((d,i)=>`<p>${esc(d.t)} · ${esc(new Date(d.d).toLocaleDateString('fr-FR'))} · ${esc(d.l)} <a class="lk" onclick="uvDel('dates',${i})">retirer</a></p>`).join('')}<input id="dt_t" placeholder="Titre (concert, spectacle…)"><input id="dt_d" type="datetime-local"><input id="dt_l" placeholder="Lieu"><button class="btn o" onclick="uvAddDate()">Ajouter</button></div>`}
function uvDel(k,i){UV[k].splice(i,1);uvRender()}
async function uvAddPhoto(){const d=await readImg($('#uvph').files[0],560,'jpg');if(d){UV.photos.push(d);uvRender()}}
function uvAdd(k,n){const t=g(k+'_t'),u=g(k+'_u');
 if(UV[k].length>=n)return toast('Limite atteinte');if(t.length<2)return toast('Entre un titre');
 if(!okMedia(u))return toast('Lien non accepté : YouTube, Spotify, Apple Music, Audiomack, Boomplay, Deezer, SoundCloud, TikTok, Facebook ou Instagram');
 UV[k].push({t:t.slice(0,80),u});uvRender()}
function uvAddDate(){const t=g('dt_t'),l=g('dt_l'),d=new Date(g('dt_d')).getTime();
 if(UV.dates.length>=12)return toast('Limite atteinte');if(t.length<2||l.length<2||!(d>Date.now()))return toast('Titre, lieu et date à venir obligatoires');
 UV.dates.push({t:t.slice(0,80),l:l.slice(0,80),d});uvRender()}
async function saveUniv(){const pf={};
 for(const[k,t]of PF){const v=g('pf_'+k);if(v&&!hostOk(v,PFH[k]))return toast('Lien '+t+' invalide');if(v)pf[k]=v}
 await fs.collection('univers').doc(UV.id).set({photos:UV.photos,titres:UV.titres,clips:UV.clips,dates:UV.dates,pf,ts:Date.now()});
 toast('Univers enregistré');go('artspace')}

/* ============ SOUTENIR LES ŒUVRES D'UN ARTISTE (paiement direct, numéro vérifié) ============ */
V.payedit=async id=>{await AUTHP;if(!S.user)return needAuth('payedit',id);
 let p=null;try{p=await API.get('paiements',id)}catch(e){}
 return `<div class="box" style="margin-top:20px"><h2>Mes paiements</h2><p class="mu">Renseigne le numéro où tu veux recevoir les soutiens de ton public. Il sera visible seulement après vérification par l'équipe (appel). Si tu changes de numéro, il devra être vérifié à nouveau. Le nom du titulaire doit être celui du compte.</p>
 ${p?`<p><span class="chip">${p.verifie?'✓ Numéro vérifié':'En attente de vérification'}</span></p>`:''}
 <select id="po">${['Wave','Orange Money','MTN Money','Moov Money'].map(o=>`<option${p&&p.op==o?' selected':''}>${o}</option>`).join('')}</select>
 <input id="pn_" type="tel" placeholder="Ton numéro (ex : 0700000000)" value="${esc(p?p.num:'')}">
 <input id="pt_" placeholder="Nom du titulaire du compte" value="${esc(p?p.titulaire:'')}">
 <button class="btn" onclick="run(()=>savePay('${id}'))">Enregistrer</button><button class="btn o" onclick="go('artspace')">Retour</button></div>`};
async function savePay(id){const n=g('pn_').replace(/\D/g,''),t=g('pt_');
 if(n.length<8||n.length>13)return toast('Numéro invalide');if(t.length<3)return toast('Entre le nom du titulaire');
 await fs.collection('paiements').doc(id).set({op:g('po'),num:n,titulaire:t,verifie:false,ts:Date.now()});
 toast('Enregistré. Les organisateurs vont vérifier ton numéro par appel.');go('artspace')}
V.soutien=async id=>{await API.load();const a=S.artists.find(x=>x.id==id);
 if(!a)return `<div class="box" style="margin-top:20px"><p>${LOADED?'Artiste introuvable.':'Chargement…'}</p><button class="btn" onclick="go('artists')">Voir les artistes</button></div>`;
 let p=null;try{p=await API.get('paiements',id)}catch(e){}
 const ok=p&&p.verifie;
 return `<div class="pad" style="margin-top:12px"><button class="btn o" onclick="go('artist','${a.id}')">Retour</button></div>
 <div class="box" style="text-align:center"><div style="max-width:160px;margin:auto">${ph(a)}</div><h2 style="margin-top:10px">Soutenir ${esc(a.nom)}</h2><p class="mu">${esc(a.cat)}</p></div>
 ${ok?`<div class="box cert"><p class="lab" style="color:var(--or2);font-size:11px">Numéro vérifié par l'équipe</p><h3>${esc(p.op)}</h3><p class="lab" style="font-size:24px;color:var(--or2)">${esc(p.num)}</p><p>Titulaire : <b>${esc(p.titulaire)}</b></p><button class="btn" data-n="${esc(p.num)}" onclick="copier(this.dataset.n)">Copier le numéro</button></div>
 <div class="box warn"><h3>Pour ta sécurité</h3><p>• Ce soutien va <b>directement à l'artiste</b>. LA MÉ AWARD ne reçoit pas cet argent et ne le gère pas.</p><p>• Avant de valider, vérifie que le <b>nom affiché</b> dans ton application correspond au titulaire ci-dessus.</p><p>• Si tu hésites, commence par un petit montant.</p><p>• Ne paie jamais un autre numéro que celui affiché ici.</p></div>`
 :`<div class="box"><p>${esc(a.nom)} n'a pas encore de numéro de soutien vérifié.</p><p class="mu">Les numéros ne sont affichés qu'après vérification par l'équipe, pour éviter les arnaques. En attendant, tu peux voter pour cet artiste et découvrir son univers.</p></div>`}
 <div class="box"><button class="btn" onclick="go('univers','${a.id}')">Son univers</button><button class="btn o" onclick="run(()=>signaler('${a.id}'))">Signaler un problème</button><button class="btn o" onclick="go('confiance')">Sécurité et confiance</button></div>`};
async function signaler(id){await AUTHP;if(!S.user){needAuth('soutien',id);return}
 const m=prompt('Décris le problème (arnaque, faux numéro, contenu choquant…)');if(!m||m.trim().length<5)return;
 await API.add('signalements',{aid:id,motif:m.trim().slice(0,300),email:S.user.email,ts:Date.now()});toast('Merci. Les organisateurs vont vérifier.')}
/* FIN app1.js */
