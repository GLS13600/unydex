import{v as R,s as h,e as V,c as E,a as q}from"./index-41w1gjUM.js";const s={tableau:null,erreur:"",message:"",charge:!1,onglet:"",comptes:null,recherche:"",signalements:null,filtre:"nouveau",usage:null,sante:null,journal:null,mfa:{etat:"inconnu",facteur:null,enCours:null}},F={usage:"Utilisateurs",comptes:"Comptes",signalements:"Signalements",sante:"Santé",journal:"Journal",assistant:"Assistant",pro:"Offrir le Pro",voir:"Voir comme"},ee=()=>F[s.onglet]||"Admin",A=e=>/double authentification/i.test(e||"");let u=()=>{},C=!1;const i=e=>String(e??"").replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),b=e=>{try{return new Date(e).toLocaleDateString("fr-FR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}catch{return""}};async function x(e){var n,r;const{data:t}=await e.auth.mfa.getAuthenticatorAssuranceLevel(),{data:a}=await e.auth.mfa.listFactors();s.mfa.facteur=((r=(n=a==null?void 0:a.totp)==null?void 0:n[0])==null?void 0:r.id)||null,s.mfa.etat=(t==null?void 0:t.currentLevel)==="aal2"?"ok":s.mfa.facteur?"a_verifier":"a_activer"}async function g(e,t,a,n){const{data:r,error:o}=await e.rpc(t,a);return o?A(o.message)?(s.mfa.etat=s.mfa.facteur?"a_verifier":"a_activer",s.erreur="",!1):(s.erreur=`${t} : ${o.message}`,!1):(n(r),s.erreur="",!0)}async function T(e){const t=s.onglet;!t||t==="usage"||t==="assistant"||t==="pro"||t==="voir"?(await g(e,"admin_tableau",void 0,a=>{s.tableau=a}),await g(e,"admin_usage",void 0,a=>{s.usage=a})):t==="comptes"?await g(e,"admin_comptes",{p_q:s.recherche||null,p_limite:50},a=>{s.comptes=a}):t==="signalements"?await g(e,"admin_signalements",{p_statut:s.filtre||null},a=>{s.signalements=a}):t==="sante"?await g(e,"admin_sante",void 0,a=>{s.sante=a}):t==="journal"&&await g(e,"admin_journal",{p_limite:60},a=>{s.journal=a})}const S=e=>T(e);async function v(e){u=e||u,s.charge=!0,u();try{const t=await h();t&&(await x(t),s.mfa.etat==="ok"?await S(t):s.tableau=null)}catch(t){s.erreur=`Erreur : ${String((t==null?void 0:t.message)||t).slice(0,120)}`}s.charge=!1,u()}async function M(){var r,o;const e=await h(),{data:t}=await e.auth.mfa.listFactors();for(const c of(t==null?void 0:t.all)||[])c.factor_type==="totp"&&c.status==="unverified"&&await e.auth.mfa.unenroll({factorId:c.id});const{data:a,error:n}=await e.auth.mfa.enroll({factorType:"totp",friendlyName:"Unydex administration"});if(n){s.message=`Activation impossible : ${n.message}`;return}s.mfa.enCours={id:a.id,qr:((r=a.totp)==null?void 0:r.qr_code)||"",secret:((o=a.totp)==null?void 0:o.secret)||""},s.message=""}async function I(e){var r;const t=((r=s.mfa.enCours)==null?void 0:r.id)||s.mfa.facteur,a=await h();if(!t||!a)return;const{error:n}=await a.auth.mfa.challengeAndVerify({factorId:t,code:String(e||"").replace(/\s+/g,"")});if(n){s.message="Code refusé. Réessaie avec le code affiché maintenant.";return}s.mfa.enCours=null,s.message="Double authentification validée.",await E(),await x(a),await S(a)}async function w(e,t,a){const n=await h(),{data:r,error:o}=await n.rpc(e,t);return o?(s.message=/double authentification/i.test(o.message)?"Double authentification requise.":o.message,null):(s.message=a(r),await S(n),r)}function ae(e,t){u=t||u,!C&&(C=!0,e.addEventListener("click",async a=>{var o,c;const n=a.target.closest("[data-adm]");if(!n)return;const r=n.dataset.adm;if(r==="voir"){R(n.dataset.v||""),u();return}if(r==="actualiser"){await v();return}if(r==="onglet"){s.onglet=n.dataset.o,s.message="",await v();return}if(r==="ouvre"){s.ouvert=String(s.ouvert)===n.dataset.id?null:n.dataset.id,u();return}if(r==="filtre"){s.filtre=n.dataset.f,await v();return}if(r==="statut"){const m=await h(),_=(c=(o=a.target.closest(".adm-sig"))==null?void 0:o.querySelector('[name="note"]'))==null?void 0:c.value,{error:p}=await m.rpc("admin_signalement_maj",{p_id:Number(n.dataset.id),p_statut:n.dataset.s,p_note:_||null});s.message=p?A(p.message)?"Double authentification requise.":p.message:"Signalement mis à jour.",p&&A(p.message)&&(s.mfa.etat="a_verifier"),await v();return}s.occupe=!0;try{r==="mfa-activer"?await M():r==="assistant"&&await w("admin_assistant",{p_actif:n.dataset.val==="true"},()=>"Assistant mis à jour.")}catch(m){s.message=String((m==null?void 0:m.message)||m).slice(0,140)}s.occupe=!1,u()}),e.addEventListener("submit",async a=>{const n=a.target.closest("[data-adm-form]");if(!n)return;a.preventDefault();const r=new FormData(n);try{if(n.dataset.admForm==="code")await I(r.get("code"));else if(n.dataset.admForm==="recherche"){s.recherche=String(r.get("q")||"").slice(0,80),await v();return}else if(n.dataset.admForm==="offre"){const o=r.get("jours")==="fin"?null:Number(r.get("jours"));await w("admin_offre_pro",{p_email:String(r.get("email")||""),p_jours:o},()=>`Pro offert (${o==null?"sans échéance":`${o} jours`}).`)}else n.dataset.admForm==="retire"&&await w("admin_retire_pro",{p_email:String(r.get("email")||"")},o=>`${o} abonnement(s) offert(s) retiré(s).`)}catch(o){s.message=String((o==null?void 0:o.message)||o).slice(0,140)}u()}))}const y=(e,t)=>`
  <div class="reg-entree info"><span class="reg-entree-txt"><b>${i(e)}</b></span><span class="reg-valeur">${i(t)}</span></div>`,L=(e,t,a="")=>`
  ${`<h2 class="reg-titre">${i(e)}</h2>`}<div class="reg-groupe">${t}</div>${a?`<p class="reg-note">${a}</p>`:""}`;function N(){const e=s.mfa;let t=y("Rôle","Administrateur");return e.etat==="ok"?t+=y("Double authentification","Vérifiée dans cette session"):e.enCours?t+=`
      <div class="adm-bloc">
        <p class="reg-note">Scanne ce code avec ton application d'authentification (Google Authenticator, 1Password, Authy…), puis entre le code à six chiffres qu'elle affiche.</p>
        ${e.enCours.qr?`<img class="adm-qr" src="${i(e.enCours.qr)}" alt="Code QR de la double authentification" />`:""}
        <p class="reg-note">Pas de caméra ? Clé à saisir : <b class="adm-cle">${i(e.enCours.secret)}</b></p>
        <form class="adm-form" data-adm-form="code">
          <input class="bs-name" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="123456" required />
          <button class="btn primaire" type="submit">Valider</button>
        </form>
      </div>`:e.etat==="a_verifier"?t+=`
      <div class="adm-bloc">
        <p class="reg-note">Entre le code à six chiffres de ton application d'authentification pour ouvrir l'administration.</p>
        <form class="adm-form" data-adm-form="code">
          <input class="bs-name" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="123456" required />
          <button class="btn primaire" type="submit">Valider</button>
        </form>
      </div>`:e.etat==="a_activer"?t+=`
      <div class="adm-bloc">
        <p class="reg-note">Sans double authentification, l'administration reste fermée : le serveur refuse toute action.</p>
        <button class="btn primaire" type="button" data-adm="mfa-activer">Activer la double authentification</button>
      </div>`:t+=y("Double authentification","Lecture…"),L("Sécurité",t)}const l=e=>String(e??0),O=e=>i(String(e||"?").trim().charAt(0).toUpperCase()||"?"),d=(e,t="")=>`<span class="adm-chip ${t}">${i(e)}</span>`,$=e=>`<p class="adm-vide">${i(e)}</p>`,f=(e,t,a="")=>`
  <section class="adm-carte">${e?`<h2>${i(e)}</h2>`:""}${t}${a?`<p class="adm-note">${a}</p>`:""}</section>`;function U(){const e=s.usage;if(!e)return"";const t=Math.max(1,...(e.inscriptions||[]).map(a=>a.n));return f("Inscriptions, 30 jours",`
      <div class="adm-barres" role="img" aria-label="Inscriptions par jour">${(e.inscriptions||[]).map(a=>`<i style="height:${Math.max(4,Math.round(100*a.n/t))}%" title="${i(a.jour)} : ${a.n}"></i>`).join("")||$("Aucune inscription.")}</div>`)+f("Activité",`
      <div class="adm-kv"><span>Connectés maintenant</span><b>${l(e.connectes_maintenant)}</b></div>
      <div class="adm-kv"><span>Actifs aujourd'hui</span><b>${l(e.actifs_1j)}</b></div>
      <div class="adm-kv"><span>Actifs sur 7 jours</span><b>${l(e.actifs_7j)}</b></div>
      <div class="adm-kv"><span>Actifs sur 30 jours</span><b>${l(e.actifs_30j)}</b></div>
      <div class="adm-kv"><span>Comptes</span><b>${l(e.comptes)}</b></div>`)+f("Appareils, 7 jours",`
      ${(e.plateformes||[]).map(a=>`<div class="adm-kv"><span>${i(a.plateforme||"?")}</span><b>${l(a.installations)}</b></div>`).join("")}
      ${(e.versions||[]).map(a=>`<div class="adm-kv"><span>Version ${i(a.version||"?")}</span><b>${l(a.installations)}</b></div>`).join("")}`)}function J(){var m;const e=s.tableau||{},t=s.usage||{},a=e.signalements||{},n=e.assistant||{},r=e.prix_dernier_jour?Math.floor((Date.now()-Date.parse(e.prix_dernier_jour))/864e5):null,o=q(),c=(_,p,P,k,D="")=>`
    <button class="adm-grande ${D}" type="button" data-adm="onglet" data-o="${_}">
      <span class="adm-grande-titre">${i(p)}</span>
      <b>${i(P)}</b>
      <small>${i(k)}</small>
    </button>`;return`<div class="adm-grandes">
    ${c("signalements","Signalements",l(a.nouveaux),a.nouveaux?"à traiter":"rien à traiter",a.nouveaux?"alerte":"")}
    ${c("comptes","Comptes",l(t.comptes??e.comptes),"inscrits")}
    ${c("usage","Utilisateurs",l(t.connectes_maintenant),`en ligne · ${l(t.actifs_7j)} actifs (7 j)`)}
    ${c("sante","Santé",r==null?"–":r<=1?"à jour":`${r} j`,"bugs et prix",r>1?"alerte":"")}
    ${c("assistant","Assistant",n.actif===!1?"Coupé":"Actif",`${l((m=e.assistant_jour)==null?void 0:m.questions)} question(s) aujourd'hui`,n.actif===!1?"alerte":"")}
    ${c("pro","Pro",l(e.abonnes_pro),"abonné(s) · offrir")}
    ${c("journal","Journal","","actions d'administration")}
    ${c("voir","Voir comme",o==="pro"?"Pro":o==="public"?"Public":"Admin","tester les autres vues")}
  </div>`}function B(){const e=s.tableau;if(!e)return"";const t=e.assistant||{},a=e.assistant_jour||{},n=t.actif!==!1;return f("Assistant",`
    <button class="adm-bascule" type="button" role="switch" aria-checked="${n}" data-adm="assistant" data-val="${!n}">
      <span><b>${n?"Actif":"Coupé"}</b><small>Coupe tout de suite, sans nouvelle version</small></span>
      <i aria-hidden="true"></i>
    </button>
    <p class="adm-note">${i(String(t.modele||"").replace("@cf/",""))} · ${l(a.questions)} question(s) aujourd'hui · ${l(a.neurons)} / ${i(t.plafond_global??"?")} neurons</p>`)}function G(){return s.tableau?`<section class="adm-carte">
    <form class="adm-form adm-colonne" data-adm-form="offre">
      <input class="bs-name" type="email" name="email" placeholder="adresse du compte" required autocomplete="off" />
      <select class="bs-name sig-select" name="jours">
        <option value="7">7 jours</option><option value="30" selected>30 jours</option><option value="90">90 jours</option>
        <option value="365">1 an</option><option value="fin">Sans échéance</option>
      </select>
      <button class="btn primaire" type="submit">Offrir le Pro</button>
    </form>
    <form class="adm-form" data-adm-form="retire">
      <input class="bs-name" type="email" name="email" placeholder="adresse du compte" required autocomplete="off" />
      <button class="btn" type="submit">Retirer</button>
    </form>
    <p class="adm-note">Chaque action est inscrite au journal d'audit.</p>
  </section>`:""}function Q(){const e=q(),t=(a,n)=>`<button class="adm-seg-btn ${e===a?"on":""}" type="button" data-adm="voir" data-v="${a}" aria-pressed="${e===a}">${i(n)}</button>`;return f("Voir l'appli comme…",`<div class="adm-seg">${t("","Admin")}${t("pro","Pro")}${t("public","Public")}</div>`,"Sans changer de compte. Se rétablit à la fermeture de l'appli.")}function z(){const e=s.comptes,t=((e==null?void 0:e.comptes)||[]).map(a=>`
    <article class="adm-ligne">
      <span class="adm-avatar" aria-hidden="true">${O(a.pseudo||a.email)}</span>
      <div class="adm-ligne-corps">
        <b>${i(a.pseudo||a.email||"(sans nom)")}</b>
        <small>${i(a.email||"")}</small>
        <div class="adm-chips">${a.admin?d("Admin","ball"):""}${a.pro?d("Pro","or"):""}${d(`${l(a.cartes)} cartes`)}${a.fournisseurs?d(a.fournisseurs):""}</div>
        <small>Inscrit ${i(b(a.cree))} · vu ${i(b(a.derniere_connexion))}</small>
      </div>
    </article>`).join("");return`
    <form class="adm-recherche" data-adm-form="recherche" role="search">
      <input class="bs-name" type="search" name="q" value="${i(s.recherche)}" placeholder="Chercher un e-mail ou un pseudo" maxlength="80" autocomplete="off" />
      <button class="btn primaire" type="submit">Chercher</button>
    </form>
    <p class="adm-note adm-total">${l(e==null?void 0:e.total)} compte(s) au total${s.recherche?` · filtre « ${i(s.recherche)} »`:""}</p>
    ${t?`<div class="adm-liste">${t}</div>`:$("Aucun compte.")}
    <p class="adm-note">Chaque consultation est inscrite au journal d'audit.</p>`}const j=[["nouveau","Nouveau","ball"],["en_cours","En cours","or"],["regle","Réglé",""],["ecarte","Écarté",""]];function H(){const e=`<div class="adm-filtres">${[["","Tous"],...j].map(([a,n])=>`<button class="adm-pilule ${s.filtre===a?"on":""}" type="button" data-adm="filtre" data-f="${a}" aria-pressed="${s.filtre===a}">${n}</button>`).join("")}</div>`,t=(s.signalements||[]).map(a=>{const n=j.find(o=>o[0]===a.statut)||j[0],r=String(s.ouvert)===String(a.id);return`
    <article class="adm-sig adm-ligne ${r?"ouvert":""}">
      <button class="adm-ligne-tete" type="button" data-adm="ouvre" data-id="${i(a.id)}" aria-expanded="${r}">
        <span class="adm-ligne-corps">
          <span class="adm-chips">${d(n[1],n[2])}${d(a.genre||"")}</span>
          <b class="adm-extrait">${i(a.texte)}</b>
          <small>${i(b(a.cree))} · ${i(a.plateforme||"")} ${i(a.version||"")}</small>
        </span>
      </button>
      ${r?`<div class="adm-detail">
        <p class="adm-texte">${i(a.texte)}</p>
        <small>${a.carte?`Carte : ${i(a.carte)}<br>`:""}${a.email?`Réponse à : ${i(a.email)}`:"Sans adresse de réponse"}</small>
        <input class="bs-name" name="note" value="${i(a.note||"")}" placeholder="Note interne" maxlength="300" />
        <div class="adm-actions">${j.map(([o,c])=>`<button class="btn ${a.statut===o?"primaire":""}" type="button" data-adm="statut" data-id="${i(a.id)}" data-s="${o}">${c}</button>`).join("")}</div>
      </div>`:""}
    </article>`}).join("");return e+(t?`<div class="adm-liste">${t}</div>`:$("Aucun signalement ici."))}function K(){const e=s.sante;if(!e)return"";const t=(e.bugs||[]).map(n=>`
    <article class="adm-ligne"><div class="adm-ligne-corps">
      <b class="adm-extrait">${i(n.message)}</b>
      <div class="adm-chips">${d(`${l(n.occurrences)} fois`,"ball")}${d(`${l(n.installations)} appareil(s)`)}${n.vue?d(n.vue):""}</div>
      <small>${i(n.versions||"")} · ${i(n.plateformes||"")} · dernier ${i(b(n.derniere_fois))}</small>
    </div></article>`).join(""),a=(e.sorties||[]).map(n=>`
    <div class="adm-kv"><span>${i(n.derniere_vue||"?")}</span><b>${l(n.sorties)} <small>· ${i(n.pct_sessions_moins_30s??"?")} % &lt; 30 s</small></b></div>`).join("");return f("Bugs",t?`<div class="adm-liste">${t}</div>`:$("Aucun bug relevé."))+f("Pages de sortie",a||$("Aucune donnée."))}function W(){const e=(s.journal||[]).map(t=>`
    <article class="adm-ligne"><div class="adm-ligne-corps">
      <b>${i(t.action)}</b>
      <small>${i(b(t.cree_le))} · ${i(t.qui||"")}</small>
      ${Object.keys(t.detail||{}).length?`<small class="adm-json">${i(JSON.stringify(t.detail))}</small>`:""}
    </div></article>`).join("");return(e?`<div class="adm-liste">${e}</div>`:$("Journal vide."))+`<p class="adm-note">En ajout seul : il ne se modifie ni ne s'efface.</p>`}function X(){return`<button class="adm-retour" type="button" data-adm="onglet" data-o="">
    <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Admin</span></button>`}function Y(){if(s.charge&&!(s.tableau||s.comptes||s.signalements||s.sante||s.journal))return'<p class="adm-vide">Chargement…</p>';switch(s.onglet){case"comptes":return z();case"signalements":return H();case"sante":return K();case"journal":return W();case"usage":return U();case"assistant":return B();case"pro":return G();case"voir":return Q();default:return J()}}function te(){const e=s.mfa.etat==="ok";return`
    <div class="adm ${s.charge?"charge":""}">
      ${V()&&!e?N():""}
      ${e&&s.onglet?X():""}
      ${s.message?`<p class="adm-message" role="status">${i(s.message)}</p>`:""}
      ${s.erreur?`<p class="adm-message erreur" role="alert">${i(s.erreur)}</p>`:""}
      ${e?`<div class="adm-corps">${Y()}</div>`:""}
      ${e?'<button class="adm-actualiser" type="button" data-adm="actualiser">Actualiser</button>':""}
    </div>`}function se(){return s.onglet?(s.onglet="",s.message="",v(),!0):!1}function ne(){Object.assign(s,{tableau:null,erreur:"",message:"",charge:!1,onglet:"",comptes:null,recherche:"",signalements:null,filtre:"nouveau",usage:null,sante:null,journal:null,ouvert:null,mfa:{etat:"inconnu",facteur:null,enCours:null}})}export{ae as branchePage,te as html,ne as oublie,v as ouvre,se as retour,ee as titre};
