// ==UserScript==
// @name          BEST Cheat for Chess.com & Lichess (NEW Stockfish 19, Maia-3 & Humanization)
// @namespace     http://tampermonkey.net/
// @version       19.5.2
// @description   High-performance Chess.com & Lichess assistant with all newest and most powerful models, countless customization options, and the most advanced Chess.com/Lichess engine analysis system ever created.
// @author        Ech0
// @copyright     2026, Ech0
// @license       All Rights Reserved
// @match         https://www.chess.com/*
// @match         https://lichess.org/*
// @match         https://*.pleasedontblockchess.com/*
// @match         https://*.justdoinghomework.com/*
// @match         https://*.superhardalgebraproblems.com/*
// @match         https://*.schoolschoolschool.com/*
// @match         https://*.c4355.com/*
// @match         https://*.plansformyfuture.com/*
// @match         https://*.schoolnetworkadminsarethebest.com/*
// @match         https://*.chezz.xyz/*
// @connect       chess-api.com
// @connect       stockfish.online
// @connect       chessvox.com
// @connect       tablebase.lichess.ovh
// @connect       unpkg.com
// @connect       cdnjs.cloudflare.com
// @connect       cdn.jsdelivr.net
// @connect       fastly.jsdelivr.net
// @connect       gcore.jsdelivr.net
// @connect       raw.githubusercontent.com
// @connect       github.com
// @connect       release-assets.githubusercontent.com
// @connect       objects.githubusercontent.com
// @connect       esm.sh
// @connect       huggingface.co
// @connect       hf.co
// @connect       cdn-lfs.hf.co
// @connect       us.aws.cdn.hf.co
// @connect       explorer.lichess.ovh
// @connect       api.chess.com
// @connect       api.audius.co
// @connect       discoveryprovider.audius.co
// @connect       api.openverse.org
// @connect       archive.org
// @connect       de1.api.radio-browser.info
// @connect       fi1.api.radio-browser.info
// @connect       at1.api.radio-browser.info
// @connect       all.api.radio-browser.info
// @connect       www.youtube.com
// @connect       api.invidious.io
// @connect       127.0.0.1
// @connect       localhost
// @connect       *
// @grant         GM_getResourceText
// @grant         GM_getValue
// @grant         GM_setValue
// @grant         GM_xmlhttpRequest
// @grant         GM.getResourceText
// @grant         GM.getValue
// @grant         GM.setValue
// @grant         GM.xmlHttpRequest
// @grant         unsafeWindow
// @resource      stockfish.js https://unpkg.com/stockfish@19.0.1/bin/stockfish-19-lite-single.js
// @require       https://cdn.jsdelivr.net/gh/IruzXx/c@7ddcebae3fcc97636bb41d449c74ba44f7cc77b9/dist/01-core.js#sha256=UMWGTWRIFBu1Xh7UDCOL13bYBDRZQYeea7Q0mKMuucg=
// @require       https://cdn.jsdelivr.net/gh/IruzXx/c@7ddcebae3fcc97636bb41d449c74ba44f7cc77b9/dist/02-hooks.js#sha256=hLSULo2zxriqN0LtSU+MDN+DWNf4qwb0x4CIoOa0N50=
// @require       https://cdn.jsdelivr.net/gh/IruzXx/c@7ddcebae3fcc97636bb41d449c74ba44f7cc77b9/dist/03-i18n.js#sha256=nK4nCFyXlzwCjmDA7BukOSXJo7fxcNFslsK1Z2SRars=
// @require       https://cdn.jsdelivr.net/gh/IruzXx/c@7ddcebae3fcc97636bb41d449c74ba44f7cc77b9/dist/04-chess.js#sha256=QEu/cndsLd0KanuCi66DEb7jVZhROLHLxRGTNCuv0YE=
// @require       https://cdn.jsdelivr.net/gh/IruzXx/c@7ddcebae3fcc97636bb41d449c74ba44f7cc77b9/dist/05-features.js#sha256=yW2LegtTMTC+gwUTl/q34jNBIeIT62mScXWQ1DLTZP0=
// @require       https://cdn.jsdelivr.net/gh/IruzXx/c@7ddcebae3fcc97636bb41d449c74ba44f7cc77b9/dist/06-openings.js#sha256=2g3+cyrJsP55M/7SfI2LDgw9oVHKU8lCpAjuTiOe3eU=
// @require       https://cdn.jsdelivr.net/gh/IruzXx/c@7ddcebae3fcc97636bb41d449c74ba44f7cc77b9/dist/07-visuals.js#sha256=WDpnVpttv8bfAHWSintSnoaCG92LsjUBjAMsoCsWDrY=
// @require       https://cdn.jsdelivr.net/gh/IruzXx/c@7ddcebae3fcc97636bb41d449c74ba44f7cc77b9/dist/08-engines.js#sha256=/6vqfx+cZZpG7a2Gxt0FDrcdHRPOSlQmbpXt9JYOtAw=
// @require       https://cdn.jsdelivr.net/gh/IruzXx/c@7ddcebae3fcc97636bb41d449c74ba44f7cc77b9/dist/09-analysis.js#sha256=GsJ0B0fbT3D07IfSnFXCEwVovvepDz+F2C4MQLtjOG0=
// @require       https://cdn.jsdelivr.net/gh/IruzXx/c@7ddcebae3fcc97636bb41d449c74ba44f7cc77b9/dist/10-puzzles-automation.js#sha256=gCvL36WYXLgBlS+W+Yvq+LbV9hRlT/3gqF755TFBM8o=
// @require       https://cdn.jsdelivr.net/gh/IruzXx/c@7ddcebae3fcc97636bb41d449c74ba44f7cc77b9/dist/11-ui.js#sha256=bI/MPCJ9cWrMn5NjvcPV1nkcuMNYp+cZsYnPOgJtwV8=
// @require       https://cdn.jsdelivr.net/gh/IruzXx/c@7ddcebae3fcc97636bb41d449c74ba44f7cc77b9/dist/12-main.js#sha256=vQWzEQGV138FHh7cgo44Jncqj2zco2oYEg71SqXejPA=
// @antifeature   tracking Counts total live active users via a lightweight WebSocket (1-byte "p" keepalive ping every 10m only; zero usernames, cookies, IP logs, or game data sent or stored). Live graph: https://ech0.greasyfork.workers.dev
// @run-at        document-start
// @downloadURL https://raw.githubusercontent.com/IruzXx/c/main/userscript/best-cheat.user.js
// @updateURL https://raw.githubusercontent.com/IruzXx/c/main/userscript/best-cheat.user.js
// ==/UserScript==

(function () {
    "use strict";
    try {
        const reg = (typeof globalThis !== "undefined" ? globalThis : window).__BEST_CHESS_MODULES__;
        if (!reg) {
            console.error("[BestChess] Module registry missing; ensure all @require modules loaded cleanly.");
            return;
        }
        reg.require("main/bootstrap.js").boot();
    } catch (err) {
        console.error("[BestChess] Bootstrap error:", err);
    }
})();
