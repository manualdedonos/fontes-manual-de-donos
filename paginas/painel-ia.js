/* Painel conversacional IA de Donos (aba da Waid). Gerado de painel-ia/index.html por painel-ia/waid/gerar.py, não editar à mão.
   A resposta vem da função ia-donos-painel (Supabase), que confere o membro na Waid e chama o fluxo do n8n.
   Uso na Waid: <div class="mdd-painel-raiz"></div> + carregador apontando para este arquivo por SHA fixo. */
(function(){
var SCRIPT = document.currentScript && document.currentScript.src || "";
var ASSETS = SCRIPT.replace(/painel-ia\.js(\?.*)?$/, "painel-ia/");
function cookie(n){ var m = document.cookie.match(new RegExp("(?:^|; )" + n + "=([^;]*)")); return m ? decodeURIComponent(m[1]) : ""; }
var CSS = ".mdd-painel{--creme:#FFFBF5;--papel:#FFFEFB;--vinho:#39080C;--coral:#F6453D;--coral-claro:#FBE4E1;--salmao:#FD4434;--tinta:#141414;--cinza:#8A8580;--borda:#DDD8D1}\n.mdd-painel,.mdd-painel *,.mdd-painel *::before,.mdd-painel *::after{box-sizing:border-box}\n.mdd-painel :where(p,div,span,a,b,strong,em,figure,button,form,textarea){margin:0;letter-spacing:normal;text-transform:none}\n.mdd-painel .ola .perg{font-weight:400!important}\n\n/* Painel conversacional IA de Donos \u2014 prot\u00f3tipo local (18/12). Tudo dentro de .mdd-painel para poder ir para uma aba da Waid sem vazar estilo. */\n.mdd-painel{font-family:Inter,\"Acumin Variable\",system-ui,sans-serif;color:var(--tinta);max-width:1560px;margin:0 auto;padding:56px 24px 24px;display:flex;flex-direction:column;background:var(--creme);border-radius:24px}\n.mdd-painel .ola{text-align:center;transition:all .35s ease}\n.mdd-painel .ola .saud{font-family:\"Instrument Serif\",Georgia,serif;font-size:44px;line-height:1.05;color:#8C8782;margin:0}\n.mdd-painel .ola .perg{font-family:\"Instrument Serif\",Georgia,serif;font-size:48px;line-height:1.1;color:var(--tinta);margin:4px 0 0;letter-spacing:-.01em}\n.mdd-painel .conversa{flex:1;display:none;flex-direction:column;gap:18px;max-width:820px;width:100%;margin:0 auto;padding:8px 0 40px}\n.mdd-painel.ativo .ola{display:none}\n.mdd-painel.ativo .conversa{display:flex}\n.mdd-painel .msg{line-height:1.6;font-size:16px;white-space:pre-wrap;word-wrap:break-word}\n.mdd-painel .msg.eu{align-self:flex-end;background:var(--vinho);color:#FCF4E1;padding:12px 18px;border-radius:20px 20px 6px 20px;max-width:80%}\n.mdd-painel .msg.ia{align-self:flex-start;max-width:100%;padding:2px 4px}\n.mdd-painel .msg.ia .autor{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--coral);margin-bottom:6px}\n.mdd-painel .msg.ia .autor svg{width:15px;height:15px;flex:0 0 auto;fill:var(--salmao)}\n.mdd-painel .msg.ia strong{font-weight:600}\n.mdd-painel .digitando{display:inline-flex;gap:4px}\n.mdd-painel .digitando span{width:7px;height:7px;border-radius:50%;background:var(--coral);opacity:.3;animation:mddPisca 1.2s infinite}\n.mdd-painel .digitando span:nth-child(2){animation-delay:.2s}.mdd-painel .digitando span:nth-child(3){animation-delay:.4s}\n@keyframes mddPisca{40%{opacity:1}}\n.mdd-painel .caixa{margin:28px auto 0;width:100%;max-width:1560px;background:var(--papel);border:1.5px solid var(--borda);border-radius:26px;padding:22px 24px 18px 48px;box-shadow:0 4px 14px rgba(0,0,0,.04);transition:border-color .2s}\n.mdd-painel .caixa:focus-within{border-color:#C9C2B8}\n.mdd-painel.ativo .caixa{position:sticky;bottom:16px;max-width:820px;margin-top:0;padding-left:24px;box-shadow:0 4px 14px rgba(0,0,0,.05),0 20px 0 4px var(--creme)}\n.mdd-painel .msg{scroll-margin-bottom:230px}\n.mdd-painel .msg.ia a{color:var(--vinho);font-weight:600;text-decoration:underline;text-decoration-color:var(--salmao);text-underline-offset:3px}\n.mdd-painel .mdd-cards{display:flex;flex-wrap:wrap;gap:14px;margin:8px 0 18px;white-space:normal}\n.mdd-painel .msg.ia a.mdd-card{display:flex;flex-direction:column;width:250px;max-width:100%;background:#fff;border:1px solid var(--borda);border-radius:16px;overflow:hidden;text-decoration:none;color:var(--tinta);font-weight:400;box-shadow:0 2px 10px rgba(57,8,12,.05);transition:transform .15s,box-shadow .15s,border-color .15s}\n.mdd-painel .msg.ia a.mdd-card:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(57,8,12,.12);border-color:var(--salmao);color:var(--tinta)}\n.mdd-painel .mdd-card .capa{aspect-ratio:16/9;background:linear-gradient(120deg,#FD4434,#39080C);background-size:cover;background-position:center}\n.mdd-painel .mdd-card .info{padding:12px 14px 14px;display:flex;flex-direction:column;gap:8px}\n.mdd-painel .mdd-card .rotulo{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--salmao)}\n.mdd-painel .mdd-card .titulo{font-size:14px;line-height:1.35;font-weight:600;color:var(--tinta)}\n.mdd-painel .mdd-card .abrir{font-size:13px;font-weight:600;color:var(--vinho)}\n@media (max-width:767px){.mdd-painel .msg.ia a.mdd-card{width:100%}}\n.mdd-painel .msg.ia a:hover{color:var(--salmao)}\n.mdd-painel textarea{width:100%;border:0;outline:0;resize:none;background:transparent;font:inherit;font-size:20px;line-height:1.45;color:var(--tinta);min-height:58px;max-height:240px}\n.mdd-painel.ativo textarea{font-size:17px;min-height:28px}\n.mdd-painel textarea::placeholder{color:#8F8A84}\n.mdd-painel .rodape{display:flex;align-items:center;justify-content:space-between;margin-top:6px}\n.mdd-painel .dica{font-size:15px;color:#7D7873}\n.mdd-painel .acoes{display:flex;align-items:center;gap:10px;margin-left:auto}\n.mdd-painel .nova{display:none;border:1px solid var(--borda);background:transparent;color:#5d5852;border-radius:999px;padding:8px 14px;font:inherit;font-size:13px;cursor:pointer}\n.mdd-painel.ativo .nova{display:inline-block}\n.mdd-painel .enviar{width:56px;height:56px;border-radius:50%;border:0;background:var(--coral-claro);color:#7A6F6A;display:grid;place-items:center;cursor:not-allowed;transition:background .2s,color .2s,transform .1s}\n.mdd-painel .enviar.pronto{background:var(--coral);color:#fff;cursor:pointer}\n.mdd-painel .enviar.pronto:active{transform:scale(.94)}\n.mdd-painel .enviar svg{width:24px;height:24px}\n.mdd-painel.ativo .enviar{width:44px;height:44px}\n@media (max-width:767px){\n  .mdd-painel{padding:32px 16px 16px}\n  .mdd-painel .ola .saud{font-size:32px}.mdd-painel .ola .perg{font-size:34px}\n  .mdd-painel .caixa{padding:16px 16px 14px 20px;border-radius:22px}\n  .mdd-painel textarea{font-size:17px}\n  .mdd-painel .dica{display:none}\n  .mdd-painel .enviar{width:46px;height:46px}\n  .mdd-painel .msg.eu{max-width:90%}\n}\n\n/* 18/12 \u00b7 pensando (asterisco girando + frases), digita\u00e7\u00e3o, imagem do framework, cards compactos */\n.mdd-painel .pensando{display:inline-flex;align-items:center;gap:12px;color:#7D7873;font-size:15px}\n.mdd-painel .pensando svg{width:22px;height:22px;fill:var(--salmao);animation:mddGira 1.6s cubic-bezier(.6,.1,.4,.9) infinite}\n.mdd-painel .pensando .frase{animation:mddSurge .45s ease both}\n@keyframes mddGira{0%{transform:rotate(0) scale(.9)}50%{transform:rotate(180deg) scale(1.08)}100%{transform:rotate(360deg) scale(.9)}}\n@keyframes mddSurge{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n.mdd-painel .cursor{display:inline-block;width:8px;height:1.05em;margin-left:2px;vertical-align:-2px;background:var(--salmao);border-radius:2px;animation:mddPiscaC 1s steps(2) infinite}\n@keyframes mddPiscaC{50%{opacity:0}}\n.mdd-painel .mdd-fw{display:block;margin:10px 0 18px;white-space:normal;animation:mddSurge .5s ease both}\n.mdd-painel .mdd-fw button{all:unset;cursor:zoom-in;display:block;width:100%;max-width:760px;background:#fff;border:1px solid var(--borda);border-radius:16px;overflow:hidden;box-shadow:0 2px 12px rgba(57,8,12,.06);transition:box-shadow .15s,border-color .15s}\n.mdd-painel .mdd-fw button:hover{border-color:var(--salmao);box-shadow:0 10px 24px rgba(57,8,12,.12)}\n.mdd-painel .mdd-fw img{display:block;width:100%;height:auto}\n.mdd-painel .mdd-fw .leg{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:10px 14px;font-size:13px;color:#5d5852;border-top:1px solid #efe9e1}\n.mdd-painel .mdd-fw .leg b{color:var(--tinta);font-weight:600}\n.mdd-painel .mdd-fw .leg a{white-space:nowrap}\n.mdd-painel .mdd-cards{animation:mddSurge .5s ease both}\n.mdd-painel .msg.ia a.mdd-card{flex-direction:row;align-items:stretch;width:360px}\n.mdd-painel .mdd-card .capa{aspect-ratio:16/9;width:152px;flex:0 0 152px;align-self:center;margin:8px 0 8px 8px;border-radius:10px;background-size:cover}\n.mdd-painel .mdd-card .info{padding:10px 12px;gap:4px;justify-content:center}\n.mdd-painel .mdd-card .titulo{font-size:13.5px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n.mdd-zoom{position:fixed;inset:0;z-index:9999;background:rgba(20,8,9,.82);display:flex;align-items:center;justify-content:center;padding:24px;cursor:zoom-out;animation:mddSurge .25s ease both}\n.mdd-zoom img{max-width:min(1400px,100%);max-height:100%;border-radius:12px;background:#fff;box-shadow:0 20px 60px rgba(0,0,0,.4)}\n@media (max-width:767px){.mdd-painel .msg.ia a.mdd-card{width:100%}.mdd-painel .mdd-fw .leg{flex-direction:column;align-items:flex-start}}\n@media (prefers-reduced-motion:reduce){.mdd-painel .pensando svg,.mdd-painel .cursor{animation:none}}\n\n.mdd-painel .msg.ia a.mdd-sup{display:flex;align-items:center;gap:14px;max-width:420px;margin:8px 0 16px;padding:14px 16px;border-radius:16px;background:var(--vinho);color:#FCF4E1;text-decoration:none;font-weight:400;white-space:normal;box-shadow:0 6px 18px rgba(57,8,12,.18);transition:transform .15s,box-shadow .15s;animation:mddSurge .5s ease both}\n.mdd-painel .msg.ia a.mdd-sup:hover{transform:translateY(-2px);box-shadow:0 12px 26px rgba(57,8,12,.25);color:#FCF4E1}\n.mdd-painel .mdd-sup .ico{flex:0 0 46px;height:46px;border-radius:50%;background:#25D366;display:grid;place-items:center}\n.mdd-painel .mdd-sup .ico svg{width:26px;height:26px;fill:#fff}\n.mdd-painel .mdd-sup .txt{display:flex;flex-direction:column;gap:2px;flex:1}\n.mdd-painel .mdd-sup .rot{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#FD8A82}\n.mdd-painel .mdd-sup .nome{font-size:15px;font-weight:600;color:#fff}\n.mdd-painel .mdd-sup .num{font-size:13px;color:rgba(252,244,225,.75)}\n.mdd-painel .mdd-sup .cta{font-size:13px;font-weight:600;background:var(--salmao);color:#fff;border-radius:999px;padding:8px 14px;white-space:nowrap}\n@media (max-width:767px){.mdd-painel .mdd-sup .cta{display:none}}\n\n.mdd-painel .msg.ia a.mdd-ia{display:flex;gap:14px;max-width:560px;margin:8px 0 16px;padding:16px;border-radius:16px;background:linear-gradient(135deg,#FFF4F1,#FFFFFF);border:1px solid #F6C9C3;color:var(--tinta);text-decoration:none;font-weight:400;white-space:normal;box-shadow:0 2px 12px rgba(253,68,52,.08);transition:transform .15s,box-shadow .15s,border-color .15s;animation:mddSurge .5s ease both}\n.mdd-painel .msg.ia a.mdd-ia:hover{transform:translateY(-2px);border-color:var(--salmao);box-shadow:0 12px 26px rgba(253,68,52,.16);color:var(--tinta)}\n.mdd-painel .mdd-ia .ico{flex:0 0 44px;height:44px;border-radius:12px;background:var(--salmao);display:grid;place-items:center}\n.mdd-painel .mdd-ia .ico svg{width:22px;height:22px;fill:#fff}\n.mdd-painel .mdd-ia .txt{display:flex;flex-direction:column;gap:4px}\n.mdd-painel .mdd-ia .rot{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--salmao)}\n.mdd-painel .mdd-ia .nome{font-size:15.5px;font-weight:700;color:var(--vinho)}\n.mdd-painel .mdd-ia .para{font-size:14px;line-height:1.45;color:#3a3532}\n.mdd-painel .mdd-ia .peca{font-size:13px;line-height:1.45;color:#6b6460;background:#fff;border:1px dashed #F0C2BC;border-radius:10px;padding:7px 10px;margin-top:4px}\n.mdd-painel .mdd-ia .abrir{font-size:13px;font-weight:600;color:var(--vinho);margin-top:4px}\n.mdd-painel .msg.ia .mdd-cards,.mdd-painel .msg.ia a.mdd-ia,.mdd-painel .msg.ia a.mdd-sup{margin-bottom:24px}\n.mdd-painel .msg.ia .mdd-fw{margin-bottom:24px}\n";
var HTML = "<div class=\"mdd-painel\" id=\"mddPainel\">\n  <div class=\"ola\">\n    <p class=\"saud\" id=\"mddSaud\">Ol\u00e1.</p>\n    <div class=\"perg\" role=\"heading\" aria-level=\"2\">O que est\u00e1 travando seu neg\u00f3cio agora?</div>\n  </div>\n  <div class=\"conversa\" id=\"mddConversa\" aria-live=\"polite\"></div>\n  <form class=\"caixa\" id=\"mddForm\">\n    <textarea id=\"mddTexto\" rows=\"2\" placeholder=\"Conta do seu jeito, como falaria com um s\u00f3cio...\" aria-label=\"Sua mensagem\"></textarea>\n    <div class=\"rodape\">\n      <span class=\"dica\">Enter envia \u00b7 Shift + Enter quebra a linha</span>\n      <div class=\"acoes\">\n        <button type=\"button\" class=\"nova\" id=\"mddNova\">Nova conversa</button>\n        <button type=\"submit\" class=\"enviar\" id=\"mddEnviar\" aria-label=\"Enviar\">\n          <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 19V5M5 12l7-7 7 7\"/></svg>\n        </button>\n      </div>\n    </div>\n  </form>\n</div>";
if (!document.getElementById("mdd-painel-fontes")) { var l = document.createElement("link"); l.id = "mdd-painel-fontes"; l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Instrument+Serif&display=swap"; document.head.appendChild(l); }
if (!document.getElementById("mdd-painel-css")) { var st = document.createElement("style"); st.id = "mdd-painel-css"; st.textContent = CSS; document.head.appendChild(st); }
window.mddPainelMontar = function(ROOT){
  if (!ROOT || ROOT.getAttribute("data-montado")) return; ROOT.setAttribute("data-montado", "1");
  ROOT.innerHTML = HTML;

  /* Onde a resposta é buscada. Hoje: servidor local (simulado). Quando a inteligência estiver pronta, só troca este endereço. */
  var API = "https://bzbrunxmltnzwwhzxkfo.supabase.co/functions/v1/ia-donos-painel";
  var raiz = ROOT.querySelector("#mddPainel"), conv = ROOT.querySelector("#mddConversa"),
      form = ROOT.querySelector("#mddForm"), txt = ROOT.querySelector("#mddTexto"),
      btn = ROOT.querySelector("#mddEnviar"), nova = ROOT.querySelector("#mddNova");
  var historico = [], ocupado = false;

  // Saudação: "Bom dia/Boa tarde/Boa noite, <nome>." — nome vem de ?nome= no localhost; na Waid virá do perfil.
  var h = new Date().getHours(), per = h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
  var nome = (function(){ try { var u = JSON.parse(cookie("user") || "{}"); return String(u.nm_name || ""); } catch(e) { return ""; } })().trim().split(/\s+/)[0];
  ROOT.querySelector("#mddSaud").textContent = per + (nome ? ", " + nome : "") + ".";

  function ajusta(){ txt.style.height = "auto"; txt.style.height = Math.min(txt.scrollHeight, 240) + "px";
    btn.classList.toggle("pronto", !!txt.value.trim() && !ocupado); }
  txt.addEventListener("input", ajusta);
  txt.addEventListener("keydown", function(e){ if (e.key === "Enter" && !e.shiftKey && !e.isComposing){ e.preventDefault(); form.requestSubmit(); } });

  function esc(s){ return s.replace(/[&<>]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]; }); }
  // Links: só [texto](https://plataforma.manualdedonos.com.br/...) vira link; qualquer outro endereço fica como texto.
  var LINK_OK = /^https:\/\/plataforma\.manualdedonos\.com\.br\/[^\s"'<>()]*$/;
  // Capas dos manuais (slug da aula → imagem), servidas pelo próprio painel.
  var CAPAS = {};
  fetch(ASSETS + "capas.json").then(function(r){ return r.ok ? r.json() : {}; }).then(function(j){ CAPAS = j || {}; }).catch(function(){});
  var CARD = /^\s*(?:[-•]\s*)?\[([^\n]{1,200}?)\]\((https:\/\/plataforma\.manualdedonos\.com\.br\/m\/lessons\/([a-z0-9-]{1,200})[^\s)]{0,200})\)\s*$/;
  function linha(s){
    return esc(s)
      .replace(/\[([^\n]{1,200}?)\]\((https:[^\s)]{1,400})\)/g, function(m, t, u){ var url = u.replace(/&amp;/g, "&"); return LINK_OK.test(url) ? '<a href="' + url.replace(/"/g, "%22") + '" target="_blank" rel="noopener">' + t + '</a>' : t; })
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|\s)_(.+?)_(?=\s|$)/g, "$1<em>$2</em>");
  }
  function card(titulo, url, slug){
    var c = CAPAS[slug], img = c && /^https:\/\/files\.curseduca\.com\//.test(c) ? ' style="background-image:url(\'' + c.replace(/'/g, "%27") + '\')"' : "";
    return '<a class="mdd-card" href="' + url.replace(/"/g, "%22") + '" target="_blank" rel="noopener"><span class="capa"' + img + '></span><span class="info"><span class="rotulo">Manual de Donos</span><span class="titulo">' + esc(titulo) + '</span><span class="abrir">Abrir manual →</span></span></a>';
  }
  // Imagens de framework (id → imagem e manual de origem), servidas pelo próprio painel.
  // O que já apareceu nesta conversa: imagem de framework e manual aparecem no máximo 1 vez (trava extra além do prompt).
  var vistos = {};
  function novo(chave){ if (vistos[chave]) return false; vistos[chave] = 1; return true; }
  // Suporte: a IA escreve [texto](suporte:maria) e a tela monta o card com o WhatsApp fixo da Maria (a IA nunca escreve número nem link).
  var SUPORTE = { maria: { nome: "Maria, a IA de suporte do Manual", numero: "+55 21 93624-0056", url: "https://wa.me/5521936240056?text=" + encodeURIComponent("Oi, Maria! Vim pela IA de Donos e preciso de ajuda.") } };
  var SUP_TAG = /^\s*(?:[-•]\s*)?\[([^\]\n]{1,120})\]\(suporte:([a-z]{1,20})\)\s*$/;
  var WPP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';
  function suporte(id){
    var c = SUPORTE[id]; if (!c) return "";
    return '<a class="mdd-sup" href="' + c.url + '" target="_blank" rel="noopener"><span class="ico">' + WPP + '</span><span class="txt"><span class="rot">Suporte no WhatsApp</span><span class="nome">' + esc(c.nome) + '</span><span class="num">' + esc(c.numero) + '</span></span><span class="cta">Chamar a Maria →</span></a>';
  }
  // IAs do Sistema de Donos: a IA escreve [Nome](ia:id) e a tela monta o card com os dados do catálogo e o link fixo das IAs prontas.
  var IAS = {}, IAS_URL = "https://plataforma.manualdedonos.com.br/m/courses?showcase=7";
  fetch(ASSETS + "ias.json").then(function(r){ return r.ok ? r.json() : {}; }).then(function(j){ IAS = j || {}; }).catch(function(){});
  var IA_TAG = /^\s*(?:[-•]\s*)?\[([^\]\n]{1,120})\]\(ia:([a-z0-9-]{1,80})\)\s*$/;
  function iaCard(id){
    var a = IAS[id]; if (!a) return "";
    var alvo = IAS_URL + "&ia=" + encodeURIComponent(id) + "#ia-" + encodeURIComponent(id); // a página das IAs prontas rola até este card e destaca (depois da mudança no snippet)
    return '<a class="mdd-ia" href="' + alvo + '" target="_blank" rel="noopener"><span class="ico">' + ASTERISCO + '</span><span class="txt"><span class="rot">IA do Sistema de Donos</span><span class="nome">' + esc(a.nome) + '</span><span class="para">' + esc(a.paraQue || "") + (a.onde ? " Funciona no " + esc(a.onde) + "." : "") + '</span>' + (a.exemplo ? '<span class="peca">Peça assim · “' + esc(a.exemplo) + '”</span>' : "") + '<span class="abrir">Abrir nas IAs prontas →</span></span></a>';
  }
  var FW = {};
  fetch(ASSETS + "frameworks/frameworks.json").then(function(r){ return r.ok ? r.json() : {}; }).then(function(j){ FW = j || {}; }).catch(function(){});
  var FW_TAG = /^\s*!\[([^\]\n]{1,120})\]\(framework:([a-z0-9-]{1,80})\)\s*$/;
  function framework(id){
    var f = FW[id]; if (!f || !/^\/frameworks\/[a-z0-9-]+\.(png|jpg)$/.test(f.imagem)) return "";
    var sl = (f.link || "").match(/\/m\/lessons\/([a-z0-9-]+)/); if (sl) vistos["m:" + sl[1]] = 1; // a imagem já leva ao manual, então o card dele não repete
    var link = LINK_OK.test(f.link || "") ? ' · <a href="' + f.link.replace(/"/g, "%22") + '" target="_blank" rel="noopener">Abrir manual →</a>' : "";
    return '<figure class="mdd-fw"><button type="button" data-zoom="' + ASSETS + f.imagem.slice(1) + '" aria-label="Ampliar imagem"><img src="' + ASSETS + f.imagem.slice(1) + '" alt="' + esc(f.legenda || "") + '" loading="lazy"><span class="leg"><span><b>' + esc(f.legenda || "") + '</b> · do manual ' + esc(f.manual || "") + '</span></span></button><span class="leg" style="border:0;padding:6px 2px 0">' + link.replace(/^ · /, "") + '</span></figure>';
  }
  function formata(s){
    var out = [], cards = [];
    function solta(){ if (cards.length){ out.push('<div class="mdd-cards">' + cards.join("") + "</div>"); cards = []; } }
    s.split("\n").forEach(function(l){
      var ia = l.match(IA_TAG);
      if (ia) { var hi = novo("ia:" + ia[2]) ? iaCard(ia[2]) : ""; if (hi) { solta(); out.push(hi); } return; }
      var sp = l.match(SUP_TAG);
      if (sp) { var hs = suporte(sp[2]); if (hs) { solta(); out.push(hs); } return; }
      var f = l.match(FW_TAG);
      if (f) { var html = novo("fw:" + f[2]) ? framework(f[2]) : ""; if (html) { solta(); out.push(html); } return; }
      var m = l.match(CARD);
      if (m && LINK_OK.test(m[2])) { if (novo("m:" + m[3])) cards.push(card(m[1], m[2], m[3])); return; }
      if (cards.length && !l.trim()) return;
      solta(); out.push(linha(l));
    });
    solta();
    // junta linhas vazias e tira as que encostam em card, imagem ou bloco
    var html = out.join("\n").replace(/\n{3,}/g, "\n\n");
    return html.replace(/\n+(<(?:div|figure|a) class="mdd-)/g, "$1").replace(/(<\/(?:div|figure)>|<\/a>)\n+/g, "$1").replace(/^\n+/, "");
  }
  // Durante a digitação: esconde a linha incompleta de link/imagem e o ** sem par, para não piscar texto cru.
  function parcial(s){
    var i = s.lastIndexOf("\n"), ult = s.slice(i + 1);
    if (/^\s*(?:[-•]\s*)?!?\[/.test(ult)) s = s.slice(0, i + 1);
    if ((s.match(/\*\*/g) || []).length % 2) s = s.slice(0, s.lastIndexOf("**"));
    return s;
  }

  // Zoom da imagem do framework.
  conv.addEventListener("click", function(e){
    var b = e.target.closest && e.target.closest("button[data-zoom]"); if (!b) return;
    var z = document.createElement("div"); z.className = "mdd-zoom"; z.innerHTML = '<img src="' + b.getAttribute("data-zoom") + '" alt="">';
    z.addEventListener("click", function(){ z.remove(); }); document.body.appendChild(z);
  });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") { var z = document.querySelector(".mdd-zoom"); if (z) z.remove(); } });

  // Rolagem: acompanha o texto enquanto a pessoa estiver no fim da conversa; se ela subir para reler, não puxa de volta.
  // Na Waid quem rola é uma caixa da página (não a janela): acha o primeiro pai que rola.
  function rolador(){ var e = raiz.parentElement; while (e && e !== document.body) { var s = getComputedStyle(e); if (/(auto|scroll)/.test(s.overflowY) && e.scrollHeight > e.clientHeight) return e; e = e.parentElement; } return null; }
  var seguindo = true;
  document.addEventListener("scroll", function(ev){ var r = rolador(); var alvo = r || document.scrollingElement; if (ev.target !== alvo && ev.target !== document) return;
    seguindo = r ? (r.scrollTop + r.clientHeight >= r.scrollHeight - 160) : ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 160); }, {passive:true, capture:true});
  function acompanha(){ if (!seguindo) return; var r = rolador(); if (r) r.scrollTop = r.scrollHeight; else window.scrollTo(0, document.documentElement.scrollHeight); }

  var SEM_ANIMACAO = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ASTERISCO = '<svg viewBox="0 0 78 80" aria-hidden="true"><path d="M48.9 41.37L78 52.18L69 67.83L45.13 47.92C44.09 47.05 42.54 47.95 42.77 49.29L48 80L30.01 80L35.24 49.29C35.46 47.95 33.91 47.06 32.87 47.92L9 67.83L0 52.18L29.1 41.37C30.37 40.9 30.37 39.1 29.1 38.63L0 27.83L9 12.18L32.87 32.08C33.91 32.95 35.46 32.05 35.24 30.71L30.01 0L48 0L42.77 30.71C42.54 32.05 44.09 32.95 45.13 32.08L69 12.18L78 27.83L48.9 38.63C47.63 39.1 47.63 40.9 48.9 41.37Z"/></svg>';
  var FRASES_1 = ["Lendo o que você contou…", "Buscando no Manual de Donos…", "Escolhendo o melhor caminho…"];
  var FRASES_N = ["Entendendo o seu negócio…", "Cruzando com os frameworks do Manual…", "Montando o seu plano de 7 dias…", "Separando os manuais certos…", "Revisando antes de te mandar…"];
  function pensando(corpo, primeira){
    var frases = primeira ? FRASES_1 : FRASES_N, i = 0;
    corpo.innerHTML = '<span class="pensando">' + ASTERISCO + '<span class="frase">' + frases[0] + '</span></span>';
    var t = setInterval(function(){ i = Math.min(i + 1, frases.length - 1); var f = corpo.querySelector(".frase"); if (f) { f.textContent = frases[i]; f.style.animation = "none"; void f.offsetWidth; f.style.animation = ""; } }, 2600);
    return function(){ clearInterval(t); };
  }
  // Digitação: revela o texto aos poucos, só ACRESCENTANDO na tela (linha pronta não é redesenhada,
  // então imagem e card aparecem uma vez e não piscam). Respostas longas andam mais rápido.
  function digita(corpo, texto){
    return new Promise(function(fim){
      if (SEM_ANIMACAO) { corpo.innerHTML = formata(texto); acompanha(); return fim(); }
      corpo.innerHTML = "";
      var vivo = document.createElement("span"), linhas = texto.split("\n"), feitas = 0, ultimoCards = null, anteriorVazia = false;
      corpo.appendChild(vivo);
      function poe(html){ var t = document.createElement("template"); t.innerHTML = html; var n = t.content.firstChild; corpo.insertBefore(t.content, vivo); return n; }
      var vazias = 0, temTexto = false;
      function poeTexto(l){ if (vazias && temTexto) poe("<span>\n</span>"); vazias = 0; temTexto = true; poe('<span>' + linha(l) + "\n</span>"); }
      function bloco(html){ vazias = 0; temTexto = false; if (html) poe(html); }
      function fecha(l){
        if (!l.trim()) { vazias++; return; }
        var ia = l.match(IA_TAG); if (ia) { bloco(novo("ia:" + ia[2]) ? iaCard(ia[2]) : ""); ultimoCards = null; return; }
        var sp = l.match(SUP_TAG); if (sp) { bloco(suporte(sp[2])); ultimoCards = null; return; }
        var f = l.match(FW_TAG), m = l.match(CARD);
        if (f) { bloco(novo("fw:" + f[2]) ? framework(f[2]) : ""); ultimoCards = null; return; }
        if (m && LINK_OK.test(m[2])) { if (!novo("m:" + m[3])) { vazias = 0; return; } if (!ultimoCards) { bloco(""); ultimoCards = poe('<div class="mdd-cards"></div>'); } var t = document.createElement("template"); t.innerHTML = card(m[1], m[2], m[3]); ultimoCards.appendChild(t.content); return; }
        ultimoCards = null; poeTexto(l);
      }
      var n = 0, passo = Math.max(2, Math.round(texto.length / 360));
      (function quadro(){
        n = Math.min(texto.length, n + passo + (Math.random() < .3 ? 2 : 0));
        var ate = texto.slice(0, n), completas = ate.split("\n").length - 1;
        while (feitas < completas) fecha(linhas[feitas++]);
        var atual = n < texto.length ? ate.slice(ate.lastIndexOf("\n") + 1) : (feitas < linhas.length ? linhas[feitas] : "");
        if (n >= texto.length && feitas < linhas.length) { fecha(linhas[feitas++]); atual = ""; }
        vivo.innerHTML = (/^\s*(?:[-•]\s*)?!?\[/.test(atual) ? "" : linha(parcial(atual))) + (n < texto.length ? '<span class="cursor"></span>' : "");
        acompanha();
        if (n < texto.length) setTimeout(quadro, 16); else { vivo.remove(); fim(); } // setTimeout e não requestAnimationFrame: segue escrevendo mesmo com a aba em segundo plano
      })();
    });
  }

  function bolha(quem, conteudo){
    var d = document.createElement("div"); d.className = "msg " + quem;
    if (quem === "ia") d.innerHTML = '<div class="autor"><svg viewBox="0 0 78 80" aria-hidden="true"><path d="M48.9 41.37L78 52.18L69 67.83L45.13 47.92C44.09 47.05 42.54 47.95 42.77 49.29L48 80L30.01 80L35.24 49.29C35.46 47.95 33.91 47.06 32.87 47.92L9 67.83L0 52.18L29.1 41.37C30.37 40.9 30.37 39.1 29.1 38.63L0 27.83L9 12.18L32.87 32.08C33.91 32.95 35.46 32.05 35.24 30.71L30.01 0L48 0L42.77 30.71C42.54 32.05 44.09 32.95 45.13 32.08L69 12.18L78 27.83L48.9 38.63C47.63 39.1 47.63 40.9 48.9 41.37Z"/></svg>IA de Donos</div><div class="corpo"></div>';
    else d.textContent = conteudo;
    conv.appendChild(d); seguindo = true; acompanha(); return d;
  }

  form.addEventListener("submit", async function(e){
    e.preventDefault();
    var t = txt.value.trim(); if (!t || ocupado) return;
    ocupado = true; raiz.classList.add("ativo");
    bolha("eu", t); historico.push({role:"user", content:t});
    txt.value = ""; ajusta();
    var ia = bolha("ia"), corpo = ia.querySelector(".corpo");
    var para = pensando(corpo, historico.length === 1), inicio = Date.now();
    var resposta = "";
    try {
      var r = await fetch(API, {method:"POST", headers:{"content-type":"application/json"}, body:JSON.stringify({messages:historico, t:cookie("access_token"), k:cookie("api_key")})});
      if (!r.ok || !r.body) { var aviso = r.status >= 400 && r.status < 500 ? await r.text() : ""; var e2 = new Error("http " + r.status); e2.aviso = aviso; throw e2; }
      var leitor = r.body.getReader(), dec = new TextDecoder();
      for(;;){ var p = await leitor.read(); if (p.done) break; resposta += dec.decode(p.value, {stream:true}); }
      var espera = 900 - (Date.now() - inicio); if (espera > 0) await new Promise(function(ok){ setTimeout(ok, espera); });
      para(); await digita(corpo, resposta);
    } catch(err){ para(); resposta = ""; corpo.innerHTML = "<em>" + esc(err && err.aviso && err.aviso.length < 200 ? err.aviso : "Não consegui responder agora. Tenta de novo em instantes.") + "</em>"; }
    if (resposta) historico.push({role:"assistant", content:resposta}); else historico.pop();
    ocupado = false; ajusta(); txt.focus();
  });

  nova.addEventListener("click", function(){ historico = []; vistos = {}; conv.innerHTML = ""; raiz.classList.remove("ativo"); txt.value = ""; ajusta(); txt.focus(); });
  ajusta();

};
[].forEach.call(document.querySelectorAll(".mdd-painel-raiz"), function(r){ window.mddPainelMontar(r); });
})();
