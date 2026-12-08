/* LA MÉ AWARD · app2.js (partie 2 sur 2) */
/* ============ AGENDA CULTUREL ET ANNONCES ============ */
V.agenda=()=>{const ev=evs();return `<div class="pad" style="margin-top:16px"><h2>Agenda culturel Akyé</h2><p class="mu">Concerts, festivals, cérémonies traditionnelles et événements de la culture Akyé (Attié).</p><button class="btn" onclick="go('annoncer')">Annoncer un événement</button><button class="btn o" onclick="shareSite()">Partager</button></div>
 ${!LOADED?LOAD:ev.length?ev.map(e=>`<div class="box">${evCard(e)}</div>`).join(''):`<div class="box"><p class="mu">Aucun événement annoncé pour le moment.</p><button class="btn" onclick="go('annoncer')">Annoncer le premier</button></div>`}`};
V.annoncer=()=>`<div class="pad" style="margin-top:16px"><h2>Annoncer un événement</h2><p class="mu">Concert, festival, cérémonie traditionnelle, lancement d'album ou de clip : fais connaître ton événement Akyé. Chaque annonce est vérifiée par l'équipe avant publication.</p></div>`+
 C.annOffres.map(o=>`<div class="box"><div class="row"><h3>${esc(o.nom)}</h3><span class="lab" style="color:var(--or2)">${fmt(o.prix)}</span></div>${o.av.map(x=>`<p>✔ ${esc(x)}</p>`).join('')}<button class="btn" onclick="go('annform','${o.id}')">Choisir</button></div>`).join('')+
 `<div class="box"><button class="btn o" onclick="go('aide')">Aide au paiement</button></div>`;
V.annform=async id=>{await AUTHP;if(!S.user)return needAuth('annform',id);const o=C.annOffres.find(x=>x.id==id);CUR={i:id,amt:()=>o.prix};POST=()=>moy(o.prix);
 return `<div class="pad" style="margin-top:16px"><h2>Annonce ${esc(o.nom)}</h2><p class="lab" style="color:var(--or2)">${fmt(o.prix)} · ${o.jours} jours</p></div>
 <div class="box"><h3>Ton événement</h3>
 <input id="at" maxlength="80" placeholder="Titre de l'événement *">
 <select id="aty">${C.annTypes.map(t=>`<option>${esc(t)}</option>`).join('')}</select>
 <span class="lbl">Date et heure *</span><input id="adt" type="datetime-local">
 <input id="al" placeholder="Lieu *"><input id="av" placeholder="Village ou ville (facultatif)">
 <textarea id="ad" rows="3" maxlength="300" placeholder="Description *"></textarea>
 <input id="atl" type="tel" placeholder="Numéro à contacter *"><input id="ali" placeholder="Lien billetterie ou infos (https://..., facultatif)">
 <span class="lbl">Affiche de l'événement *</span><input id="ai" type="file" accept="image/*"></div>
 ${payHtml(true)}<div class="pad"><button class="btn" onclick="run(sendAnn)">Envoyer mon annonce</button></div>`};
async function sendAnn(){const o=C.annOffres.find(x=>x.id==CUR.i);
 if(!['at','al','ad','atl'].every(k=>g(k))||!g('adt'))return toast('Remplis tous les champs avec une étoile');
 const d=new Date(g('adt')).getTime();if(!(d>Date.now()))return toast("La date de l'événement doit être à venir");
 if(g('ali')&&!/^https?:\/\//i.test(g('ali')))return toast('Le lien doit commencer par https://');
 if(g('rf').length<6)return toast("Entre l'ID de transaction");
 const affiche=await readImg($('#ai').files[0],640,'jpg');if(!affiche)return toast("Ajoute l'affiche");
 const id=await API.addRef('annonces',{titre:g('at'),typ:g('aty'),date:d,lieu:g('al'),village:g('av'),desc:g('ad'),tel:g('atl'),lien:g('ali'),affiche,offre:o.id,montant:o.prix,jours:o.jours,vedette:!!o.vedette,email:S.user.email,moyen:g('mo')||'Wave',ref:g('rf'),statut:'attente',ts:Date.now()});
 if(!id)return toast(DUP);
 toast('Merci ! Ton annonce sera publiée après vérification du paiement.');go('space')}

/* ============ SÉCURITÉ, CONFIANCE ET MENTIONS LÉGALES ============ */
V.confiance=()=>`<div class="pad" style="margin-top:16px"><h2>Sécurité et confiance</h2><p class="mu">Voici concrètement comment LA MÉ AWARD protège chacun.</p></div>
 <div class="box"><h3>Billets, votes, dons, publicités</h3><p>• Tu paies sur le compte Wave Business <b>NAVJ BOUTIQUE</b> : le nom s'affiche dans Wave avant que tu valides.</p><p>• Rien n'est activé tant que l'équipe n'a pas vérifié ton paiement avec ton ID de transaction.</p><p>• Un même ID de transaction ne peut servir qu'une seule fois : pas de faux reçus.</p></div>
 <div class="box"><h3>Soutien aux artistes</h3><p>• Le numéro d'un artiste n'est affiché qu'après vérification par appel.</p><p>• Si un artiste change de numéro, il doit être vérifié à nouveau.</p><p>• Le soutien va directement à l'artiste : nous ne recevons pas cet argent.</p><p>• Un bouton « Signaler un problème » est sur chaque page de soutien.</p></div>
 <div class="box"><h3>Accès et comptes</h3><p>• Seul l'organisateur peut publier, valider, refuser ou supprimer.</p><p>• Chaque vote consomme un crédit réel : le solde ne peut pas être modifié par un visiteur.</p><p>• Les opérations importantes de l'organisateur sont enregistrées.</p></div>
 <div class="box warn"><h3>Nos conseils</h3><p>• Ne donne jamais ton code à 4 chiffres ni ton mot de passe : l'équipe ne te les demandera jamais.</p><p>• Paie uniquement depuis les boutons du site officiel.</p><p>• Un doute ? Écris-nous sur WhatsApp avant de payer.</p><a class="btn" target="_blank" rel="noopener" href="${wa('Bonjour, j\'ai un doute avant de payer')}">WhatsApp</a><a class="btn o" href="tel:${C.tel}">Appeler</a></div>
 <div class="box"><button class="btn o" onclick="go('legal')">Mentions légales et conditions</button><button class="btn o" onclick="go('aide')">Aide au paiement</button></div>`;
V.legal=()=>`<div class="pad" style="margin-top:16px"><h2>Mentions légales</h2><p class="mu">Dernière mise à jour : décembre 2026</p></div>
 <div class="box"><h3>Propriété intellectuelle</h3><p>LA MÉ AWARD, son nom, son logo, son slogan, son identité visuelle (vert profond et or, éléphants, drapeau), ses textes, son concept, l'organisation de ses récompenses et le code de cette plateforme sont la propriété de leur créateur (NAVJ_VISION). © 2026 Tous droits réservés.</p><p><b>Toute reproduction, copie, imitation, adaptation, commercialisation ou réutilisation, totale ou partielle, du concept, de la plateforme, du nom, du logo ou des contenus de LA MÉ AWARD sans autorisation écrite est interdite.</b> Toute utilisation de nature à créer une confusion avec la plateforme officielle est également interdite. Les contrevenants s'exposent à des poursuites devant les autorités et juridictions compétentes.</p><p>Les seules adresses officielles sont : navj-projets.github.io/la-me-award et lameaward.netlify.app.</p></div>
 <div class="box"><h3>Conditions d'utilisation</h3><p>• L'utilisation de la plateforme implique l'acceptation de ces conditions.</p><p>• Un vote coûte 200 FCFA. Les achats sont activés après vérification du paiement par l'organisateur.</p><p>• Sont interdits : la fraude, les faux reçus, la manipulation des votes, l'usurpation d'identité, les comptes multiples pour fausser les résultats et la copie de la plateforme.</p><p>• Les artistes et annonceurs sont responsables des contenus (photos, vidéos, musiques, textes) qu'ils publient et garantissent en détenir les droits.</p><p>• L'organisateur peut refuser, retirer ou suspendre tout contenu, compte ou numéro de paiement qui ne respecte pas ces règles.</p><p>• Le soutien aux artistes est un paiement direct entre le soutien et l'artiste : LA MÉ AWARD ne reçoit pas cet argent et n'en est pas le garant.</p></div>
 <div class="box"><h3>Confidentialité</h3><p>• Données collectées : e-mail, nom, téléphone, adresse, ID de transaction, contenus que tu publies.</p><p>• Elles servent uniquement à faire fonctionner la plateforme : comptes, votes, billets, vérification des paiements, contact.</p><p>• Elles sont enregistrées chez Google (Firebase). Elles ne sont pas vendues.</p><p>• Seul l'organisateur y a accès, hormis les informations que tu choisis de rendre publiques (profil d'artiste, nom parmi les donateurs, annonces).</p><p>• Pour consulter, corriger ou supprimer tes données, contacte-nous par WhatsApp ou par e-mail.</p></div>
 <div class="box"><h3>Rencontre des cultures</h3><p>LA MÉ AWARD honore la culture Akyé et accueille avec respect les artistes d'autres peuples comme artistes invités. Tout propos haineux ou discriminatoire est interdit et entraîne le retrait du contenu.</p></div>
 <div class="box"><a class="btn" href="mailto:${C.emails[0]}">Nous écrire</a><a class="btn o" target="_blank" rel="noopener" href="${wa('Bonjour')}">WhatsApp</a></div>`;

V.pass=()=>`<section class="hero" style="padding-bottom:10px"><p class="lab" style="color:var(--mu);font-size:12px">Billetterie officielle · LA MÉ AWARD</p>
 <h1 class="gold" style="font-size:40px;margin-top:8px">${esc(C.quand)}</h1>
 <p class="lab" style="color:var(--or2);font-size:13px">Date exacte bientôt annoncée · ${esc(C.lieu)}</p>
 <p class="lab" style="color:var(--mu);font-size:11px;margin-top:8px">Billet nominatif · QR code · Usage unique</p></section>${tickets()}
 <div class="box"><p class="mu">Le paiement des billets et des votes se fait uniquement avec Wave.</p><button class="btn o" onclick="shareSite()">Partager</button><button class="btn o" onclick="go('aide')">Aide au paiement</button></div>`;
V.packs=()=>`<div class="pad" style="margin-top:16px"><h2>Acheter des votes</h2><p class="mu">1 vote = 200 FCFA. Paiement uniquement avec Wave.</p></div>`+C.packs.map(p=>`<div class="box row"><div><h3>${vt(p.n)}</h3><p class="mu">${fmt(p.p)}</p></div><button class="btn" onclick="go('pay',{type:'votes',n:${p.n}})">Payer</button></div>`).join('');

V.pay=async o=>{await AUTHP;if(!S.user)return needAuth('pay',o);
 const p=o.type=='pass'?C.passes.find(x=>x.id==o.id):C.packs.find(x=>x.n==o.n),m=o.type=='pass'?p.prix:p.p,l=o.type=='pass'?'Pass '+p.nom:vt(o.n);
 CUR={t:o.type,i:o.id||o.n,m,l,amt:()=>m};POST=()=>moy(m);
 return `<div class="pad" style="margin-top:16px"><h2>Paiement Wave</h2></div>
 <div class="box"><h3>${esc(l)}</h3><p class="lab" style="font-size:22px;color:var(--or2)">${fmt(m)}</p></div>
 ${o.type=='pass'?'<div class="box"><input id="nm" placeholder="Nom écrit sur le billet"></div>':''}
 ${payHtml(false)}
 <div class="pad"><button class="btn" onclick="run(order)">J'ai payé</button><a class="btn o" target="_blank" rel="noopener" href="${wa('Bonjour, j\'ai payé '+m+' FCFA par Wave pour : '+l+' ('+S.user.email+')')}">Preuve sur WhatsApp</a></div>`};
async function order(){const rf=g('rf'),nm=g('nm');
 if(rf.length<6)return toast("Entre l'ID de transaction");
 if(CUR.t=='pass'&&!nm)return toast('Entre le nom du billet');
 const id=await API.addRef('orders',{email:S.user.email,type:CUR.t,item:String(CUR.i),montant:CUR.m,label:CUR.l,nom:nm,moyen:'Wave',ref:rf,statut:'attente',code:'',used:false,ts:Date.now()});
 if(!id)return toast(DUP);
 toast('Paiement envoyé. Vérification en cours.');go('space')}

V.aide=()=>`<div class="pad" style="margin-top:16px"><h2>Aide au paiement</h2><p class="mu">Comment payer et activer ton achat, ton don, ton partenariat, ta publicité ou ton annonce.</p></div>
 <div class="box"><h3>Les étapes</h3><p>1. Choisis ton billet, tes votes, ton soutien, ton offre partenaire, ta publicité ou ton annonce.</p><p>2. Paie avec Wave via le bouton. Pour les dons, partenariats, publicités et annonces, tu peux aussi payer par MTN Money.</p><p>3. Wave ou MTN t'envoie un reçu. Copie l'<b>ID de transaction</b>.</p><p>4. Reviens sur le site, colle l'ID dans la case prévue, puis envoie.</p><p>5. Après vérification par l'équipe, ton achat est activé. Retrouve-le dans « Mon espace ».</p></div>
 <div class="box"><h3>Où trouver l'ID de transaction ?</h3><p class="mu">Sur le reçu que Wave t'envoie après le paiement (SMS ou historique de l'application Wave). Pour MTN Money, il se trouve dans le SMS de confirmation. Si tu ne le trouves pas, envoie-nous la capture de ton reçu sur WhatsApp.</p></div>
 <div class="box"><h3>Un souci ?</h3><a class="btn" target="_blank" rel="noopener" href="${wa('Bonjour, j\'ai besoin d\'aide pour un paiement')}">WhatsApp</a><a class="btn o" href="tel:${C.tel}">Appeler</a></div>
 <div class="box"><h3>Faire suivre ce guide</h3><p class="mu">Envoie ce guide à un client, un abonné ou un donateur.</p><button class="btn" onclick="guideShare()">Partager le guide</button></div>`;

/* ============ MON ESPACE (votant, donateur, artiste) ============ */
V.space=async()=>{await AUTHP;
 if(!S.user)return `<div class="box" style="margin-top:20px"><h2>Mon espace</h2><p class="mu">Espace votant, donateur et artiste : connecte-toi avec ton e-mail et un code à 4 chiffres.</p>
 <input id="em" type="email" placeholder="vous@exemple.com" autocomplete="email"><input id="c4" type="password" inputmode="numeric" maxlength="4" placeholder="Code à 4 chiffres"><button class="btn" onclick="run(login)">Entrer</button>
 <p class="mu"><b>Première visite ?</b> Choisis toi-même 4 chiffres : ils ne te seront pas envoyés, retiens-les. La prochaine fois, remets le même e-mail et le même code. Code oublié ? <a class="lk" target="_blank" href="${wa('Bonjour, j\'ai oublié mon code')}">Écris-nous sur WhatsApp</a>.</p></div>`;
 const em=S.user.email,u=await API.getUser(em);if(u)S.user=u;
 const[o,dn,pt,pb,an]=await Promise.all([API.q('orders','email',em),API.q('dons','email',em),API.q('partners','email',em),API.q('pubs','email',em),API.q('annonces','email',em)]),st={ok:'Confirmé',attente:'En attente de vérification',refuse:'Refusé',retire:'Retiré'};
 o.sort((a,b)=>(b.ts||0)-(a.ts||0));dn.sort((a,b)=>(b.ts||0)-(a.ts||0));
 const cl={};(await Promise.all(pb.filter(x=>x.statut=='ok').map(x=>API.get('vitrine',x.id)))).forEach(v=>{if(v)cl[v.id]=v.clics||0});
 return `<div class="box" style="margin-top:20px"><h2>Mon espace</h2><p>${esc(em)}</p><p class="lab" style="color:var(--or2)">${S.user.credits||0} votes disponibles</p><button class="btn" onclick="go('packs')">Acheter des votes</button><button class="btn o" onclick="go('artspace')">Espace artiste</button><button class="btn o" onclick="logout()">Déconnexion</button>${S.admin?'<button class="btn" onclick="go(\'admin\')">Espace organisateur</button>':''}</div>
 ${dn.length?`<div class="pad"><h2 style="margin-top:14px">Espace donateur</h2></div>${dn.map(x=>donCard(x,st)).join('')}<div class="box"><button class="btn o" onclick="go('donateurs')">Voir tous les donateurs</button><button class="btn o" onclick="go('dons')">Faire un autre don</button></div>`:''}
 <div class="pad"><h2 style="margin-top:14px">Mes achats</h2></div>${o.map(x=>`<div class="box"><b>${esc(x.label)}</b> · ${fmt(x.montant)}<p class="mu">${st[x.statut]||x.statut}</p>${x.code?`<p class="lab" style="color:var(--or2)">${esc(x.code)}</p><p class="mu">${esc(x.nom)}${x.used?' · billet déjà utilisé':''}</p><div class="qr" data-c="${esc(x.code)}"></div>`:''}</div>`).join('')||'<div class="box mu">Aucun achat pour le moment.</div>'}
 ${pt.length||pb.length||an.length?`<div class="pad"><h2 style="margin-top:14px">Mes soutiens et annonces</h2></div>${pt.map(x=>`<div class="box"><b>Partenaire ${esc(String(x.palier).toUpperCase())}</b> · ${fmt(x.montant)}<p class="mu">${st[x.statut]||x.statut}</p></div>`).join('')}${pb.map(x=>`<div class="box"><b>Publicité ${esc(x.marque)}</b> · ${fmt(x.montant)}<p class="mu">${st[x.statut]||x.statut}${x.fin?" · jusqu'au "+new Date(x.fin).toLocaleDateString('fr-FR'):''}${x.statut=='ok'?' · '+(cl[x.id]||0)+' clics':''}</p></div>`).join('')}${an.map(x=>`<div class="box"><b>Annonce : ${esc(x.titre)}</b> · ${fmt(x.montant)}<p class="mu">${st[x.statut]||x.statut}</p></div>`).join('')}`:''}
 <div class="box"><button class="btn o" onclick="go('aide')">Aide au paiement</button></div>`};
async function afterLogin(){const e=AU.currentUser.email;let u=await API.getUser(e);
 if(!u){u={email:e,credits:0};await fs.collection('users').doc(e).set(u)}
 S.user=u;S.admin=e==C.adminEmail;API.q('owners','email',e).then(x=>{S.owned=x.map(o=>o.id)}).catch(()=>{});
 const n=NEXT;NEXT=null;if(n)go(n.v,n.a);else go('space')}
async function login(){const e=g('em').toLowerCase(),c=$('#c4').value;
 if(!mail(e)||!/^\d{4}$/.test(c))return toast('E-mail valide et code à 4 chiffres');
 try{await signUserIn(e,c)}catch(x){return toast(x.message=='code'?'Code incorrect pour cet e-mail. Code oublié ? Écris-nous sur WhatsApp.':authErr(x))}
 await afterLogin()}
function logout(){AU.signOut().then(()=>{S.user=null;S.admin=false;S.owned=[];go('home')})}

/* ============ CANDIDATURE ET ESPACE ARTISTE ============ */
V.apply=async p=>{await AUTHP;if(!S.user)return needAuth('apply',p);
 if(p=='adm'&&!S.admin)return `<div class="box" style="margin-top:20px"><p>Accès réservé à l'organisateur.</p></div>`;
 POST=()=>spChange();
 return `<div class="box" style="margin-top:20px"><h2>${p=='adm'?'Ajouter un artiste (organisateur)':p=='prop'?'Proposer un artiste':'Candidater'}</h2>
 <input id="n" placeholder="Nom de l'artiste *">
 <select id="sp" onchange="spChange()">${C.sp.map(x=>`<option>${esc(x.s)}</option>`).join('')}<option value="Invité">Artiste invité (hors région de La Mé)</option></select>
 <select id="vsel" onchange="spChange(1)"></select><input id="vo" placeholder="Écris le nom du village" style="display:none">
 <p class="mu">Artiste d'une autre culture ou d'une autre région ? Choisis « Artiste invité » : tu es le bienvenu et tu peux concourir dans toutes les catégories, dont « Rencontre des cultures ».</p>
 <span class="lbl">Catégorie de récompense *</span>${catSel('c','',false)}
 <input id="oe" placeholder="Titre de l'œuvre (album, single, clip… si ta catégorie concerne une œuvre)">
 <textarea id="b" rows="3" placeholder="Qui est l'artiste, ce qu'il produit"></textarea>
 <input id="tel" type="tel" placeholder="Numéro de l'artiste (ex : 2250700000000)">
 <span class="lbl">Les pages de l'artiste (colle le lien de chaque page)</span>
 <input id="tk" placeholder="Lien TikTok"><input id="fb" placeholder="Lien Facebook"><input id="ig" placeholder="Lien Instagram"><input id="yt" placeholder="Lien YouTube">
 <textarea id="vd" rows="3" placeholder="Liens de vidéos, un par ligne"></textarea>
 <span class="lbl">Photo de l'artiste</span><input id="phf" type="file" accept="image/*">
 ${p=='prop'?'<input id="par" placeholder="Ton nom (celui qui propose)">':''}
 ${p=='adm'?'<span class="lbl">E-mail de l\'artiste (facultatif) : il pourra gérer sa fiche en se connectant avec cet e-mail</span><input id="aem" type="email" placeholder="e-mail de l\'artiste">':''}
 <button class="btn" onclick="run(apply)">${p=='adm'?'Publier l\'artiste':'Envoyer'}</button><p class="mu">${p=='adm'?'La fiche est publiée tout de suite.':'Une candidature = une catégorie. Pour concourir dans plusieurs catégories, dépose une candidature par catégorie. Les organisateurs vérifient avant de publier.'}</p></div>`};
function spChange(keep){if(!$('#vsel'))return;
 if(g('sp')=='Invité'){$('#vsel').style.display='none';$('#vo').style.display='block';$('#vo').placeholder="Ta ville ou ta région d'origine";return}
 $('#vsel').style.display='block';const vs=(C.sp.find(x=>x.s==g('sp'))||{v:[]}).v;
 if(!keep)$('#vsel').innerHTML=vs.map(v=>`<option>${esc(v)}</option>`).join('')+'<option value="__o">Autre village (écrire)</option>';
 $('#vo').placeholder='Écris le nom du village';$('#vo').style.display=$('#vsel').value=='__o'?'block':'none'}
async function apply(){const adm=arg=='adm'&&S.admin,prop=arg=='prop',inv=g('sp')=='Invité';
 const vil=inv?g('vo'):(g('vsel')=='__o'?g('vo'):g('vsel'));
 if(!g('n')||!vil)return toast(inv?"Nom et ville ou région d'origine obligatoires":'Nom et village obligatoires');
 if(!checkLinks())return;
 let own=S.user.email;if(adm&&g('aem')){const x=g('aem').toLowerCase();if(!mail(x))return toast("E-mail de l'artiste invalide");own=x}
 const photo=await readImg($('#phf').files[0],320,'jpg'),b=fs.batch(),r=fs.collection('artists').doc();
 b.set(r,{nom:g('n'),sp:g('sp'),village:vil,cat:g('c'),oeuvre:g('oe'),bio:g('b'),tel:g('tel'),tiktok:g('tk'),facebook:g('fb'),instagram:g('ig'),youtube:g('yt'),photo,videos:g('vd').split('\n').map(s=>s.trim()).filter(Boolean),votes:0,statut:adm?'ok':'attente',premium:false,par:adm?'organisateur':(prop?g('par'):'lui-même'),ts:Date.now()});
 b.set(fs.collection('owners').doc(r.id),{email:own});
 await b.commit();if(own==S.user.email)S.owned.push(r.id);
 if(adm){logAct('Artiste ajouté',g('n'));await API.load(true);toast('Artiste publié');go('admin')}
 else{toast(prop?'Proposition envoyée. Les organisateurs vont la vérifier.':'Candidature envoyée ! Voici ton espace artiste.');go(prop?'home':'artspace')}}
const artBlock=a=>{const nets=[['tiktok','TikTok'],['facebook','Facebook'],['instagram','Instagram'],['youtube','YouTube']],p=pct(a);
 return `<div class="box" style="text-align:center"><div style="max-width:160px;margin:auto">${ph(a)}</div><h2 style="margin-top:10px">${esc(a.nom)}</h2><p class="mu">${esc(a.village)}</p><p class="lab" style="color:var(--or2);font-size:12px">${esc(a.cat)}</p>
 <span class="chip">${a.statut=='ok'?'Publié':'En attente de vérification'}</span>${a.premium?'<span class="chip">★ Vérifié</span>':''}
 <p class="lab" style="color:var(--or2);font-size:18px;margin-top:8px">${a.votes||0} votes</p></div>
 <div class="box"><h3>Mon profil : ${p} %</h3><div class="bar"><i style="width:${p}%"></i></div><p class="mu">Plus ton profil est complet, plus les électeurs te découvrent.</p>${nets.map(([k,t])=>`<p>${a[k]?'✓':'○'} ${t} <span class="mu">${a[k]?'lié':'non lié'}</span></p>`).join('')}<button class="btn" onclick="go('artedit','${a.id}')">Modifier mon profil et ma photo</button>
 ${a.statut=='ok'?`<button class="btn o" onclick="go('artist','${a.id}')">Voir ma fiche</button><button class="btn o" onclick="share('${a.id}')">Partager ma fiche</button><button class="btn o" onclick="go('premium')">Profil premium</button>`:''}</div>
 <div class="box"><h3>Mon univers et mes soutiens</h3><p class="mu">Ajoute tes photos, tes titres, tes clips, ton calendrier, et le numéro où tu veux recevoir les soutiens de ton public.</p><button class="btn" onclick="go('univedit','${a.id}')">Mon univers</button><button class="btn o" onclick="go('payedit','${a.id}')">Mes paiements</button>${a.statut=='ok'?`<button class="btn o" onclick="go('univers','${a.id}')">Voir mon univers</button>`:''}</div>`};
V.artspace=async()=>{await AUTHP;if(!S.user)return needAuth('artspace');
 const ids=(await API.q('owners','email',S.user.email)).map(o=>o.id);S.owned=ids;
 if(!ids.length)return `<div class="box" style="margin-top:20px"><h2>Espace artiste</h2><p class="mu">Tu n'as pas encore de fiche artiste.</p><button class="btn" onclick="go('apply')">Candidater</button></div>`;
 await API.load();
 const arts=(await Promise.all(ids.map(i=>API.get('artists',i).catch(()=>null)))).filter(Boolean);
 return `<div class="pad" style="margin-top:16px"><h2>Espace artiste</h2><p class="mu">${esc(S.user.email)}</p></div>${arts.map(artBlock).join('')}<div class="box"><button class="btn o" onclick="go('apply')">Nouvelle candidature</button></div>`};
V.artedit=async id=>{await AUTHP;if(!S.user)return needAuth('artedit',id);const a=await API.get('artists',id);if(!a)return `<div class="box" style="margin-top:20px"><p>Fiche introuvable.</p></div>`;
 return `<div class="box" style="margin-top:20px"><h2>Mon profil</h2><p class="mu">${esc(a.nom)}</p>
 <div style="max-width:140px">${ph(a)}</div><span class="lbl">Changer la photo de profil</span><input id="phf" type="file" accept="image/*">
 <textarea id="b" rows="4" placeholder="Qui es-tu, ce que tu produis">${esc(a.bio)}</textarea>
 <input id="tel" type="tel" placeholder="Ton numéro" value="${esc(a.tel)}">
 <span class="lbl">Lie tes pages : colle le lien de chaque page</span>
 <input id="tk" placeholder="Lien TikTok" value="${esc(a.tiktok)}"><input id="fb" placeholder="Lien Facebook" value="${esc(a.facebook)}"><input id="ig" placeholder="Lien Instagram" value="${esc(a.instagram)}"><input id="yt" placeholder="Lien YouTube" value="${esc(a.youtube)}">
 <textarea id="vd" rows="3" placeholder="Liens de tes vidéos, un par ligne">${esc((a.videos||[]).join('\n'))}</textarea>
 <button class="btn" onclick="run(()=>saveArt('${a.id}'))">Enregistrer</button><button class="btn o" onclick="go('artspace')">Annuler</button></div>`};
async function saveArt(id){if(!checkLinks())return;
 const p={bio:g('b'),tel:g('tel'),tiktok:g('tk'),facebook:g('fb'),instagram:g('ig'),youtube:g('yt'),videos:g('vd').split('\n').map(s=>s.trim()).filter(Boolean)};
 const f=$('#phf').files[0];if(f)p.photo=await readImg(f,320,'jpg');
 await API.upd('artists',id,p);await API.load(true);toast('Profil mis à jour');go('artspace')}

V.villages=()=>`<div class="pad" style="margin-top:16px"><h2>Les villages Akyé</h2><p class="mu">Chaque village a un représentant officiel.</p></div>`+C.sp.map(x=>`<div class="box"><p class="lab" style="color:var(--mu);font-size:11px">Département d'${esc(x.d)}</p><h3>${esc(x.s)}</h3>${x.v.map(v=>{const r=C.reps[v]||{};const n=S.artists.filter(a=>a.village==v).length;return `<p style="border-top:1px solid #1d3b2f;padding-top:6px"><b>${esc(v)}</b> <span class="mu">· ${n} artiste${n>1?'s':''}</span><br><span class="mu">Représentant : ${esc(r.rep||'À désigner')}</span> ${r.tel?`<a class="chip" href="tel:${esc(r.tel)}">Appeler</a>`:''}</p>`}).join('')}</div>`).join('');
V.results=()=>{if(!LOADED)return `<div class="pad" style="margin-top:16px"><h2>Résultats</h2></div>${LOAD}`;
 const ok=S.artists,vil={};ok.filter(a=>a.sp!='Invité').forEach(a=>vil[a.village]=(vil[a.village]||0)+(a.votes||0));
 const vs=Object.entries(vil).sort((a,b)=>b[1]-a[1]),mx=Math.max(1,...vs.map(x=>x[1])),top=[...ok].sort((a,b)=>(b.votes||0)-(a.votes||0))[0];
 return `<div class="pad" style="margin-top:16px"><h2>Résultats en direct</h2><button class="btn o" onclick="shareSite()">Partager</button></div>`+
 (top&&top.votes>0?`<div class="box cert"><p class="lab" style="color:var(--or2);font-size:11px">Prix du public</p><h3>${esc(top.nom)}</h3><p class="mu">${esc(top.village)} · ${top.votes} votes</p></div>`:'')+
 `<div class="pad"><h2 style="margin-top:14px">Classement des villages</h2></div>`+(vs.map(([k,v],i)=>`<div class="box"><div class="row"><b>${i+1}. ${esc(k)}</b><span>${v} votes</span></div><div class="bar"><i style="width:${v/mx*100}%"></i></div></div>`).join('')||'<div class="box mu">Pas encore de votes.</div>')+
 C.cats.map(x=>{const bl=x.l.map(c=>{const r=ok.filter(a=>a.cat==c).sort((a,b)=>(b.votes||0)-(a.votes||0));return r.length?`<div class="pad"><h3 style="margin-top:12px">${esc(c)}</h3></div>`+r.map((a,i)=>`<div class="box row" onclick="go('artist','${a.id}')"><span><b>${i+1}.</b> ${esc(a.nom)}${a.oeuvre?' · '+esc(a.oeuvre):''}<br><span class="mu">${esc(a.village)}</span><br><a class="chip" onclick="event.stopPropagation();go('univers','${a.id}')">Univers</a><a class="chip" onclick="event.stopPropagation();go('soutien','${a.id}')">Soutenir</a></span><b>${a.votes||0}</b></div>`).join(''):''}).join('');return bl?`<div class="pad"><h2 style="margin-top:18px">${esc(x.g)}</h2></div>${bl}`:''}).join('')};

/* ============ SOUTENIR : parrains, partenaires, publicité, premium ============ */
V.support=()=>`<div class="pad" style="margin-top:16px"><h2>Soutenir LA MÉ AWARD</h2><p class="mu">Honorer la culture Akyé, c'est l'affaire de tous.</p></div>
 <div class="box"><h3>Parrains et donateurs</h3><p class="mu">Soutiens le mouvement avec le montant de ton choix parmi nos paliers. Tu reçois ton espace donateur et un remerciement spécial.</p><button class="btn" onclick="go('dons')">Devenir parrain</button><button class="btn o" onclick="go('donateurs')">Voir les donateurs</button></div>
 <div class="box"><h3>Soutenir un artiste</h3><p class="mu">Va sur la fiche d'un artiste, puis « Soutenir ses œuvres » : le soutien va directement à l'artiste, sur un numéro vérifié.</p><button class="btn" onclick="go('artists')">Choisir un artiste</button></div>
 <div class="box"><h3>Agenda culturel et annonces</h3><p class="mu">Concert, festival, cérémonie : annonce ton événement Akyé, dès ${fmt(1000)}.</p><button class="btn" onclick="go('annoncer')">Annoncer un événement</button><button class="btn o" onclick="go('agenda')">Voir l'agenda</button></div>
 <div class="box"><h3>Partenaires</h3><p class="mu">Associe l'image de ton entreprise à la cérémonie.</p><button class="btn" onclick="go('partners')">Voir les offres</button></div>
 <div class="box"><h3>Espace publicitaire</h3><p class="mu">Marque débutante ou entreprise confirmée : fais connaître ta marque, dès ${fmt(2000)}.</p><button class="btn" onclick="go('pubs')">Faire ma publicité</button></div>
 <div class="box"><h3>Profil artiste premium</h3><p class="mu">Badge « Vérifié » et mise en avant de ton profil : ${fmt(C.premiumPrix)}.</p><button class="btn" onclick="go('premium')">Passer en premium</button></div>
 <div class="box"><h3>Besoin d'aide ?</h3><p class="mu">Comment payer, et comment nous protégeons chacun.</p><button class="btn o" onclick="go('aide')">Aide au paiement</button><button class="btn o" onclick="go('confiance')">Sécurité et confiance</button><button class="btn o" onclick="shareSite()">Partager le site</button></div>`;
V.partners=()=>{const pa=[...S.partners].sort((a,b)=>b.montant-a.montant);
 return `<div class="pad" style="margin-top:16px"><h2>Devenir partenaire</h2></div>
 <div class="trk" id="pc">${C.partenaires.map(t=>`<div class="tk ${t.cls}"><div class="tk-h"><span>Partenaire</span><span>LA MÉ AWARD</span></div><h3>${t.nom}</h3><div class="tk-p">${t.prix.toLocaleString('fr-FR')}<small>FCFA</small></div><div class="sep"></div><ul>${t.av.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><button class="btn" onclick="go('pform','${t.id}')">Choisir</button></div>`).join('')}</div>
 ${pa.length?`<div class="pad"><h2 style="margin-top:14px">Ils nous soutiennent</h2></div><div class="grid">${pa.map(p=>`<div class="logo-c"><img src="${esc(p.logo)}" alt="${esc(p.societe)}"></div>`).join('')}</div>`:''}`};
V.pform=async id=>{await AUTHP;if(!S.user)return needAuth('pform',id);const t=C.partenaires.find(x=>x.id==id);CUR={i:id,amt:()=>t.prix};POST=()=>moy(t.prix);
 return `<div class="pad" style="margin-top:16px"><h2>Partenaire ${t.nom}</h2><p class="lab" style="color:var(--or2)">${fmt(t.prix)}</p></div>
 <div class="box"><h3>Vos informations</h3>
 <input id="ps" placeholder="Nom de la société *"><div class="two"><input id="pn" placeholder="Nom *"><input id="pp" placeholder="Prénom *"></div>
 <input id="pf" placeholder="Fonction *"><input id="pt" type="tel" placeholder="Numéro de téléphone *"><input id="pe" type="email" value="${esc(S.user.email)}" readonly><input id="pa" placeholder="Adresse *">
 <span class="lbl">Logo de la société *</span><input id="plg" type="file" accept="image/*"></div>
 ${payHtml(true)}<div class="pad"><button class="btn" onclick="run(sendP)">Envoyer ma demande</button></div>`};
async function sendP(){const t=C.partenaires.find(x=>x.id==CUR.i);
 if(!['ps','pn','pp','pf','pt','pa'].every(k=>g(k)))return toast('Remplis tous les champs avec une étoile');
 if(g('rf').length<6)return toast("Entre l'ID de transaction");
 const logo=await readImg($('#plg').files[0],300,'png');if(!logo)return toast('Ajoute le logo de la société');
 const id=await API.addRef('partners',{societe:g('ps'),nom:g('pn'),prenom:g('pp'),fonction:g('pf'),tel:g('pt'),email:S.user.email,adresse:g('pa'),palier:t.id,montant:t.prix,moyen:g('mo')||'Wave',ref:g('rf'),logo,statut:'attente',ts:Date.now()});
 if(!id)return toast(DUP);
 toast('Merci ! Ton paiement est en cours de vérification.');go('space')}

V.pubs=()=>`<div class="pad" style="margin-top:16px"><h2>Espace publicitaire</h2><p class="mu">Fais connaître ta marque aux visiteurs de LA MÉ AWARD, que tu sois une marque débutante ou une entreprise confirmée.</p></div>`+
 ['Débutant','Pro'].map(cat=>`<div class="pad"><h3 style="margin-top:12px">Offres ${cat}</h3></div>`+C.pubOffres.filter(o=>o.cat==cat).map(o=>`<div class="box"><div class="row"><h3>${esc(o.nom)}</h3><span class="lab" style="color:var(--or2)">${fmt(o.prix)}</span></div>${o.av.map(x=>`<p>✔ ${esc(x)}</p>`).join('')}<button class="btn" onclick="go('pubform','${o.id}')">Choisir</button></div>`).join('')).join('')+
 `<div class="box"><p class="mu">Ta bannière est affichée après vérification de ton paiement par l'équipe.</p><button class="btn o" onclick="go('aide')">Aide au paiement</button></div>`;
V.pubform=async id=>{await AUTHP;if(!S.user)return needAuth('pubform',id);const o=C.pubOffres.find(x=>x.id==id);CUR={i:id,amt:()=>o.prix};POST=()=>moy(o.prix);
 return `<div class="pad" style="margin-top:16px"><h2>Publicité ${esc(o.nom)}</h2><p class="lab" style="color:var(--or2)">${fmt(o.prix)} · ${o.jours} jours</p></div>
 <div class="box"><h3>Ta marque</h3>
 <input id="bm" placeholder="Nom de la marque *"><input id="bt" maxlength="80" placeholder="Texte court de ta publicité (80 caractères) *">
 <input id="bl" placeholder="Lien de ta page ou boutique (https://...) *">
 <span class="lbl">Image de ta bannière (format paysage conseillé) *</span><input id="bi" type="file" accept="image/*"></div>
 <div class="box"><h3>Tes informations</h3><div class="two"><input id="bn" placeholder="Nom *"><input id="bp" placeholder="Prénom *"></div>
 <input id="bf" placeholder="Fonction *"><input id="btl" type="tel" placeholder="Numéro de téléphone *"><input id="be" type="email" value="${esc(S.user.email)}" readonly><input id="ba" placeholder="Adresse *"></div>
 ${payHtml(true)}<div class="pad"><button class="btn" onclick="run(sendPub)">Envoyer ma publicité</button></div>`};
async function sendPub(){const o=C.pubOffres.find(x=>x.id==CUR.i);
 if(!['bm','bt','bl','bn','bp','bf','btl','ba'].every(k=>g(k)))return toast('Remplis tous les champs avec une étoile');
 if(!/^https?:\/\//i.test(g('bl')))return toast('Le lien doit commencer par https://');
 if(g('rf').length<6)return toast("Entre l'ID de transaction");
 const banniere=await readImg($('#bi').files[0],640,'jpg');if(!banniere)return toast("Ajoute l'image de ta bannière");
 const id=await API.addRef('pubs',{marque:g('bm'),texte:g('bt'),lien:g('bl'),banniere,nom:g('bn'),prenom:g('bp'),fonction:g('bf'),tel:g('btl'),email:S.user.email,adresse:g('ba'),offre:o.id,cat:o.cat,montant:o.prix,jours:o.jours,fiches:!!o.fiches,moyen:g('mo')||'Wave',ref:g('rf'),statut:'attente',clics:0,ts:Date.now()});
 if(!id)return toast(DUP);
 toast('Merci ! Ta publicité sera affichée après vérification du paiement.');go('space')}

V.dons=async()=>{await AUTHP;if(!S.user)return needAuth('dons');CUR={amt:()=>damt()};POST=()=>dchg();
 return `<div class="pad" style="margin-top:16px"><h2>Parrains et donateurs</h2></div>
 <div class="box cert"><p>${MERCI}</p></div>
 <div class="box"><h3>Tes informations</h3><div class="two"><input id="dn" placeholder="Nom *"><input id="dp" placeholder="Prénom *"></div>
 <input id="df" placeholder="Fonction"><input id="dt" type="tel" placeholder="Numéro de téléphone *"><input id="de" type="email" value="${esc(S.user.email)}" readonly><input id="da" placeholder="Adresse *">
 <p class="mu">Ton espace donateur est lié à ton compte.</p>
 <span class="lbl">Montant du soutien</span><select id="dm" onchange="dchg()">${C.dons.map(x=>`<option value="${x}"${x==5000?' selected':''}>${fmt(x)}</option>`).join('')}</select>
 <select id="dv"><option value="">Parrainer un village (facultatif)</option>${allV().map(v=>`<option>${esc(v)}</option>`).join('')}</select>
 <textarea id="dmsg" rows="2" placeholder="Un message (facultatif)"></textarea>
 <label class="lbl"><input type="checkbox" id="dc" style="width:auto"> J'accepte que mon nom apparaisse parmi les donateurs qui soutiennent la culture Akyé</label></div>
 ${payHtml(true)}<div class="pad"><button class="btn" onclick="run(sendD)">Envoyer mon soutien</button></div>
 <div class="pad"><h2 style="margin-top:18px">Ils soutiennent la culture Akyé</h2></div><div id="wall">${wallHtml(false)}</div>
 <div class="pad"><button class="btn o" onclick="go('donateurs')">Voir tous les donateurs</button></div>`};
const damt=()=>Number(g('dm'))||0;
function dchg(){moy(damt())}
async function sendD(){const m=damt();
 if(!['dn','dp','dt','da'].every(k=>g(k)))return toast('Remplis tous les champs avec une étoile');
 if(g('rf').length<6)return toast("Entre l'ID de transaction");
 const id=await API.addRef('dons',{nom:g('dn'),prenom:g('dp'),fonction:g('df'),tel:g('dt'),email:S.user.email,adresse:g('da'),montant:m,village:g('dv'),message:g('dmsg'),affiche:$('#dc').checked,moyen:g('mo')||'Wave',ref:g('rf'),statut:'attente',ts:Date.now()});
 if(!id)return toast(DUP);
 toast('Merci pour ton soutien ! Ton espace donateur est prêt.');go('space')}
V.donateurs=()=>`<div class="pad" style="margin-top:16px"><h2>Voici les donateurs qui soutiennent la culture Akyé</h2></div>
 <div class="box cert"><p>${MERCI}</p></div>${wallHtml(true)}
 <div class="pad"><button class="btn" onclick="go('dons')">Devenir parrain</button><button class="btn o" onclick="shareDon()">Partager</button></div>`;

V.premium=async()=>{await AUTHP;if(!S.user)return needAuth('premium');CUR={amt:()=>C.premiumPrix};POST=()=>moy(C.premiumPrix);
 return `<div class="pad" style="margin-top:16px"><h2>Profil artiste premium</h2><p class="lab" style="color:var(--or2)">${fmt(C.premiumPrix)}</p></div>
 <div class="box"><p>Badge « Vérifié » et profil mis en avant sur l'accueil et dans la liste des artistes.</p><p class="mu">Le premium ne donne aucun vote : il donne de la visibilité.</p>
 <select id="pa_">${artOpts()}</select></div>
 ${payHtml(false)}<div class="pad"><button class="btn" onclick="run(sendPr)">J'ai payé</button></div>`};
async function sendPr(){const id=g('pa_'),a=S.artists.find(x=>x.id==id);if(!a)return toast('Choisis un artiste');
 if(g('rf').length<6)return toast("Entre l'ID de transaction");
 const r=await API.addRef('orders',{email:S.user.email,type:'premium',item:id,montant:C.premiumPrix,label:'Profil premium : '+a.nom,nom:a.nom,moyen:'Wave',ref:g('rf'),statut:'attente',code:'',used:false,ts:Date.now()});
 if(!r)return toast(DUP);
 toast('Paiement envoyé. Vérification en cours.');go(S.owned.length?'artspace':'space')}

/* ============ ORGANISATEUR (accès réservé à adminEmail) ============ */
V.admin=async()=>{await AUTHP;
 if(!S.admin)return `<div class="box" style="margin-top:20px"><h2>Espace organisateur</h2><p class="mu">Accès réservé à l'organisateur.</p><input id="ae2" type="email" placeholder="E-mail organisateur"><input id="ap2" type="password" placeholder="Mot de passe"><button class="btn" onclick="run(adminLogin)">Entrer</button><p class="mu"><a class="lk" onclick="run(adminReset)">Mot de passe oublié ?</a></p></div>`;
 await API.load(true);
 const art=async id=>{try{return await API.get('artists',id)}catch(e){return null}};
 const[pa,po,pp,pd,pq,ok,dk,pk,bk,aq,ak,pv,sg,jn]=await Promise.all([API.q('artists','statut','attente'),API.q('orders','statut','attente'),API.q('partners','statut','attente'),API.q('dons','statut','attente'),API.q('pubs','statut','attente'),API.q('orders','statut','ok'),API.q('dons','statut','ok'),API.q('partners','statut','ok'),API.q('pubs','statut','ok'),API.q('annonces','statut','attente'),API.q('annonces','statut','ok'),API.q('paiements','verifie',false),fs.collection('signalements').get().then(s=>s.docs.map(d=>({...d.data(),id:d.id}))),fs.collection('journal').orderBy('ts','desc').limit(12).get().then(s=>s.docs.map(d=>d.data()))]);
 const pva=await Promise.all(pv.map(x=>art(x.id))),sga=await Promise.all(sg.map(x=>art(x.aid)));
 const sum=a=>a.reduce((s,o)=>s+(o.montant||0),0),rec=sum(ok)+sum(dk)+sum(pk)+sum(bk)+sum(ak);
 const merci=d=>encodeURIComponent('Merci '+d.prenom+" ! Toute l'équipe de LA MÉ AWARD te remercie de tout cœur pour ton soutien à la culture Akyé. Ton geste compte énormément. Honorons ensemble notre culture !");
 return `<div class="pad" style="margin-top:16px"><h2>Espace organisateur</h2><button class="btn" onclick="go('apply','adm')">Ajouter un artiste</button><button class="btn o" onclick="adminLogout()">Déconnexion</button><h3 style="margin-top:8px">Candidatures (${pa.length})</h3></div>
 ${pa.map(a=>`<div class="box"><b>${esc(a.nom)}</b> · ${esc(a.village)} (${esc(a.sp)})<br><span class="mu">${esc(a.cat)}${a.oeuvre?' · '+esc(a.oeuvre):''}</span><p class="mu">${esc(a.bio)}</p><p class="mu">Proposé par : ${esc(a.par)} · Tél : ${esc(a.tel)}</p><button class="btn" onclick="run(()=>admA('${a.id}',1))">Publier</button><button class="btn o" onclick="run(()=>admA('${a.id}',0))">Refuser</button></div>`).join('')}
 <div class="pad"><h3 style="margin-top:14px">Paiements à vérifier (${po.length})</h3></div>
 ${po.map(o=>`<div class="box"><b>${esc(o.label)}</b> · ${fmt(o.montant)}<p class="mu">${esc(o.email)} ${o.nom?'· '+esc(o.nom):''}<br>ID : ${esc(o.ref)}</p><p class="mu">Vérifie cet ID dans ton historique Wave Business avant de confirmer.</p><button class="btn" onclick="run(()=>admO('${o.id}',1))">Paiement reçu</button><button class="btn o" onclick="run(()=>admO('${o.id}',0))">Refuser</button></div>`).join('')}
 <div class="pad"><h3 style="margin-top:14px">Numéros de soutien à vérifier (${pv.length})</h3></div>
 ${pv.map((x,i)=>{const a=pva[i];return `<div class="box"><b>${esc(a?a.nom:'Artiste')}</b> · ${esc(x.op)}<p class="lab" style="font-size:18px;color:var(--or2)">${esc(x.num)}</p><p class="mu">Titulaire déclaré : ${esc(x.titulaire)}<br>Téléphone de l'artiste : ${esc(a?a.tel:'')}${a&&a.par!='lui-même'&&a.par!='organisateur'?"<br>⚠ Fiche proposée par un tiers : valide seulement si l'artiste lui-même confirme.":''}</p><p class="mu">Appelle l'artiste et le numéro, vérifie le nom du titulaire.</p><a class="btn o" href="tel:${esc(x.num)}">Appeler ce numéro</a><button class="btn" onclick="run(()=>admPay('${x.id}',1))">Numéro vérifié</button><button class="btn o" onclick="run(()=>admPay('${x.id}',0))">Refuser</button></div>`}).join('')}
 <div class="pad"><h3 style="margin-top:14px">Signalements (${sg.length})</h3></div>
 ${sg.map((x,i)=>{const a=sga[i];return `<div class="box"><b>${esc(a?a.nom:'Artiste')}</b><p class="mu">${esc(x.motif)}<br>Signalé par ${esc(x.email)}</p><button class="btn o" onclick="run(()=>admSig('${x.id}','${x.aid}',1))">Suspendre le paiement</button><button class="btn o" onclick="run(()=>admSig('${x.id}','${x.aid}',0))">Classer</button></div>`}).join('')||'<div class="box mu">Aucun signalement.</div>'}
 <div class="pad"><h3 style="margin-top:14px">Annonces à vérifier (${aq.length})</h3></div>
 ${aq.map(x=>`<div class="box"><b>${esc(x.titre)}</b> · ${esc(x.typ)} · ${fmt(x.montant)}<p class="mu">${esc(dfull(x.date))} · ${esc(x.lieu)}<br>${esc(x.desc)}<br>${esc(x.tel)} · ${esc(x.email)}<br>${esc(x.moyen)} · ID : ${esc(x.ref)}</p><img src="${esc(x.affiche)}" alt="" style="width:100%;aspect-ratio:16/9;object-fit:cover"><button class="btn" onclick="run(()=>admAnn('${x.id}',1))">Valider</button><button class="btn o" onclick="run(()=>admAnn('${x.id}',0))">Refuser</button></div>`).join('')}
 <div class="pad"><h3 style="margin-top:14px">Partenaires à vérifier (${pp.length})</h3></div>
 ${pp.map(p=>`<div class="box"><b>${esc(p.societe)}</b> · ${esc(p.palier)} · ${fmt(p.montant)}<p class="mu">${esc(p.prenom)} ${esc(p.nom)}, ${esc(p.fonction)}<br>${esc(p.tel)} · ${esc(p.email)}<br>${esc(p.adresse)}<br>${esc(p.moyen)} · ID : ${esc(p.ref)}</p><div class="logo-c" style="height:70px"><img src="${esc(p.logo)}" alt=""></div><button class="btn" onclick="run(()=>admPart('${p.id}',1))">Valider</button><button class="btn o" onclick="run(()=>admPart('${p.id}',0))">Refuser</button></div>`).join('')}
 <div class="pad"><h3 style="margin-top:14px">Publicités à vérifier (${pq.length})</h3></div>
 ${pq.map(p=>`<div class="box"><b>${esc(p.marque)}</b> · ${esc(p.cat)} · ${fmt(p.montant)} · ${p.jours} jours<p class="mu">${esc(p.texte)}<br>${esc(p.lien)}</p><p class="mu">${esc(p.prenom)} ${esc(p.nom)}, ${esc(p.fonction)}<br>${esc(p.tel)} · ${esc(p.email)}<br>${esc(p.adresse)}<br>${esc(p.moyen)} · ID : ${esc(p.ref)}</p><img src="${esc(p.banniere)}" alt="" style="width:100%;aspect-ratio:16/9;object-fit:cover"><button class="btn" onclick="run(()=>admPub('${p.id}',1,${p.jours}))">Valider</button><button class="btn o" onclick="run(()=>admPub('${p.id}',0,0))">Refuser</button></div>`).join('')}
 <div class="pad"><h3 style="margin-top:14px">Dons à vérifier (${pd.length})</h3></div>
 ${pd.map(d=>`<div class="box"><b>${esc(d.prenom)} ${esc(d.nom)}</b> · ${fmt(d.montant)}<p class="mu">${esc(d.fonction)} ${esc(d.tel)} · ${esc(d.email)}<br>${esc(d.adresse)}<br>${esc(d.moyen)} · ID : ${esc(d.ref)}${d.village?'<br>Village : '+esc(d.village):''}</p><button class="btn" onclick="run(()=>admDon('${d.id}',1))">Valider</button><button class="btn o" onclick="run(()=>admDon('${d.id}',0))">Refuser</button></div>`).join('')}
 <div class="pad"><h3 style="margin-top:14px">Donateurs confirmés (${dk.length})</h3><p class="mu">Remercie-les personnellement.</p></div>
 ${dk.map(d=>`<div class="box row"><span>${esc(d.prenom)} ${esc(d.nom)}<br><span class="mu">${esc(rang(d.montant))} · ${fmt(d.montant)}</span></span><a class="btn o" target="_blank" rel="noopener" href="https://wa.me/${waNum(d.tel)}?text=${merci(d)}">Remercier</a></div>`).join('')||'<div class="box mu">Aucun don confirmé.</div>'}
 <div class="box"><h3>Contrôle d'un billet</h3><input id="ck" placeholder="Code du billet (LMA-...)"><button class="btn" onclick="run(chk)">Vérifier</button><div id="ckr"></div></div>
 <div class="box"><h3>Statistiques</h3><p>Artistes publiés : ${S.artists.length}</p><p>Votes : ${S.artists.reduce((s,a)=>s+(a.votes||0),0)}</p><p>Partenaires : ${pk.length} · Parrains : ${dk.length} · Publicités : ${bk.length} · Annonces : ${ak.length}</p><p>Recettes confirmées : ${fmt(rec)}</p><button class="btn o" onclick="run(auditVotes)">Auditer les votes</button><div id="aud"></div></div>
 <div class="pad"><h3 style="margin-top:14px">Publicités en ligne</h3></div>
 ${S.pubs.map(p=>`<div class="box row"><span>${esc(p.marque)}<br><span class="mu">${p.fin>Date.now()?"Jusqu'au "+new Date(p.fin).toLocaleDateString('fr-FR'):'Terminée'} · ${p.clics||0} clics</span></span><button class="btn o" onclick="if(confirm('Retirer cette publicité ?'))run(()=>admPub('${p.id}',2,0))">Retirer</button></div>`).join('')||'<div class="box mu">Aucune publicité.</div>'}
 <div class="pad"><h3 style="margin-top:14px">Annonces en ligne</h3></div>
 ${S.annonces.map(e=>`<div class="box row"><span>${esc(e.titre)}<br><span class="mu">${e.fin>Date.now()?"Jusqu'au "+new Date(e.fin).toLocaleDateString('fr-FR'):'Terminée'}</span></span><button class="btn o" onclick="if(confirm('Retirer cette annonce ?'))run(()=>admAnn('${e.id}',2))">Retirer</button></div>`).join('')||'<div class="box mu">Aucune annonce.</div>'}
 <div class="pad"><h3 style="margin-top:14px">Artistes publiés</h3></div>
 ${S.artists.map(a=>`<div class="box row"><span>${esc(a.nom)}<br><span class="mu">${esc(a.cat)}${a.premium?' · ★':''}</span></span><span><button class="btn o" onclick="if(confirm('Effacer son univers ?'))run(()=>admUniv('${a.id}'))">Univers</button><button class="btn o" onclick="if(confirm('Retirer cet artiste ?'))run(()=>admA('${a.id}',0))">Retirer</button></span></div>`).join('')}
 <div class="pad"><h3 style="margin-top:14px">Journal des opérations</h3></div>
 <div class="box">${jn.map(j=>`<p class="mu">${esc(new Date(j.ts).toLocaleString('fr-FR'))} · ${esc(j.act)} · ${esc(j.info)}</p>`).join('')||'<p class="mu">Rien pour le moment.</p>'}</div>`};
async function adminLogin(){const e=g('ae2').toLowerCase(),p=$('#ap2').value;
 try{await AU.signInWithEmailAndPassword(e,p)}catch(x){return toast(authErr(x))}
 if(AU.currentUser.email!=C.adminEmail){await AU.signOut();return toast("Accès réservé à l'organisateur")}
 S.admin=true;S.user={email:AU.currentUser.email,credits:0};go('admin')}
async function adminReset(){const e=g('ae2').toLowerCase();if(e!=C.adminEmail)return toast("Entre l'e-mail de l'organisateur");
 await AU.sendPasswordResetEmail(e);toast('E-mail de récupération envoyé (regarde aussi les spams).')}
function adminLogout(){AU.signOut().then(()=>{S.admin=false;S.user=null;go('home')})}
async function admA(id,ok){if(ok)await API.upd('artists',id,{statut:'ok'});else{await API.del('artists',id);await API.del('owners',id).catch(()=>{})}
 logAct(ok?'Artiste publié':'Artiste retiré',id);await API.load(true);toast(ok?'Artiste publié':'Artiste retiré');render()}
async function admUniv(id){await API.del('univers',id);logAct('Univers effacé',id);toast('Univers effacé');render()}
async function admPay(id,ok){if(ok)await API.upd('paiements',id,{verifie:true,verifieLe:Date.now()});else await API.del('paiements',id);
 logAct(ok?'Numéro vérifié':'Numéro refusé',id);toast(ok?'Numéro vérifié':'Refusé');render()}
async function admSig(id,aid,sus){if(sus)await API.upd('paiements',aid,{verifie:false}).catch(()=>{});await API.del('signalements',id);
 logAct(sus?'Paiement suspendu':'Signalement classé',aid);toast(sus?'Paiement suspendu':'Classé');render()}
async function admDon(id,ok){const d=await API.get('dons',id);if(!d)return;await API.upd('dons',id,{statut:ok?'ok':'refuse'});
 if(ok)await fs.collection('vitrine').doc(id).set({type:'don',prenom:d.prenom,ini:(d.nom||'')[0]||'',village:d.village||'',affiche:!!d.affiche,rang:rang(d.montant),ts:Date.now()});
 logAct(ok?'Don validé':'Don refusé',d.ref);await API.load(true);toast(ok?'Don validé. Pense à remercier le donateur.':'Refusé');render()}
async function admPart(id,ok){const p=await API.get('partners',id);if(!p)return;await API.upd('partners',id,{statut:ok?'ok':'refuse'});
 if(ok)await fs.collection('vitrine').doc(id).set({type:'partner',societe:p.societe,logo:p.logo,montant:p.montant,palier:p.palier,ts:Date.now()});
 logAct(ok?'Partenaire validé':'Partenaire refusé',p.ref);await API.load(true);toast(ok?'Partenaire validé':'Refusé');render()}
async function admPub(id,mode,jours){
 if(mode==1){const p=await API.get('pubs',id);if(!p)return;const fin=Date.now()+jours*864e5;await API.upd('pubs',id,{statut:'ok',debut:Date.now(),fin});
  await fs.collection('vitrine').doc(id).set({type:'pub',marque:p.marque,texte:p.texte,lien:p.lien,banniere:p.banniere,fiches:!!p.fiches,montant:p.montant,fin,clics:0,ts:Date.now()})}
 else{await API.upd('pubs',id,{statut:mode==2?'retire':'refuse'});if(mode==2)await fs.collection('vitrine').doc(id).delete()}
 logAct(mode==1?'Publicité validée':mode==2?'Publicité retirée':'Publicité refusée',id);await API.load(true);toast(mode==1?'Publicité en ligne':mode==2?'Publicité retirée':'Refusée');render()}
async function admAnn(id,mode){
 if(mode==1){const x=await API.get('annonces',id);if(!x)return;const fin=Math.min(x.date+864e5,Date.now()+x.jours*864e5);
  if(fin<=Date.now())return toast("L'événement est déjà passé");
  await API.upd('annonces',id,{statut:'ok',debut:Date.now(),fin});
  await fs.collection('vitrine').doc(id).set({type:'annonce',titre:x.titre,typ:x.typ,date:x.date,lieu:x.lieu,village:x.village||'',desc:x.desc,tel:x.tel,lien:x.lien||'',affiche:x.affiche,vedette:!!x.vedette,montant:x.montant,fin,ts:Date.now()})}
 else{await API.upd('annonces',id,{statut:mode==2?'retire':'refuse'});if(mode==2)await fs.collection('vitrine').doc(id).delete()}
 logAct(mode==1?'Annonce validée':mode==2?'Annonce retirée':'Annonce refusée',id);await API.load(true);toast(mode==1?'Annonce en ligne':mode==2?'Annonce retirée':'Refusée');render()}
async function admO(id,ok){const o=(await API.q('orders','statut','attente')).find(x=>x.id==id);if(!o)return;
 if(!ok)await API.upd('orders',id,{statut:'refuse'});
 else{const code=o.type=='pass'?'LMA-'+uid().toUpperCase():'';await API.upd('orders',id,{statut:'ok',code});
  const n=o.type=='votes'?Number(o.item):o.type=='pass'?(C.bonus[o.item]||0):0;
  if(n)await fs.collection('users').doc(o.email).update({credits:FV.increment(n)});
  if(o.type=='premium')await API.upd('artists',o.item,{premium:true})}
 logAct(ok?'Paiement confirmé':'Paiement refusé',o.label+' · '+o.ref);await API.load(true);toast(ok?'Paiement confirmé':'Paiement refusé');render()}
async function chk(){const c=g('ck').toUpperCase();if(!c)return;const o=(await API.q('orders','code',c))[0];
 $('#ckr').innerHTML=o?`<p><b>${esc(o.nom)}</b> · ${esc(o.label)}<br>${o.used?'DÉJÀ UTILISÉ':'VALIDE'}</p>${o.used?'':`<button class="btn" onclick="run(()=>useT('${o.id}'))">Marquer utilisé</button>`}`:'<p>Billet introuvable</p>'}
async function useT(id){await API.upd('orders',id,{used:true});logAct('Billet utilisé',id);chk()}
async function auditVotes(){const s=await fs.collection('votes').limit(5000).get(),c={};s.docs.forEach(d=>{const a=d.data().aid;c[a]=(c[a]||0)+1});
 const rows=S.artists.map(a=>({n:a.nom,v:a.votes||0,l:c[a.id]||0})).filter(x=>x.v||x.l);
 $('#aud').innerHTML=(rows.length?rows.map(x=>`<p>${esc(x.n)} : ${x.v} votes · ${x.l} enregistrés ${x.v==x.l?'✓':'⚠ écart'}</p>`).join(''):'<p class="mu">Aucun vote.</p>')+(s.size>=5000?'<p class="mu">Limite de 5000 votes lus atteinte.</p>':'')}

/* ============ MOTEUR : la page s'affiche tout de suite, les données arrivent ensuite ============ */
const NEED=['home','artists','artist','results','villages','partners','dons','donateurs','premium','agenda'];
function post(){['tk','fv','pt','pb','ag','gl'].forEach(dots);tick();if(view=='artists')list();if(POST)POST();
 document.querySelectorAll('.qr').forEach(e=>{if(window.QRCode&&!e.firstChild)new QRCode(e,{text:e.dataset.c,width:96,height:96})})}
function refresh(){
 if(view=='artists')return list();
 if(view=='premium'){const s=$('#pa_');if(s)s.innerHTML=artOpts();return}
 if(view=='dons'){const w=$('#wall');if(w)w.innerHTML=wallHtml(false);return}
 if(['home','artist','results','villages','partners','donateurs','agenda'].includes(view))render()}
async function render(){
 const my=++RID;
 if(!OK){$('#app').innerHTML='<div class="box" style="margin-top:20px"><h2>Connexion impossible</h2><p class="mu">Vérifie ton internet puis recharge la page.</p></div>';return}
 $('#nav').innerHTML=[['home','Accueil'],['artists','Artistes'],['pass','Billets'],['support','Soutenir'],['space','Mon espace']].map(([k,t])=>`<a class="${view==k?'on':''}" onclick="go('${k}')"><svg viewBox="0 0 24 24"><path d="${IC[k]}"/></svg>${t}</a>`).join('');
 let r=V[view](arg);
 if(r&&typeof r.then=='function'){$('#app').innerHTML='<div class="box mu" style="margin-top:20px">Chargement…</div>';r=await r}
 if(my!=RID)return;
 $('#app').innerHTML=r;post();
 if(NEED.includes(view))API.load().then(ch=>{if(ch&&my==RID)refresh()})}
function go(v,a){if(v!='space')NEXT=null;view=v;arg=a;POST=null;render();scrollTo(0,0)}
(function boot(){
 $('#hp').href='tel:'+C.tel;$('#hm').href='mailto:'+C.emails[0];
 $('#foot').innerHTML=`<div class="kente"></div>${parade()}<div class="foot">${flag('ff',44)}<span class="sig">NAVJ_VISION</span>${flag('fg',44)}</div><p class="cp">© 2026 LA MÉ AWARD · Tous droits réservés. Reproduction et imitation interdites.</p><p class="cp"><a class="lk" onclick="go('legal')">Mentions légales, conditions et confidentialité</a> · <a class="lk" onclick="go('confiance')">Sécurité et confiance</a></p>`;
 const h=location.hash;
 if(h.startsWith('#a-')){view='artist';arg=h.slice(3)}else if(h.startsWith('#u-')){view='univers';arg=h.slice(3)}
 else if(h=='#aide')view='aide';else if(h=='#donateurs')view='donateurs';else if(h=='#categories')view='categories';else if(h=='#agenda')view='agenda';else if(h=='#confiance')view='confiance';
 render();
})();
window.LM_OK=true;
/* FIN app2.js */
