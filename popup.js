const __ENV__="production",__DEBUG__=!1,__INTERNAL_FEATURES__=!1,phrasesList=document.getElementById("phrases-list"),saveBtn=document.getElementById("save-btn"),status=document.getElementById("status"),keys=["1","2","3","4","5","6","7","8","9","0"];async function init(){const e=(await chrome.storage.local.get(["phrases"])).phrases||{};phrasesList.innerHTML=keys.map((s,n)=>{const a=n+1,o=e[a]||"";return`
      <div class="phrase-row">
        <span class="phrase-key">${s}</span>
        <input
          type="text"
          class="phrase-input"
          data-slot="${a}"
          value="${escapeHtml(o)}"
          placeholder="Phrase for Alt+${s}..."
          maxlength="200"
        >
      </div>
    `}).join("")}async function savePhrases(){saveBtn.disabled=!0,saveBtn.textContent="Saving...";const t={};document.querySelectorAll(".phrase-input").forEach(e=>{const s=parseInt(e.dataset.slot),n=e.value.trim();n&&(t[s]=n)}),await chrome.storage.local.set({phrases:t}),saveBtn.disabled=!1,saveBtn.textContent="Save Phrases",status.textContent="Saved!",setTimeout(()=>{status.textContent=""},2e3)}function escapeHtml(t){const e=document.createElement("div");return e.textContent=t,e.innerHTML}saveBtn.addEventListener("click",savePhrases),document.addEventListener("keydown",t=>{t.key==="Enter"&&t.target.classList.contains("phrase-input")&&savePhrases()}),init();
