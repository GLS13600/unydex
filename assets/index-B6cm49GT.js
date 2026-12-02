const e=["proModStock","proModMarge","proModAnnonces","proModClients","proModComptoir"];function s(o,r,p){return`
    <p class="sig-intro">${r(o("proIntro"))}</p>
    <div class="reg-groupe">
      ${e.map(n=>`
        <div class="reg-entree info pro-module">
          <span class="reg-entree-txt"><b>${r(o(n))}</b><small>${r(o(`${n}Sous`))}</small></span>
          <span class="reg-valeur">${r(o("proBientot"))}</span>
        </div>`).join("")}
    </div>
    <p class="reg-note">${r(o(p==="admin"?"proNoteAdmin":"proNotePro"))}</p>`}export{e as MODULES,s as html};
