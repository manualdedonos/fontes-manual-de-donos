/* Painel conversacional IA de Donos (aba da Waid). Gerado de painel-ia/index.html por painel-ia/waid/gerar.py, não editar à mão.
   A resposta vem da função ia-donos-painel (Supabase), que confere o membro na Waid e chama o fluxo do n8n.
   Uso na Waid: <div class="mdd-painel-raiz"></div> + carregador apontando para este arquivo por SHA fixo. */
(function(){
var SCRIPT = document.currentScript && document.currentScript.src || "";
var ASSETS = SCRIPT.replace(/painel-ia\.js(\?.*)?$/, "painel-ia/");
function cookie(n){ var m = document.cookie.match(new RegExp("(?:^|; )" + n + "=([^;]*)")); return m ? decodeURIComponent(m[1]) : ""; }
var CSS = ".mdd-painel{--creme:#FFFBF5;--papel:#FFFEFB;--vinho:#39080C;--coral:#F6453D;--coral-claro:#FBE4E1;--salmao:#FD4434;--tinta:#141414;--cinza:#8A8580;--borda:#DDD8D1}\n.mdd-painel,.mdd-painel *,.mdd-painel *::before,.mdd-painel *::after{box-sizing:border-box}\n.mdd-painel :where(p,div,span,a,b,strong,em,figure,button,form,textarea){margin:0;letter-spacing:normal;text-transform:none}\n.mdd-painel .ola .perg{font-weight:400!important}\n\n/* Painel conversacional IA de Donos \u2014 prot\u00f3tipo local (18/12). Tudo dentro de .mdd-painel para poder ir para uma aba da Waid sem vazar estilo. */\n.mdd-painel{font-family:Inter,\"Acumin Variable\",system-ui,sans-serif;color:var(--tinta);max-width:1560px;margin:0 auto;padding:56px 24px 24px;display:flex;flex-direction:column;background:var(--creme);border-radius:24px}\n.mdd-painel .ola{text-align:center;transition:all .35s ease}\n.mdd-painel .ola .saud{font-family:\"Instrument Serif\",Georgia,serif;font-size:44px;line-height:1.05;color:#8C8782;margin:0}\n.mdd-painel .ola .perg{font-family:\"Instrument Serif\",Georgia,serif;font-size:48px;line-height:1.1;color:var(--tinta);margin:4px 0 0;letter-spacing:-.01em}\n.mdd-painel .conversa{flex:1;display:none;flex-direction:column;gap:18px;max-width:820px;width:100%;margin:0 auto;padding:8px 0 120px}\n.mdd-painel.ativo .ola{display:none}\n.mdd-painel.ativo .conversa{display:flex}\n.mdd-painel .msg{line-height:1.65;font-size:17px;white-space:pre-wrap;word-wrap:break-word}\n.mdd-painel .msg .tit{display:inline-block;font-size:18px;font-weight:700;color:var(--vinho);margin-top:6px}\n.mdd-painel .msg.eu{align-self:flex-end;background:var(--vinho);color:#FCF4E1;padding:12px 18px;border-radius:20px 20px 6px 20px;max-width:80%}\n.mdd-painel .msg.ia{align-self:flex-start;max-width:100%;padding:2px 4px}\n.mdd-painel .msg.ia .autor{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--coral);margin-bottom:6px}\n.mdd-painel .msg.ia .autor svg{width:15px;height:15px;flex:0 0 auto;fill:var(--salmao)}\n.mdd-painel .msg.ia strong{font-weight:600}\n.mdd-painel .digitando{display:inline-flex;gap:4px}\n.mdd-painel .digitando span{width:7px;height:7px;border-radius:50%;background:var(--coral);opacity:.3;animation:mddPisca 1.2s infinite}\n.mdd-painel .digitando span:nth-child(2){animation-delay:.2s}.mdd-painel .digitando span:nth-child(3){animation-delay:.4s}\n@keyframes mddPisca{40%{opacity:1}}\n.mdd-painel .caixa{margin:28px auto 0;width:100%;max-width:1560px;background:var(--papel);border:1.5px solid var(--borda);border-radius:26px;padding:22px 24px 18px 48px;box-shadow:0 4px 14px rgba(0,0,0,.04);transition:border-color .2s}\n.mdd-painel .caixa:focus-within{border-color:#C9C2B8}\n.mdd-painel.ativo .caixa{position:sticky;bottom:16px;max-width:820px;margin-top:0;padding-left:24px;box-shadow:0 4px 14px rgba(0,0,0,.05),0 20px 0 4px var(--creme)}\n.mdd-painel .msg{scroll-margin-bottom:230px}\n.mdd-painel .msg.ia a{color:var(--vinho);font-weight:600;text-decoration:underline;text-decoration-color:var(--salmao);text-underline-offset:3px}\n.mdd-painel .mdd-cards{display:flex;flex-wrap:wrap;gap:14px;margin:8px 0 18px;white-space:normal}\n.mdd-painel .msg.ia a.mdd-card{display:flex;flex-direction:column;width:250px;max-width:100%;background:#fff;border:1px solid var(--borda);border-radius:16px;overflow:hidden;text-decoration:none;color:var(--tinta);font-weight:400;box-shadow:0 2px 10px rgba(57,8,12,.05);transition:transform .15s,box-shadow .15s,border-color .15s}\n.mdd-painel .msg.ia a.mdd-card:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(57,8,12,.12);border-color:var(--salmao);color:var(--tinta)}\n.mdd-painel .mdd-card .capa{aspect-ratio:16/9;background:linear-gradient(120deg,#FD4434,#39080C);background-size:cover;background-position:center}\n.mdd-painel .mdd-card .info{padding:12px 14px 14px;display:flex;flex-direction:column;gap:8px}\n.mdd-painel .mdd-card .rotulo{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--salmao)}\n.mdd-painel .mdd-card .titulo{font-size:14px;line-height:1.35;font-weight:600;color:var(--tinta)}\n.mdd-painel .mdd-card .abrir{font-size:13px;font-weight:600;color:var(--vinho)}\n@media (max-width:767px){.mdd-painel .msg.ia a.mdd-card{width:100%}}\n.mdd-painel .msg.ia a:hover{color:var(--salmao)}\n.mdd-painel textarea{width:100%;border:0;outline:0;resize:none;background:transparent;font:inherit;font-size:20px;line-height:1.45;color:var(--tinta);min-height:58px;max-height:240px}\n.mdd-painel.ativo textarea{font-size:17px;min-height:28px}\n.mdd-painel textarea::placeholder{color:#8F8A84}\n.mdd-painel .rodape{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:6px}\n.mdd-painel.ativo .caixa{padding-top:12px;padding-bottom:10px}\n.mdd-painel .dica a{color:var(--tinta);font-weight:600}\n.mdd-painel .nova{white-space:nowrap}\n.mdd-painel .mais{display:none;position:absolute;left:50%;top:-54px;transform:translateX(-50%);border:1px solid var(--borda);border-radius:999px;background:#fff;color:var(--tinta);font-family:inherit;font-size:15px;font-weight:600;line-height:1;padding:11px 18px;cursor:pointer;box-shadow:0 8px 24px rgba(57,8,12,.14)}\n.mdd-painel .mais.on{display:block}\n.mdd-painel.ativo .caixa{position:sticky}\n.mdd-painel .dica{font-size:15px;color:#7D7873}\n.mdd-painel .acoes{display:flex;align-items:center;gap:10px;margin-left:auto}\n.mdd-painel .nova{display:none;border:1px solid var(--borda);background:transparent;color:#5d5852;border-radius:999px;padding:8px 14px;font:inherit;font-size:13px;cursor:pointer}\n.mdd-painel.ativo .nova{display:inline-block}\n.mdd-painel .enviar{width:56px;height:56px;border-radius:50%;border:0;background:var(--coral-claro);color:#7A6F6A;display:grid;place-items:center;cursor:not-allowed;transition:background .2s,color .2s,transform .1s}\n.mdd-painel .enviar.pronto{background:var(--coral);color:#fff;cursor:pointer}\n.mdd-painel .enviar.pronto:active{transform:scale(.94)}\n.mdd-painel .enviar svg{width:24px;height:24px}\n.mdd-painel.ativo .enviar{width:44px;height:44px}\n@media (max-width:767px){\n  .mdd-painel{padding:32px 16px 16px}\n  .mdd-painel .ola .saud{font-size:32px}.mdd-painel .ola .perg{font-size:34px}\n  .mdd-painel .caixa{padding:16px 16px 14px 20px;border-radius:22px}\n  .mdd-painel textarea{font-size:17px}\n  .mdd-painel .rodape{flex-wrap:wrap}\n  .mdd-painel .dica{order:2;width:100%;text-align:center;font-size:13px;line-height:1.3;margin-top:4px}\n  .mdd-painel.ativo .caixa{padding:10px 12px 8px 16px}\n  .mdd-painel.ativo .dica .q{display:none}\n  .mdd-painel .enviar{width:46px;height:46px}\n  .mdd-painel .msg.eu{max-width:90%}\n}\n\n/* 19/12 \u00b7 lista numerada com respiro e mini hierarquia */\n.mdd-painel .msg .item{display:flex;gap:12px;align-items:flex-start;margin:4px 0 14px;white-space:normal}\n.mdd-painel .msg .item .n{flex:none;width:26px;height:26px;border-radius:50%;background:#FBE3DF;color:var(--vinho);font-size:14px;font-weight:700;display:grid;place-items:center;margin-top:2px}\n.mdd-painel .msg .item .c{flex:1;min-width:0}\n.mdd-painel .msg .item .it{display:block;color:var(--tinta);font-weight:700;margin-bottom:2px}\n/* 19/12 \u00b7 mini gloss\u00e1rio */\n.mdd-painel .mdd-glos{margin:14px 0 4px;padding:12px 16px;border-radius:14px;background:#FBF7F3;border:1px solid var(--borda);font-size:15px;line-height:1.45}\n.mdd-painel .mdd-glos .rot{display:block;font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--vinho);margin-bottom:6px}\n.mdd-painel .mdd-glos dl{margin:0;display:grid;gap:6px}\n.mdd-painel .mdd-glos dt{display:inline;font-weight:700;color:var(--tinta)}\n.mdd-painel .mdd-glos dt::after{content:\" \u00b7 \"}\n.mdd-painel .mdd-glos dd{display:inline;margin:0;color:#4a4540}\n/* 18/12 \u00b7 pensando (asterisco girando + frases), digita\u00e7\u00e3o, imagem do framework, cards compactos */\n.mdd-painel .pensando{display:inline-flex;align-items:center;gap:12px;color:#7D7873;font-size:15px}\n.mdd-painel .pensando svg{width:22px;height:22px;fill:var(--salmao);animation:mddGira 1.6s cubic-bezier(.6,.1,.4,.9) infinite}\n.mdd-painel .pensando .frase{animation:mddSurge .45s ease both}\n@keyframes mddGira{0%{transform:rotate(0) scale(.9)}50%{transform:rotate(180deg) scale(1.08)}100%{transform:rotate(360deg) scale(.9)}}\n@keyframes mddSurge{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n.mdd-painel .cursor{display:inline-block;width:8px;height:1.05em;margin-left:2px;vertical-align:-2px;background:var(--salmao);border-radius:2px;animation:mddPiscaC 1s steps(2) infinite}\n@keyframes mddPiscaC{50%{opacity:0}}\n.mdd-painel .mdd-fw{display:block;margin:10px 0 18px;white-space:normal;animation:mddSurge .5s ease both}\n.mdd-painel .mdd-fw button{all:unset;cursor:zoom-in;display:block;width:100%;max-width:760px;background:#fff;border:1px solid var(--borda);border-radius:16px;overflow:hidden;box-shadow:0 2px 12px rgba(57,8,12,.06);transition:box-shadow .15s,border-color .15s}\n.mdd-painel .mdd-fw button:hover{border-color:var(--salmao);box-shadow:0 10px 24px rgba(57,8,12,.12)}\n.mdd-painel .mdd-fw img{display:block;width:100%;height:auto;max-height:440px;object-fit:contain;background:#fff}\n.mdd-painel .mdd-fw .leg{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:10px 14px;font-size:13px;color:#5d5852;border-top:1px solid #efe9e1}\n.mdd-painel .mdd-fw .leg b{color:var(--tinta);font-weight:600}\n.mdd-painel .mdd-fw .leg a{white-space:nowrap}\n.mdd-painel .mdd-cards{animation:mddSurge .5s ease both}\n.mdd-painel .msg.ia a.mdd-card{flex-direction:row;align-items:stretch;width:360px}\n.mdd-painel .mdd-card .capa{aspect-ratio:16/9;width:152px;flex:0 0 152px;align-self:center;margin:8px 0 8px 8px;border-radius:10px;background-size:cover}\n.mdd-painel .mdd-card .info{padding:10px 12px;gap:4px;justify-content:center}\n.mdd-painel .mdd-card .titulo{font-size:13.5px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n.mdd-zoom{position:fixed;inset:0;z-index:9999;background:rgba(20,8,9,.82);display:flex;align-items:center;justify-content:center;padding:24px;cursor:zoom-out;animation:mddSurge .25s ease both}\n.mdd-zoom img{max-width:min(1400px,100%);max-height:100%;border-radius:12px;background:#fff;box-shadow:0 20px 60px rgba(0,0,0,.4)}\n.mdd-zoom .fechar{position:fixed;top:14px;right:14px;z-index:10000;border:0;border-radius:999px;background:#fff;color:#3A080C;font:600 16px/1 system-ui,sans-serif;padding:12px 18px;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.3)}\n@media (max-width:767px){.mdd-zoom{display:block;overflow:auto;padding:70px 8px 24px;touch-action:pan-x pan-y pinch-zoom}.mdd-zoom img{max-width:100%;max-height:none;width:100%;border-radius:8px}}\n.mdd-painel .mdd-fw .amplia{display:inline-flex;align-items:center;gap:4px;white-space:nowrap;font-weight:600;color:var(--tinta)}\n.mdd-painel .ola .sub{max-width:560px;margin:14px auto 0;font-size:17px;line-height:1.5;color:#5d5852}\n.mdd-painel .exemplos{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:18px auto 0;max-width:760px}\n.mdd-painel .exemplos button{all:unset;cursor:pointer;padding:10px 16px;border:1px solid var(--borda);border-radius:999px;background:#fff;color:var(--tinta);font-size:15px}\n.mdd-painel .exemplos button:hover{border-color:var(--salmao)}\n.mdd-painel .sup-fixo{display:block;text-align:center;margin:10px auto 0;font-size:14px;color:#5d5852}\n.mdd-painel .sup-fixo a{color:var(--tinta);font-weight:600}\n.mdd-painel .enviar .rot{font-size:15px;font-weight:600;margin-right:6px}\n.mdd-painel .enviar,.mdd-painel.ativo .enviar{width:auto;height:48px;padding:0 18px;border-radius:999px;display:inline-flex;align-items:center}\n.mdd-painel .enviar svg{width:20px;height:20px}\n@media (max-width:767px){.mdd-painel .msg.ia a.mdd-card{width:100%}.mdd-painel .mdd-fw .leg{flex-direction:column;align-items:flex-start}}\n@media (prefers-reduced-motion:reduce){.mdd-painel .pensando svg,.mdd-painel .cursor{animation:none}}\n\n.mdd-painel .msg.ia a.mdd-sup{display:flex;align-items:center;gap:14px;max-width:420px;margin:8px 0 16px;padding:14px 16px;border-radius:16px;background:var(--vinho);color:#FCF4E1;text-decoration:none;font-weight:400;white-space:normal;box-shadow:0 6px 18px rgba(57,8,12,.18);transition:transform .15s,box-shadow .15s;animation:mddSurge .5s ease both}\n.mdd-painel .msg.ia a.mdd-sup:hover{transform:translateY(-2px);box-shadow:0 12px 26px rgba(57,8,12,.25);color:#FCF4E1}\n.mdd-painel .mdd-sup .ico{flex:0 0 46px;height:46px;border-radius:50%;background:#25D366;display:grid;place-items:center}\n.mdd-painel .mdd-sup .ico svg{width:26px;height:26px;fill:#fff}\n.mdd-painel .mdd-sup .txt{display:flex;flex-direction:column;gap:2px;flex:1}\n.mdd-painel .mdd-sup .rot{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#FD8A82}\n.mdd-painel .mdd-sup .nome{font-size:15px;font-weight:600;color:#fff}\n.mdd-painel .mdd-sup .num{font-size:13px;color:rgba(252,244,225,.75)}\n.mdd-painel .mdd-sup .cta{font-size:13px;font-weight:600;background:var(--salmao);color:#fff;border-radius:999px;padding:8px 14px;white-space:nowrap}\n@media (max-width:767px){.mdd-painel .mdd-sup .cta{display:none}}\n\n.mdd-painel .msg.ia a.mdd-ia{display:flex;gap:14px;max-width:560px;margin:8px 0 16px;padding:16px;border-radius:16px;background:linear-gradient(135deg,#FFF4F1,#FFFFFF);border:1px solid #F6C9C3;color:var(--tinta);text-decoration:none;font-weight:400;white-space:normal;box-shadow:0 2px 12px rgba(253,68,52,.08);transition:transform .15s,box-shadow .15s,border-color .15s;animation:mddSurge .5s ease both}\n.mdd-painel .msg.ia a.mdd-ia:hover{transform:translateY(-2px);border-color:var(--salmao);box-shadow:0 12px 26px rgba(253,68,52,.16);color:var(--tinta)}\n.mdd-painel .mdd-ia .ico{flex:0 0 44px;height:44px;border-radius:12px;background:var(--salmao);display:grid;place-items:center}\n.mdd-painel .mdd-ia .ico svg{width:22px;height:22px;fill:#fff}\n.mdd-painel .mdd-ia .txt{display:flex;flex-direction:column;gap:4px}\n.mdd-painel .mdd-ia .rot{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--salmao)}\n.mdd-painel .mdd-ia .nome{font-size:15.5px;font-weight:700;color:var(--vinho)}\n.mdd-painel .mdd-ia .para{font-size:14px;line-height:1.45;color:#3a3532}\n.mdd-painel .mdd-ia .peca{font-size:13px;line-height:1.45;color:#6b6460;background:#fff;border:1px dashed #F0C2BC;border-radius:10px;padding:7px 10px;margin-top:4px}\n.mdd-painel .mdd-ia .abrir{font-size:13px;font-weight:600;color:var(--vinho);margin-top:4px}\n.mdd-painel .msg.ia .mdd-cards,.mdd-painel .msg.ia a.mdd-ia,.mdd-painel .msg.ia a.mdd-sup{margin-bottom:24px}\n.mdd-painel .msg.ia .mdd-fw{margin-bottom:24px}\n.mdd-painel .mdd-fmt{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0 16px;white-space:normal;animation:mddSurge .5s ease both}\n.mdd-painel .mdd-fmt .rot{width:100%;font-size:14px;font-weight:600;color:#5d5852}\n.mdd-painel .mdd-fmt a{display:inline-flex;gap:6px;align-items:center;padding:8px 14px;border:1px solid var(--borda);border-radius:999px;background:#fff;color:var(--tinta);font-size:14px;text-decoration:none;transition:border-color .15s,box-shadow .15s}\n.mdd-painel .msg.ia .mdd-fmt a{text-decoration:none;color:var(--tinta)}\n.mdd-painel .msg.ia .mdd-fmt a small{text-decoration:none}\n.mdd-painel .mdd-fmt a:hover{border-color:var(--salmao);box-shadow:0 6px 16px rgba(57,8,12,.1)}\n.mdd-painel .mdd-fmt button.mdd-resumo{all:unset;cursor:pointer;display:inline-flex;gap:6px;align-items:center;padding:8px 14px;border-radius:999px;background:var(--tinta);color:#fff;font-size:14px}\n.mdd-painel .mdd-fmt button.mdd-resumo:hover{background:var(--salmao)}\n.mdd-painel .mdd-fmt a small{color:#5d5852;font-size:13px;font-weight:600}\n";
var HTML = "<div class=\"mdd-painel\" id=\"mddPainel\">\n  <div class=\"ola\">\n    <p class=\"saud\" id=\"mddSaud\">Ol\u00e1.</p>\n    <div class=\"perg\" role=\"heading\" aria-level=\"2\">O que est\u00e1 travando seu neg\u00f3cio agora?</div>\n    <p class=\"sub\">Conte o seu neg\u00f3cio e o que est\u00e1 travando. Eu cruzo com os manuais e devolvo o que fazer hoje, o m\u00e9todo certo e o jeito mais r\u00e1pido de estudar.</p>\n    <div class=\"exemplos\">\n      <button type=\"button\" data-pedir=\"Vendo bem, mas no fim do m\u00eas n\u00e3o sobra dinheiro\">N\u00e3o sobra dinheiro no fim do m\u00eas</button>\n      <button type=\"button\" data-pedir=\"Tudo passa por mim e n\u00e3o consigo sair da opera\u00e7\u00e3o\">Tudo passa por mim</button>\n      <button type=\"button\" data-pedir=\"Meus clientes compram uma vez e n\u00e3o voltam\">Cliente compra uma vez e some</button>\n      <button type=\"button\" data-pedir=\"Quero vender mais e n\u00e3o sei por onde come\u00e7ar\">Quero vender mais</button>\n    </div>\n  </div>\n  <div class=\"conversa\" id=\"mddConversa\" aria-live=\"polite\"></div>\n  <form class=\"caixa\" id=\"mddForm\">\n    <button type=\"button\" class=\"mais\" id=\"mddMais\">\u2193 Ir para o fim</button>\n    <textarea id=\"mddTexto\" rows=\"1\" placeholder=\"Conte do seu jeito, como falaria com um s\u00f3cio\u2026\" aria-label=\"Sua mensagem\"></textarea>\n    <div class=\"rodape\">\n      <div class=\"acoes\">\n        <button type=\"button\" class=\"nova\" id=\"mddNova\">Nova conversa</button>\n        <button type=\"submit\" class=\"enviar\" id=\"mddEnviar\" aria-label=\"Enviar\"><span class=\"rot\">Enviar</span>\n          <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 19V5M5 12l7-7 7 7\"/></svg>\n        </button>\n      </div>\n    </div>\n  </form>\n</div>";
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
  var historico = [], ocupado = false, pendente = null, iaAtual = null;
  var CARGA = []; // capas, IAs, imagens e formatos: a conversa guardada só é redesenhada depois que eles chegam
  function envia(t){ txt.value = t; if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event("submit", { cancelable: true })); }
  // Conversa guardada por 24 h neste navegador (some antes se a pessoa tocar em "Nova conversa").
  var GUARDA = "mdd-ia-donos-conversa", VALIDADE = 24 * 60 * 60 * 1000;
  function guarda(){ try { localStorage.setItem(GUARDA, JSON.stringify({ quem: nomeGuardado(), ate: Date.now() + VALIDADE, historico: historico })); } catch(e) {} }
  function esquece(){ try { localStorage.removeItem(GUARDA); } catch(e) {} }
  function nomeGuardado(){ return (typeof nome === "string" ? nome : "") || ""; }
  // Botões que pedem algo (resumo, exemplos): se a IA ainda está escrevendo, o pedido entra na fila e sai assim que ela terminar.
  function segue(p){ if (typeof p === "string") envia(p); else mostraResumo(p.resumo); }
  // Resumo pronto: aparece na hora, sem esperar a IA, e entra no histórico para a conversa continuar dele.
  function mostraResumo(id, botao){
    var texto = resumoTexto(id), pedido = "Me dá o resumo de 2 minutos " + doManual(id);
    if (!texto) return pede(pedido, botao);
    if (ocupado) { pendente = { resumo: id }; if (botao) { botao.textContent = "⏳ Já mostro, assim que eu terminar esta resposta"; botao.disabled = true; } return; }
    ocupado = true; raiz.classList.add("ativo");
    bolha("eu", pedido); historico.push({role:"user", content:pedido});
    var corpo = bolha("ia").querySelector(".corpo");
    digita(corpo, texto).then(function(){
      historico.push({role:"assistant", content:texto}); guarda();
      ocupado = false; ajusta(); mostraMais();
      if (pendente) { var p = pendente; pendente = null; segue(p); }
    });
  }
  function pede(t, botao){ if (!ocupado) return envia(t); pendente = t; if (botao) { botao.textContent = "⏳ Já peço, assim que eu terminar esta resposta"; botao.disabled = true; } }

  // Saudação: "Bom dia/Boa tarde/Boa noite, <nome>." — nome vem de ?nome= no localhost; na Waid virá do perfil.
  var h = new Date().getHours(), per = h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
  var nome = (function(){ try { var u = JSON.parse(cookie("user") || "{}"); return String(u.nm_name || ""); } catch(e) { return ""; } })().trim().split(/\s+/)[0];
  ROOT.querySelector("#mddSaud").textContent = per + (nome ? ", " + nome : "") + ".";

  function ajusta(){ txt.style.height = "auto"; txt.style.height = Math.min(txt.scrollHeight, 240) + "px";
    btn.classList.toggle("pronto", !!txt.value.trim() && !ocupado); }
  txt.addEventListener("input", ajusta);
  form.addEventListener("click", function(e){ if (!e.target.closest("button, a, textarea")) txt.focus(); });
  txt.addEventListener("focus", function(){ if (raiz.classList.contains("ativo") && !ocupado) { seguindo = true; setTimeout(function(){ acompanha(); mostraMais(); }, 50); } });
  txt.addEventListener("keydown", function(e){ if (e.key === "Enter" && !e.shiftKey && !e.isComposing){ e.preventDefault(); form.requestSubmit(); } });

  function esc(s){ return s.replace(/[&<>]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]; }); }
  // Links: só [texto](https://plataforma.manualdedonos.com.br/...) vira link; qualquer outro endereço fica como texto.
  var LINK_OK = /^https:\/\/plataforma\.manualdedonos\.com\.br\/[^\s"'<>()]*$/;
  // Capas dos manuais (slug da aula → imagem), servidas pelo próprio painel.
  var CAPAS = {};
  CARGA.push(fetch(ASSETS + "capas.json").then(function(r){ return r.ok ? r.json() : {}; }).then(function(j){ CAPAS = j || {}; }).catch(function(){}));
  var CARD = /^\s*(?:[-•]\s*)?\[([^\n]{1,200}?)\]\((https:\/\/plataforma\.manualdedonos\.com\.br\/m\/lessons\/([a-z0-9-]{1,200})[^\s)]{0,200})\)\s*$/;
  function linha(s){
    var t = s.match(/^\s*\*\*([^*]{1,160})\*\*\s*$/); if (t) return '<span class="tit">' + esc(t[1]) + '</span>';
    // Item numerado: número em destaque, título do item na própria linha e o texto embaixo, com respiro entre os itens.
    var it = s.match(/^\s*(\d{1,2})[.)]\s+(.+)$/);
    if (it) {
      var c = it[2].match(/^\*\*([^*]{1,120}?)\*\*[.:]?\s*(.*)$/);
      return '<span class="item"><span class="n">' + it[1] + '</span><span class="c">' + (c ? '<strong class="it">' + inline(c[1].replace(/[.:]\s*$/, "")) + '</strong>' + inline(c[2]) : inline(it[2])) + '</span></span><!--/i-->';
    }
    return inline(s);
  }
  function inline(s){
    return esc(s)
      .replace(/\[([^\n]{1,200}?)\]\((https:[^\s)]{1,400})\)/g, function(m, t, u){ var url = u.replace(/&amp;/g, "&"); return LINK_OK.test(url) ? '<a href="' + url.replace(/"/g, "%22") + '" target="_blank" rel="noopener">' + t + '</a>' : t; })
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|\s)_(.+?)_(?=\s|$)/g, "$1<em>$2</em>");
  }
  function card(titulo, url, slug){
    var c = CAPAS[slug], img = c && (/^https:\/\/files\.curseduca\.com\//.test(c) || /^\/capas\/[a-z0-9-]+\.jpg$/.test(c)) ? ' style="background-image:url(\'' + c.replace(/'/g, "%27") + '\')"' : "";
    return '<a class="mdd-card" href="' + url.replace(/"/g, "%22") + '" target="_blank" rel="noopener"><span class="capa"' + img + '></span><span class="info"><span class="rotulo">Manual de Donos</span><span class="titulo">' + esc(titulo) + '</span><span class="abrir">Abrir manual →</span></span></a>';
  }
  // Imagens de framework (id → imagem e manual de origem), servidas pelo próprio painel.
  // O que já apareceu nesta conversa: imagem de framework e manual aparecem no máximo 1 vez (trava extra além do prompt).
  var vistos = {};
  var turno = 0; // número da resposta da IA na conversa
  function novo(chave){
    var visto = vistos[chave];
    if (visto && (chave.indexOf("fw:") === 0 || turno - visto < 2)) return false; // imagem nunca repete; manual, botões e IA podem voltar depois de 2 respostas
    vistos[chave] = turno || 1; return true;
  }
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
  CARGA.push(fetch(ASSETS + "ias.json").then(function(r){ return r.ok ? r.json() : {}; }).then(function(j){ IAS = j || {}; }).catch(function(){}));
  var IA_TAG = /^\s*(?:[-•]\s*)?\[([^\]\n]{1,120})\]\(ia:([a-z0-9-]{1,80})\)\s*$/;
  function iaCard(id){
    var a = IAS[id]; if (!a) return "";
    var alvo = IAS_URL + "&ia=" + encodeURIComponent(id) + "#ia-" + encodeURIComponent(id); // a página das IAs prontas rola até este card e destaca (depois da mudança no snippet)
    return '<a class="mdd-ia" href="' + alvo + '" target="_blank" rel="noopener"><span class="ico">' + ASTERISCO + '</span><span class="txt"><span class="rot">IA pronta do Manual</span><span class="nome">' + esc(a.nome) + '</span><span class="para">' + esc(a.paraQue || "") + (a.onde ? " Funciona no " + esc(a.onde) + "." : "") + '</span>' + (a.exemplo ? '<span class="peca">Peça assim · “' + esc(a.exemplo) + '”</span>' : "") + '<span class="abrir">Abrir esta IA →</span></span></a>';
  }
  var FW = {};
  CARGA.push(fetch(ASSETS + "frameworks/frameworks.json").then(function(r){ return r.ok ? r.json() : {}; }).then(function(j){ FW = j || {}; }).catch(function(){}));
  var FW_TAG = /^\s*!\[([^\]\n]{1,120})\]\(framework:([a-z0-9-]{1,80})\)\s*$/;
  function framework(id){
    var f = FW[id]; if (!f || !/^\/frameworks\/[a-z0-9-]+\.(png|jpg)$/.test(f.imagem)) return "";
    var link = LINK_OK.test(f.link || "") ? ' · <a href="' + f.link.replace(/"/g, "%22") + '" target="_blank" rel="noopener">Abrir manual →</a>' : "";
    return '<figure class="mdd-fw"><button type="button" data-zoom="' + ASSETS + f.imagem.slice(1) + '" aria-label="Ampliar imagem"><img src="' + ASSETS + f.imagem.slice(1) + '" alt="' + esc(f.legenda || "") + '" loading="lazy"><span class="leg"><span><b>' + esc(f.legenda || "") + '</b> · ' + esc((f.manual || "").replace(/\s*\[[^\]]*\]\s*$/, "")) + '</span><span class="amplia">🔍 Ver maior</span></span></button></figure>';
  }
  // Formatos do manual: a IA escreve [texto](formatos:<id do manual>) e a tela monta os atalhos (vídeo, escrito, PDF) com o tempo de cada um.
  var FMT = {};
  CARGA.push(fetch(ASSETS + "formatos.json").then(function(r){ return r.ok ? r.json() : {}; }).then(function(j){ FMT = j || {}; }).catch(function(){}));
  var FMT_TAG = /^\s*(?:[-•]\s*)?\[([^\]\n]{1,120})\]\(formatos:([0-9]{1,5})\)\s*$/;
  var FMT_NOME = { video: "▶ Assistir o vídeo", escrito: "Ler o manual escrito", pdf: "Baixar o PDF" };
  function formatos(id){
    var m = FMT[id]; if (!m || !m.formatos || !m.formatos.length) return "";
    var ORDEM = { escrito: 1, pdf: 2, video: 3 };
    var bts = m.formatos.filter(function(f){ return LINK_OK.test(f.link || "") && FMT_NOME[f.tipo]; }).sort(function(a, b){ return ORDEM[a.tipo] - ORDEM[b.tipo]; }).map(function(f){
      var t = f.tipo === "pdf" ? (f.paginas ? f.paginas + " páginas" : "") : (f.min ? (f.tipo === "escrito" ? f.min + " min de leitura" : f.min + " min") : "");
      return '<a href="' + f.link.replace(/"/g, "%22") + '" target="_blank" rel="noopener">' + FMT_NOME[f.tipo] + (t ? ' <small>' + t + '</small>' : "") + '</a>';
    });
    var titulo = (m.titulo || "").replace(/\s*\[[^\]]*\]\s*$/, "");
    bts.unshift('<button type="button" class="mdd-resumo" data-pedir="' + esc("Me dá o resumo de 2 minutos " + doManual(id)).replace(/"/g, "&quot;") + '">⚡ Resumo de 2 min aqui</button>');
    if (bts.length < 2) return "";
    if (m.slug) vistos["m:" + m.slug] = 1;
    return '<div class="mdd-fmt"><span class="rot">Escolha como estudar este manual</span>' + bts.join("") + '</div>';
  }
  // Resumo de 2 min pronto (escrito a partir do texto completo do manual e conferido): a IA escreve [..](resumo:<id>) ou o membro clica no botão.
  var RES = {};
  // Os resumos ficam no Supabase privado e chegam prontos pelo n8n (o repositório da tela da Waid é público); RES fica vazio.
  var RES_TAG = /^\s*(?:[-•]\s*)?\[([^\]\n]{1,120})\]\(resumo:([0-9]{1,5})\)\s*$/;
  function tituloDe(id){ return (((FMT[id] || {}).titulo) || "").replace(/\s*\[[^\]]*\]\s*$/, "").split(/:\s/).reduce(function(a, b, i){ return i === 1 && a.length < 15 ? b : a; }).trim(); } // "Rony: Os 4 mecanismos" vira "Os 4 mecanismos"; "Manual de precificação: como..." vira "Manual de precificação"
  function doManual(id){ var t = tituloDe(id); return /^manual\b/i.test(t) ? "do " + t : "do manual " + t; }
  function resumoTexto(id){
    var r = RES[id]; if (!r || !r.pontos) return "";
    var l = ["**Resumo de 2 min · " + tituloDe(id) + "**", r.ideia, ""];
    r.pontos.forEach(function(p, i){ l.push((i + 1) + ". **" + p.titulo + ".** " + p.texto); });
    l.push("", "**Faça hoje**", r.hoje);
    l.push("[Escolha o formato](formatos:" + id + ")");
    if (r.glossario && r.glossario.length) l.push("", "[Glossário](glossario:" + r.glossario.map(function(g){ return g.termo + "=" + g.explica; }).join(";") + ")");
    return l.join("\n");
  }
  // Mini glossário: a IA escreve [Glossário](glossario:termo=explicação;termo=explicação) e a tela monta a caixa. Termo já explicado na conversa não repete.
  var GLOS_TAG = /^\s*(?:[-•]\s*)?\[([^\]\n]{1,40})\]\(glossario:([^\n]{3,1500})\)\s*$/;
  function glossario(s){
    var itens = s.split(";").map(function(p){ var i = p.indexOf("="); return i > 0 ? [p.slice(0, i).trim(), p.slice(i + 1).trim()] : null; })
      .map(function(x){ if (x && /^[A-ZÀ-Ú][a-zà-ú]/.test(x[1])) x[1] = x[1].charAt(0).toLowerCase() + x[1].slice(1); return x; })
      .filter(function(x){ return x && x[0] && x[1] && x[0].length <= 40 && x[1].length <= 160 && novo("g:" + x[0].toLowerCase()); });
    if (!itens.length) return "";
    return '<div class="mdd-glos"><span class="rot">Palavras que podem ser novas</span><dl>' + itens.map(function(x){ return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join("") + '</dl></div>';
  }
  // Antes de mostrar e de guardar: troca a marcação de resumo pelo resumo pronto e põe os botões de formato embaixo de todo card de manual que veio sem eles.
  // Parágrafo longo vira blocos curtos, cortados entre frases (no celular, parágrafo longo vira um paredão de texto).
  function paragrafos(l){
    if (l.length < 170 || /^\s*(?:\d+[.)]|[-•]|\*\*|!?\[)/.test(l)) return [l];
    var fr = l.split(/(?<=[.!?])\s+(?=[A-ZÀ-Ú"“])/);
    if (fr.length < 2) return [l];
    var blocos = [], atual = "";
    fr.forEach(function(f){ if (atual && atual.length + f.length > 180) { blocos.push(atual); atual = f; } else atual = atual ? atual + " " + f : f; });
    if (atual) blocos.push(atual);
    var out = [];
    blocos.forEach(function(b){ if (out.length) out.push(""); out.push(b); });
    return out;
  }
  function expande(texto){
    var porSlug = {}; Object.keys(FMT).forEach(function(id){ if (FMT[id].slug) porSlug[FMT[id].slug] = id; });
    var out = [];
    texto.split("\n").forEach(function(l){
      var r = l.match(RES_TAG); if (r) { var rt = resumoTexto(r[2]); if (rt) out.push(rt); return; }
      out.push.apply(out, paragrafos(l));
      var m = l.match(CARD), id = m && porSlug[m[3]];
      if (id && texto.indexOf("formatos:" + id + ")") < 0) out.push("[Escolha o formato](formatos:" + id + ")");
    });
    return out.join("\n");
  }
  function formata(s){
    var out = [], cards = [];
    function solta(){ if (cards.length){ out.push('<div class="mdd-cards">' + cards.join("") + "</div>"); cards = []; } }
    s.split("\n").forEach(function(l){
      var ia = l.match(IA_TAG);
      if (ia) { var hi = novo("ia:" + ia[2]) ? iaCard(ia[2]) : ""; if (hi) { solta(); out.push(hi); } return; }
      var fm = l.match(FMT_TAG);
      if (fm) { var hf = novo("fmt:" + fm[2]) ? formatos(fm[2]) : ""; if (hf) { solta(); out.push(hf); } return; }
      var sp = l.match(SUP_TAG);
      if (sp) { var hs = suporte(sp[2]); if (hs) { solta(); out.push(hs); } return; }
      var gl = l.match(GLOS_TAG);
      if (gl) { var hg = glossario(gl[2]); if (hg) { solta(); out.push(hg); } return; }
      var f = l.match(FW_TAG);
      if (f) { var html = novo("fw:" + f[2]) ? framework(f[2]) : ""; if (html) { solta(); out.push(html); } return; }
      var m = l.match(CARD);
      if (m && LINK_OK.test(m[2])) { if (novo("m:" + m[3])) cards.push(card(m[1], m[2], m[3])); return; }
      if (cards.length && !l.trim()) return;
      solta(); out.push(linha(l));
    });
    solta();
    // junta linhas vazias e tira as que encostam em card, imagem ou bloco
    var html = out.join("\n").replace(/<!--\/i-->\n+/g, "").replace(/\n{3,}/g, "\n\n");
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
  raiz.addEventListener("click", function(e){
    var pd = e.target.closest && e.target.closest("button[data-pedir]");
    if (pd) { pede(pd.getAttribute("data-pedir"), pd); return; }
    var rb = e.target.closest && e.target.closest("button[data-resumo]");
    if (rb) { mostraResumo(rb.getAttribute("data-resumo"), rb); return; }
    var b = e.target.closest && e.target.closest("button[data-zoom]"); if (!b) return;
    var z = document.createElement("div"); z.className = "mdd-zoom"; z.setAttribute("role", "dialog"); z.setAttribute("aria-label", "Imagem ampliada"); z.innerHTML = '<button type="button" class="fechar">✕ Fechar</button><img src="' + b.getAttribute("data-zoom") + '" alt="">';
    var celular = window.matchMedia("(max-width:767px)").matches; // no celular a imagem fica grande e rola; só fecha pelo botão ou tocando no fundo
    z.addEventListener("click", function(ev){ if (!celular || ev.target === z) z.remove(); });
    z.querySelector(".fechar").addEventListener("pointerup", function(ev){ ev.preventDefault(); ev.stopPropagation(); z.remove(); });
    document.body.appendChild(z);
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
  var FRASES_N = ["Entendendo o seu negócio…", "Cruzando com os frameworks do Manual…", "Preparando a resposta…", "Separando os manuais certos…", "Revisando antes de te mandar…"];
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
      var vazias = 0, temTexto = false, ultimoItem = false;
      function poeTexto(l){ var h = linha(l), item = h.indexOf('<span class="item">') === 0; if (vazias && temTexto && !(item && ultimoItem)) poe("<span>\n</span>"); vazias = 0; temTexto = true; ultimoItem = item; poe(item ? h : '<span>' + h + "\n</span>"); }
      function bloco(html){ vazias = 0; temTexto = false; if (html) poe(html); }
      function fecha(l){
        if (!l.trim()) { vazias++; return; }
        var ia = l.match(IA_TAG); if (ia) { bloco(novo("ia:" + ia[2]) ? iaCard(ia[2]) : ""); ultimoCards = null; return; }
        var fm = l.match(FMT_TAG); if (fm) { bloco(novo("fmt:" + fm[2]) ? formatos(fm[2]) : ""); ultimoCards = null; return; }
        var sp = l.match(SUP_TAG); if (sp) { bloco(suporte(sp[2])); ultimoCards = null; return; }
        var gl = l.match(GLOS_TAG); if (gl) { bloco(glossario(gl[2])); ultimoCards = null; return; }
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
        if (iaAtual && iaAtual.getBoundingClientRect().top < 72) seguindo = false; // a tela para quando o começo da resposta chega no topo
        acompanha(); mostraMais();
        if (n < texto.length) setTimeout(quadro, 16); else { vivo.remove(); fim(); } // setTimeout e não requestAnimationFrame: segue escrevendo mesmo com a aba em segundo plano
      })();
    });
  }

  function bolha(quem, conteudo){
    var d = document.createElement("div"); d.className = "msg " + quem;
    if (quem === "ia") d.innerHTML = '<div class="autor"><svg viewBox="0 0 78 80" aria-hidden="true"><path d="M48.9 41.37L78 52.18L69 67.83L45.13 47.92C44.09 47.05 42.54 47.95 42.77 49.29L48 80L30.01 80L35.24 49.29C35.46 47.95 33.91 47.06 32.87 47.92L9 67.83L0 52.18L29.1 41.37C30.37 40.9 30.37 39.1 29.1 38.63L0 27.83L9 12.18L32.87 32.08C33.91 32.95 35.46 32.05 35.24 30.71L30.01 0L48 0L42.77 30.71C42.54 32.05 44.09 32.95 45.13 32.08L69 12.18L78 27.83L48.9 38.63C47.63 39.1 47.63 40.9 48.9 41.37Z"/></svg>IA de Donos</div><div class="corpo"></div>';
    else d.textContent = conteudo;
    conv.appendChild(d); seguindo = true; acompanha(); if (quem === "ia") { iaAtual = d; turno++; txt.placeholder = "Escreva sua resposta…"; } return d;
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
      resposta = expande(resposta);
      para(); await digita(corpo, resposta);
    } catch(err){ para(); resposta = ""; corpo.innerHTML = "<em>" + esc(err && err.aviso && err.aviso.length < 200 ? err.aviso : "Não consegui responder agora. Tenta de novo em instantes.") + "</em>"; }
    if (resposta) historico.push({role:"assistant", content:resposta}); else historico.pop();
    if (resposta) guarda();
    ocupado = false; ajusta(); txt.focus(); mostraMais();
    if (pendente) { var proximo = pendente; pendente = null; segue(proximo); }
  });

  // Aviso "continua abaixo": aparece sempre que há conversa abaixo da tela.
  var mais = document.getElementById("mddMais");
  function mostraMais(){ var rr = rolador(), falta = rr ? rr.scrollHeight - (rr.scrollTop + rr.clientHeight) : document.documentElement.scrollHeight - (window.innerHeight + window.scrollY); var on = raiz.classList.contains("ativo") && !seguindo && falta > 260; mais.classList.toggle("on", on); mais.textContent = ocupado ? "↓ A resposta continua abaixo" : "↓ Ir para o fim"; }
  document.addEventListener("scroll", function(){ setTimeout(mostraMais, 0); }, { passive: true, capture: true });
  mais.addEventListener("click", function(){ seguindo = true; acompanha(); mostraMais(); });
  var confirmaNova = null;
  nova.addEventListener("click", function(){
    if (historico.length && !confirmaNova) { nova.textContent = "Apagar esta conversa? Clique de novo"; confirmaNova = setTimeout(function(){ nova.textContent = "Nova conversa"; confirmaNova = null; }, 9000); return; }
    clearTimeout(confirmaNova); confirmaNova = null; nova.textContent = "Nova conversa";
    historico = []; vistos = {}; turno = 0; esquece(); conv.innerHTML = ""; txt.placeholder = "Conte do seu jeito, como falaria com um sócio…"; raiz.classList.remove("ativo"); txt.value = ""; ajusta(); txt.focus(); });
  // Volta a conversa das últimas 24 h, se houver (mesma pessoa, mesmo navegador).
  (function retoma(){
    var g; try { g = JSON.parse(localStorage.getItem(GUARDA) || "null"); } catch(e) { g = null; }
    if (!g || !g.historico || !g.historico.length || g.ate < Date.now() || (g.quem || "") !== nomeGuardado()) { if (g) esquece(); return; }
    historico = g.historico; raiz.classList.add("ativo");
    Promise.all(CARGA).then(function(){
      historico.forEach(function(m){ if (m.role === "user") bolha("eu", m.content); else bolha("ia").querySelector(".corpo").innerHTML = formata(m.content); });
      seguindo = true; acompanha(); mostraMais();
    });
  })();
  ajusta();

};
[].forEach.call(document.querySelectorAll(".mdd-painel-raiz"), function(r){ window.mddPainelMontar(r); });
})();
