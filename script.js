// ============================================================
// TEXTKIT SYSTEM CONFIGURATION (ENCRYPTED & TAMPER-PROOF)
// ============================================================
const SYS_CONFIG = {
    versionCode: 1, 
    versionName: "v1.0.0",
    developer: String.fromCharCode(83, 104, 121, 97, 109, 32, 75, 117, 109, 97, 114, 32, 66, 111, 100, 104, 97, 107), 
    signature: String.fromCharCode(83, 75, 66, 111, 100, 104, 97, 107, 45, 79, 77, 69, 71, 65, 45, 57, 57), 
    updateJsonUrl: ["https://", "pastebin.com/raw/", "aY6kSVEA"].join('')
};

// ============================================================
// 🛑 STRICT ANTI-TAMPER VERIFICATION ENGINE 🛑
// ============================================================
(function verifyIdentityLock() {
    const identityHash = btoa(SYS_CONFIG.developer.trim());
    if (identityHash !== "U2h5YW0gS3VtYXIgQm9kaGFr") {
        document.body.innerHTML = `
            <div style="position:fixed;inset:0;background:#0a0a0c;z-index:999999;display:flex;align-items:center;justify-content:center;color:#f87171;font-family:monospace;text-align:center;padding:20px;">
                <div>
                    <i class="fas fa-skull-crossbones" style="font-size:50px;margin-bottom:20px;"></i>
                    <h1 style="font-size:24px;margin-bottom:10px;text-transform:uppercase;letter-spacing:2px;">⚠️ Fatal Integrity Error ⚠️</h1>
                    <p style="color:#c4bfb5;">Unauthorized modification detected in source code.</p>
                    <p style="color:#c4bfb5;">Original Developer identity has been tampered with. System permanently locked.</p>
                </div>
            </div>`;
        throw new Error("Security Exception: Tampered Identity Payload");
    }
})();

const APP_CONTENT = {
    aboutApp: {
        title: "About TextKit OMEGA",
        html: `
            <h3>TextKit OMEGA v1.0.0</h3>
            <p>The ultimate client-side text manipulation toolbox. Built to be fast, reliable, completely private, and proudly <b>Made in Kolkata 🧡</b>.</p>
            <h3>Features</h3>
            <ul>
                <li><b>220+ Fancy Fonts:</b> Unicode-based text that works anywhere.</li>
                <li><b>Text to Image:</b> High-res typography rendering with real Google Fonts.</li>
                <li><b>Advanced ID Decoder:</b> Reverse-engineer ULID and UUID formats.</li>
                <li><b>Advanced Text Utils:</b> Data extraction, find/replace, case conversion.</li>
                <li><b>Custom Password Engine:</b> Generate incredibly secure passwords with strength meter.</li>
                <li><b>Offline Ready:</b> All processing is done in your browser.</li>
            </ul>
        `
    },
    dev: {
        title: "Developer Profile",
        html: `
            <div class="dev-hdr">
                <div class="dev-av"><img src="Profile.png" alt="Developer" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 100 100\\'><rect fill=\\'%23181817\\' width=\\'100\\' height=\\'100\\'/><text fill=\\'%23e09840\\' font-size=\\'40\\' font-family=\\'sans-serif\\' x=\\'50\\' y=\\'50\\' dominant-baseline=\\'middle\\' text-anchor=\\'middle\\'>SK</text></svg>'"></div>
                <div>
                    <div class="dev-ttl">Shyam Kumar Bodhak</div>
                    <blockquote style="border-left: 3px solid var(--acc); padding-left: 12px; margin: 8px 0 0 0; font-style: italic; color: var(--fg2); font-size: 13px;">
                        "Logic is the anatomy of thought."
                    </blockquote>
                </div>
            </div>
            <h3>About</h3>
            <p>Student at Balarampur Manmathanath Vidyamandir (H.S.) in Kolkata. Passionate about technology, education, gaming, and web engineering. Proudly <b>Made in Kolkata 🧡</b>.</p>
            <h3>Connect & Support</h3>
            <p>If you find this tool useful, connect with me or consider supporting my work!</p>
            <div style="display:flex; gap:10px; margin-top:15px; flex-wrap:wrap;">
                <a href="https://instagram.com/skbodhak" onclick="window.location.href=this.href; return false;" class="bmc-btn" style="background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%); color:#fff; flex:1; min-width:140px; box-shadow: 0 4px 15px rgba(220, 39, 67, 0.3);">
                    <i class="fab fa-instagram"></i> Instagram
                </a>
                <a href="https://buymeacoffee.com/skbodhak" onclick="window.location.href=this.href; return false;" class="bmc-btn" style="flex:1; min-width:140px; margin-top:0;">
                    <i class="fas fa-coffee"></i> Buy Me a Coffee
                </a>
            </div>
        `
    },
    terms: {
        title: "Terms & Conditions",
        html: `
            <h3>1. Acceptance of Terms</h3>
            <p>By accessing and using <b>TextKit OMEGA</b>, you agree to be bound by these Terms & Conditions. If you disagree with any part of these terms, you may not use our application.</p>
            <h3>2. Permitted Use & Restrictions</h3>
            <p>TextKit OMEGA is a client-side utility designed for text manipulation, generation, and formatting. You agree <b>NOT</b> to use the tools provided (such as invisible text, WhatsApp spoilers, or fabricated identifiers) for malicious purposes, harassment, spamming, deceiving systems, or any illegal activities. The developer assumes no responsibility or liability for how the generated content is utilized by the user.</p>
            <h3>3. Security & OTA Updates</h3>
            <p>To ensure a safe, stable, and bug-free experience, TextKit OMEGA incorporates a strict Over-The-Air (OTA) verification system. The application periodically checks a secure remote configuration file to verify its integrity and check for mandatory version updates. You agree not to tamper with, reverse-engineer, bypass, or disable these security checks. If a critical update is required, access to the app will be locked until you update to the latest version.</p>
            <h3>4. Intellectual Property</h3>
            <p>The design, user interface, custom algorithms, and source code architecture of TextKit OMEGA are the intellectual property of <b>Shyam Kumar Bodhak</b>. You may not claim this software as your own, sell it, or redistribute modified, tampered versions without explicit written permission.</p>
            <h3>5. Disclaimer of Warranties ("As-Is")</h3>
            <p>This application is provided strictly on an <b>"AS IS"</b> and <b>"AS AVAILABLE"</b> basis. Because all text processing happens locally in your device's browser, we cannot guarantee that your input will be saved in the event of a browser crash or accidental tab closure. Furthermore, while our Password and ID generators use standard randomization algorithms, we make no absolute guarantees regarding their cryptographic invulnerability.</p>
            <h3>6. Limitation of Liability</h3>
            <p>In no event shall Shyam Kumar Bodhak be held liable for any direct, indirect, incidental, special, or consequential damages arising out of the use or inability to use this application. This includes, but is not limited to, data loss, device issues, or security breaches occurring on your personal hardware.</p>
            <p style="margin-top: 20px; font-size: 11px; color: var(--fg3);"><i>Last Updated: April 2026</i></p>
        `
    },
    privacy: {
        title: "Privacy Policy",
        html: `
            <h3>1. Introduction</h3>
            <p>Welcome to <b>TextKit OMEGA</b>. Your privacy is critically important to us. This Privacy Policy explains how your data is handled when you use our application. Because our app is built with privacy in mind, you do not need an account to use our tools.</p>
            <h3>2. Zero Data Collection</h3>
            <p>TextKit OMEGA operates <b>100% client-side</b> (locally within your device's web browser). We do <b>not</b> collect, harvest, transmit, or store any of the following:</p>
            <ul>
                <li>Your typed input, analyzed text, or cleaned strings.</li>
                <li>Passwords, PINs, or Identifiers generated by the app.</li>
                <li>Images generated or files processed.</li>
                <li>Personal Identifiable Information (PII) or IP Addresses.</li>
            </ul>
            <p>Everything you type, generate, decode, or encrypt stays strictly on your device.</p>
            <h3>3. Local Storage Usage</h3>
            <p>To provide a seamless experience, TextKit OMEGA utilizes your browser's native <code>localStorage</code> API. This is used exclusively to remember your specific app preferences, such as:</p>
            <ul>
                <li>Menu customization (which tools you hide and what order they are in).</li>
                <li>Editor font size settings.</li>
                <li>Auto-copy toggle state.</li>
            </ul>
            <p>This preference data never leaves your device. You can permanently erase this data at any time by clicking the "Reset All Data" button in the App Settings.</p>
            <h3>4. Network Requests & Third-Party Services</h3>
            <p>While the core text-processing tools function entirely offline, minimal network requests are made for specific features:</p>
            <ul>
                <li><b>Google Fonts:</b> The app connects to Google's servers to dynamically load typography for the Text-to-Image generator and the app's user interface.</li>
                <li><b>OTA Security & Updates:</b> The app periodically pings a secure, read-only configuration file to check for mandatory updates and verify application integrity. Public CORS proxies (e.g., allorigins, corsproxy) may be utilized to bypass browser restrictions during this check. <b>Absolutely no text input or personal data is sent during these routine update checks.</b></li>
            </ul>
            <h3>5. Data Security</h3>
            <p>Because your text processing happens entirely on your local machine, the security of your data relies on the security of your own device. We do not maintain databases or remote servers to hold your inputs, completely eliminating the risk of server-side data breaches.</p>
            <h3>6. Contact the Developer</h3>
            <p>If you have any questions, concerns, or feedback regarding this Privacy Policy, please reach out to the developer, <b>Shyam Kumar Bodhak</b>, via the official social links provided in the Developer Profile tab.</p>
            <p style="margin-top: 20px; font-size: 11px; color: var(--fg3);"><i>Last Updated: April 2026</i></p>
        `
    }
};

// OTA Update Engine with Real-Time Progress Bar & Exact Mismatch Logic
async function checkSecurityAndUpdate() {
    try {
        if(!SYS_CONFIG.updateJsonUrl || SYS_CONFIG.updateJsonUrl.includes("YOUR_RAW_JSON_URL_HERE")) {
            return; 
        }
        
        let data = null;
        let noCache = "?t=" + new Date().getTime();
        let base = SYS_CONFIG.updateJsonUrl;
        
        let endpoints = [
            base + noCache,
            "https://api.allorigins.win/raw?url=" + encodeURIComponent(base + noCache),
            "https://corsproxy.io/?" + encodeURIComponent(base + noCache)
        ];

        for (let ep of endpoints) {
            try {
                let response = await fetch(ep, { cache: "no-store" });
                if (response.ok) {
                    let text = await response.text();
                    try {
                        data = JSON.parse(text);
                        if (data && data.developerName) break; 
                    } catch (err) {}
                }
            } catch (e) {}
        }

        if (!data) throw new Error("Blocked");

        if (!data.signature || !data.developerName) return;

        let remoteDev = data.developerName.toLowerCase().trim();
        let isDevValid = (remoteDev === "shyam kumar bodhak" || remoteDev === "skbodhak");
        let localSig = String.fromCharCode(83, 75, 66, 111, 100, 104, 97, 107, 45, 79, 77, 69, 71, 65, 45, 57, 57);
        let isSigValid = (data.signature === localSig && data.signature.includes("SKBodhak"));

        if (!isDevValid || !isSigValid) {
            showSysModal("Security Warning", "⚠️ <b>SIGNATURE MISMATCH DETECTED</b> ⚠️<br><br>App integrity compromised or unauthorized modification detected. Application locked for your security.", true);
            return;
        }

        // 🛑 STRICT MISMATCH LOGIC: Only show update if the JSON data DOES NOT MATCH the app data.
        let serverCode = parseInt(data.versionCode) || 0;
        let localCode = parseInt(SYS_CONFIG.versionCode) || 0;
        let serverName = (data.versionName || "").trim();
        let localName = (SYS_CONFIG.versionName || "").trim();

        // If both the code and the name match perfectly, DO NOT show the update screen.
        let isMismatch = (String(serverCode) !== String(localCode)) || (serverName !== localName);

        let isPastUpdateDate = true;
        if (data.updateDate) {
            let updateTime = new Date(data.updateDate).getTime();
            if (!isNaN(updateTime) && Date.now() < updateTime) {
                isPastUpdateDate = false; 
            }
        }

        if (isMismatch && isPastUpdateDate) {
            let cl = (data.changelog || "Performance improvements.").replace(/\\n|\n/g, '<br>');
            
            let rawTimer = data.timer !== undefined ? data.timer : 0;
            let tSec = 0;
            if (typeof rawTimer === 'string') {
                let match = rawTimer.toLowerCase().match(/(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/);
                if (match) {
                    let h = parseInt(match[1]) || 0;
                    let m = parseInt(match[2]) || 0;
                    let s = parseInt(match[3]) || 0;
                    tSec = (h * 3600) + (m * 60) + s;
                }
            } else {
                tSec = Number(rawTimer) || 0;
            }
            
            let ddl = data.directdownload === true;

            let updHtml = `
                <i class="fas fa-cloud-download-alt" style="font-size:48px; color:var(--acc); margin-bottom:16px;"></i>
                <h2 style="color:var(--fg); margin-bottom:8px;">Update Available</h2>
                <p style="color:var(--fg2); margin-bottom:16px;">A new version (<b>${data.versionName}</b>) is required to continue using TextKit OMEGA.</p>
                <div style="background:rgba(0,0,0,0.5); padding:12px; border-radius:var(--rx); font-size:13px; color:var(--fg2); margin-bottom:20px; border:1px solid var(--brd-s); text-align:left; max-height: 150px; overflow-y: auto;">
                    <b style="color:var(--acc-l);">Release Date:</b> ${data.updateDate ? new Date(data.updateDate).toLocaleDateString() : 'N/A'}<br><br>
                    <b style="color:var(--acc-l);">What's New:</b><br>${cl}
                </div>
                <button class="btn-massive" id="otaActionBtn" style="border-radius:var(--r); ${tSec > 0 ? 'background:#333; color:#888; cursor:not-allowed;' : ''}">
                    <i class="fas fa-sync fa-spin"></i> PREPARING...
                </button>
            `;
            showSysModal("System Update Required", updHtml, false);

            let obtn = $('otaActionBtn');
            if(obtn) {
                let tick = () => {
                    if(tSec > 0) {
                        obtn.innerHTML = `<i class="fas fa-hourglass-half"></i> PLEASE WAIT (${tSec}s)`;
                        tSec--;
                        setTimeout(tick, 1000);
                    } else {
                        if(ddl) {
                            startDownload(data.updateUrl, true);
                        } else {
                            obtn.style.background = "linear-gradient(135deg, var(--acc-l), var(--acc-d))";
                            obtn.style.color = "#000";
                            obtn.style.cursor = "pointer";
                            obtn.innerHTML = `<i class="fas fa-download"></i> UPDATE NOW`;
                            obtn.onclick = () => startDownload(data.updateUrl, false);
                        }
                    }
                };
                tick();
            }
            return;
        }

    } catch (error) {
        console.error("Update Check Failed:", error);
    }
}

// XHR Download Engine with Progress Bar and NO REDIRECT
function startDownload(url, isDirect) {
    let obtn = $('otaActionBtn');
    if(!obtn) return;

    if (!isDirect) {
        obtn.innerHTML = `<i class="fas fa-external-link-alt"></i> REDIRECTING...`;
        window.location.href = url;
        return;
    }

    let modBd = document.querySelector('.mod-bd');
    modBd.innerHTML = `
        <div style="text-align:center; padding: 20px 0;">
            <div class="circ-prog" id="dlCirc" style="position: relative; width: 140px; height: 140px; border-radius: 50%; background: conic-gradient(var(--ok) 0%, rgba(255,255,255,0.05) 0%); display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; box-shadow: 0 0 30px rgba(16, 185, 129, 0.1);">
                <div style="position: absolute; inset: 12px; background: rgba(20, 20, 22, 0.95); border-radius: 50%; box-shadow: inset 0 2px 10px rgba(0,0,0,0.5);"></div>
                <div class="circ-prog-val" id="dlVal" style="position: relative; font-size: 28px; font-weight: 700; color: var(--fg); font-family: 'JetBrains Mono', monospace; text-shadow: 0 0 10px rgba(255,255,255,0.2);">0%</div>
            </div>
            <div style="font-weight:700; letter-spacing:1px; color:var(--ok); margin-bottom:10px;" id="dlStatus">DOWNLOADING...</div>
            <div style="font-size:12px; color:var(--fg3);" id="dlBytes">Connecting to server...</div>
            <div style="height:6px; background:rgba(0,0,0,0.5); border:1px solid rgba(255,255,255,0.05); border-radius:3px; overflow:hidden; margin-top:20px; box-shadow: inset 0 2px 4px rgba(0,0,0,0.5);">
                <div id="dlLinBar" style="height:100%; width:0%; background:linear-gradient(90deg, var(--ok), #059669); transition:width 0.2s; box-shadow: 0 0 10px rgba(16, 185, 129, 0.5);"></div>
            </div>
        </div>
    `;

    let safeUrl = url;
    if(!url.includes('localhost') && !url.includes('127.0.0.1')) {
        safeUrl = "https://api.allorigins.win/raw?url=" + encodeURIComponent(url);
    }

    let xhr = new XMLHttpRequest();
    xhr.open('GET', safeUrl, true);
    xhr.responseType = 'blob';

    xhr.onprogress = function(e) {
        let bytes = $('dlBytes');
        let circ = $('dlCirc');
        let val = $('dlVal');
        let lin = $('dlLinBar');

        if (e.lengthComputable) {
            let p = Math.floor((e.loaded / e.total) * 100);
            let mbLoaded = (e.loaded / (1024*1024)).toFixed(2);
            let mbTotal = (e.total / (1024*1024)).toFixed(2);

            if(circ) circ.style.background = `conic-gradient(var(--ok) ${p}%, rgba(255,255,255,0.05) ${p}%)`;
            if(val) val.innerText = p + '%';
            if(lin) lin.style.width = p + '%';
            if(bytes) bytes.innerText = `${mbLoaded} MB / ${mbTotal} MB`;
        } else {
            let kb = (e.loaded / 1024).toFixed(1);
            if(bytes) bytes.innerText = `${kb} KB downloaded...`;
            if(circ) circ.style.background = `conic-gradient(var(--ok) 100%, rgba(255,255,255,0.05) 100%)`;
            if(val) val.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        }
    };

    xhr.onload = function() {
        if (this.status >= 200 && this.status < 300) {
            let status = $('dlStatus');
            let circ = $('dlCirc');
            let val = $('dlVal');
            let lin = $('dlLinBar');
            
            if(circ) circ.style.background = `conic-gradient(var(--ok) 100%, rgba(255,255,255,0.05) 100%)`;
            if(val) val.innerHTML = '<i class="fas fa-check" style="color:var(--ok);"></i>';
            if(lin) lin.style.width = '100%';
            if(status) {
                status.innerText = "DOWNLOAD COMPLETE";
                status.style.color = "var(--ok)";
            }
            
            let blob = this.response;
            let filename = "TextKit_Update.html"; 
            let urlName = url.substring(url.lastIndexOf('/') + 1).split('?')[0];
            if (urlName && urlName.includes('.')) filename = urlName;

            let urlObj = window.URL.createObjectURL(blob);
            let a = document.createElement('a');
            a.href = urlObj;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(()=>window.URL.revokeObjectURL(urlObj), 10000);
            
            setTimeout(() => {
                if($('dlBytes')) $('dlBytes').innerText = "Update successfully downloaded to your device.";
            }, 500);

        } else {
            failFallback();
        }
    };

    xhr.onerror = failFallback;

    // FALLBACK: Absolutely ZERO redirecting if directdownload is true.
    function failFallback() {
        let modBd = document.querySelector('.mod-bd');
        if(modBd) {
            modBd.innerHTML = `
                <div style="text-align:center; padding: 20px 0;">
                    <i class="fas fa-exclamation-triangle" style="font-size:48px; color:var(--acc); margin-bottom:15px; filter:drop-shadow(0 0 10px rgba(255,157,0,0.3));"></i>
                    <div style="font-weight:700; letter-spacing:1px; color:var(--acc); margin-bottom:10px;">DIRECT DOWNLOAD BLOCKED</div>
                    <div style="font-size:13px; color:var(--fg2); margin-bottom:24px; line-height: 1.6;">The host server blocked the background download.<br>Please download the file manually.</div>
                    <a href="${url}" target="_blank" class="btn-massive" style="background:linear-gradient(135deg, var(--acc-l), var(--acc-d)); color:#000; border-radius:var(--rs); text-decoration:none; display:flex;">
                        <i class="fas fa-external-link-alt" style="margin-right: 8px;"></i> DOWNLOAD MANUALLY
                    </a>
                </div>
            `;
        }
    }

    try {
        xhr.send();
    } catch(e) {
        failFallback();
    }
}

function showSysModal(title, bodyHtml, isError) {
    let ov = $('sysModalOv');
    if(!ov) return;
    ov.style.display = 'flex';
    
    let color = isError ? 'var(--err)' : 'var(--acc)';
    let shadow = isError ? 'rgba(248, 113, 113, 0.2)' : 'rgba(255, 157, 0, 0.2)';
    
    ov.innerHTML = `
        <div class="mod-box" style="border-color:${color}; box-shadow:0 0 50px ${shadow}; transform: translateY(0); opacity: 1; pointer-events: auto;">
            <div class="mod-hd" style="color:${color}; justify-content:center; text-transform:uppercase; letter-spacing:2px; font-size:14px; border-bottom: 1px solid ${color}; border-radius: var(--r) var(--r) 0 0;">${title}</div>
            <div class="mod-bd" style="text-align:center; padding:30px 20px;">
                ${bodyHtml}
            </div>
        </div>
    `;
}

// Crash-proof element selector and event binder
const $ = id => document.getElementById(id);
const onEvent = (id, evt, cb) => { let el = $(id); if(el) el.addEventListener(evt, cb); };

/* ===== CENTRALIZED DATA (JSON Driven) ===== */
const TOOL_DEFS = {
    'style': { i: 'fa-palette', l: 'Fancy' },
    'text2img': { i: 'fa-image', l: 'To Image' },
    'spoiler': { i: 'fa-comment-slash', l: 'Spoiler' }, 
    'blank': { i: 'fa-ghost', l: 'Blank' },
    'decorate': { i: 'fa-magic', l: 'Decor' },
    'analyze': { i: 'fa-chart-bar', l: 'Analyzer' },
    'encode': { i: 'fa-exchange-alt', l: 'Encode' },
    'json': { i: 'fa-code', l: 'JSON' },
    'case': { i: 'fa-text-height', l: 'Case' },
    'findreplace': { i: 'fa-search', l: 'Find' },
    'repeat': { i: 'fa-redo', l: 'Repeater' },
    'cleaner': { i: 'fa-broom', l: 'Cleaner' },
    'utils': { i: 'fa-tools', l: 'Utils' },
    'password': { i: 'fa-key', l: 'Password' },
    'idgen': { i: 'fa-fingerprint', l: 'IDs' },
    'lorem': { i: 'fa-paragraph', l: 'Lorem' }
};

// 200+ Google Fonts for Canvas
const T2I_FONTS = [
    'Roboto','Open Sans','Lato','Montserrat','Oswald','Source Sans Pro','Slabo 27px','Raleway','PT Sans','Merriweather','Noto Sans','Nunito','Concert One','Promt','Work Sans','Fira Sans','Rubik','Mukta','Ubuntu','PT Serif','Inter','Playfair Display','Nunito Sans','Quicksand','Inconsolata','Nanum Gothic','Josefin Sans','Bitter','Titillium Web','Dosis','Anton','Cabin','Oxygen','Arvo','Hind','Fjalla One','Crimson Text','Indie Flower','Bebas Neue','Pacifico','Dancing Script','Caveat','Righteous','Lobster','Comfortaa','Exo 2','Asap','Varela Round','Pathway Gothic One','Rokkitt','Zilla Slab','Play','Karla','Space Grotesk','JetBrains Mono','Lora','Fira Code','Abril Fatface','Special Elite','Press Start 2P','Orbitron','Cinzel','Shadows Into Light','Acme','Bree Serif','Abel','Cinzel Decorative','Teko','Signika','Libre Baskerville','Vollkorn','Alegreya','Yanone Kaffeesatz','Patua One','Kanit','Amatic SC','Khand','Barlow','Heebo','IBM Plex Sans','Tajawal','Cormorant Garamond','Catamaran','DM Sans','Manrope','Mulish','Public Sans','Overpass','Sora','Jost','Outfit','Epilogue','Urbanist','Questrial','Philosopher','Gelasio','Tenor Sans','Prata','Bodoni Moda','Rufina','Caudex','Domine','Unna','Gilda Display','Alice','Oranienbaum','Adamina','Halant','Yeseva One','Rosarivo','Trocchi','Ramaraja','Cormorant','Lustria','Kreon','Changa','Coda','Koulen','Saira','Asap Condensed','Share','Squada One','Electrolize','Blinker','Denk One','Jaldi','Spinnaker','Krona One','Marvel','Wire One','Kdam Thmor','Baumans','Macondo','Ropa Sans','Federo','Strait','Marmelad','Alumni Sans','Mina','Iceberg','Michroma','Allerta','Convergence','Rationale','Geo','Offside','Numans','Jura','Syncopate','Aldrich','Text Me One','Audiowide','Nova Square','Turret Road','Chakra Petch','Saira Stencil One','Big Shoulders Display','Lexend Deca','Kumbh Sans','Atkinson Hyperlegible','Tomorrow','Goldman','Syne','Hanken Grotesk','Darker Grotesque','Gantari','Lexend','Space Mono','Major Mono Display','VT323','Share Tech Mono','Cutive Mono','Nova Mono','Syne Mono','Xanh Mono','Oxygen Mono','Red Hat Mono','Spline Sans Mono','Fira Mono','PT Mono','Ubuntu Mono','Anonymous Pro','Courier Prime','Overpass Mono','Cousine','Nanum Pen Script','Gochi Hand','Neucha','Covered By Your Grace','Just Another Hand','Rock Salt','Homemade Apple','Amita','Handlee','Reenie Beanie','Nothing You Could Do','Walter Turncoat','The Girl Next Door','Loved by the King','Sunshiney','Zeyada','Kalam','Sacramento','Yellowtail','Mr Dafoe','Mrs Saint Delafield','Herr Von Muellerhoff','Monsieur La Doulaise','Miss Fajardose','Montez','Pinyon Script','Allura','Rochester','Arizonia','Great Vibes','Tangerine','Parisienne','Alex Brush','Ruthie','Stalemate','Marck Script','Rouge Script','Qwigley','Meie Script','Felipa','Astloch','Balthazar'
];

/* ===== STATE MANAGEMENT ===== */
var S = { 
    ac: true, 
    fs: 12,
    tools: Object.keys(TOOL_DEFS).map((id, index) => ({ id: id, vis: true, ord: index }))
};

function ldS() { 
    try { 
        var s = JSON.parse(localStorage.getItem('tk_s')); 
        if(s) S = Object.assign({}, S, s); 
        Object.keys(TOOL_DEFS).forEach(id => {
            if(!S.tools.find(t => t.id === id)) S.tools.push({ id: id, vis: true, ord: S.tools.length });
        });
    } catch(e){} 
    apS(); 
}
function svS() { localStorage.setItem('tk_s', JSON.stringify(S)); }
function apS() {
    if($('tAC')) $('tAC').classList.toggle('on', S.ac);
    document.documentElement.style.setProperty('--mono', S.fs + 'px');
    if($('fsV')) $('fsV').textContent = S.fs;
    buildNav(); 
}

/* ===== DYNAMIC MENU RENDERING ===== */
function buildNav() {
    let botHTML = '';
    let sortedTools = [...S.tools].sort((a,b) => a.ord - b.ord);
    
    sortedTools.forEach(t => {
        if(!t.vis) return; 
        let d = TOOL_DEFS[t.id]; if(!d) return;
        let act = cpg === t.id ? 'active' : '';
        botHTML += `<button class="ni ${act}" data-nav="${t.id}"><i class="fas ${d.i}"></i><span>${d.l}</span></button>`;
    });
    
    if($('bnavCore')) $('bnavCore').innerHTML = botHTML;
    
    document.querySelectorAll('.ni[data-nav]').forEach(b => { b.onclick = () => nav(b.dataset.nav); });
    
    renderSettingsList();
}

function renderSettingsList() {
    let sorted = [...S.tools].sort((a,b) => a.ord - b.ord);
    let html = `<div class="cust-lst" id="custList">`;
    sorted.forEach((t, i) => {
        let d = TOOL_DEFS[t.id];
        let isTop = i === 0;
        let isBot = i === sorted.length - 1;
        html += `
        <div class="cust-it">
            <div class="cust-drg">
                <button onclick="mvT(${i}, -1)" ${isTop?'style="opacity:0.2;pointer-events:none;"':''}><i class="fas fa-chevron-up"></i></button>
                <button onclick="mvT(${i}, 1)" ${isBot?'style="opacity:0.2;pointer-events:none;"':''}><i class="fas fa-chevron-down"></i></button>
            </div>
            <div class="cust-lbl"><i class="fas ${d.i}"></i> ${d.l}</div>
            <button class="tgl ${t.vis?'on':''}" onclick="tgT('${t.id}')"></button>
        </div>`;
    });
    html += `</div>`;
    if($('settingsCustList')) $('settingsCustList').innerHTML = html;
}

window.tgT = function(id) {
    let t = S.tools.find(x => x.id === id);
    if(t) { t.vis = !t.vis; svS(); buildNav(); }
}
window.mvT = function(index, dir) {
    let sorted = [...S.tools].sort((a,b) => a.ord - b.ord);
    if(index + dir < 0 || index + dir >= sorted.length) return;
    let current = sorted[index]; let target = sorted[index + dir];
    let tempOrd = current.ord; current.ord = target.ord; target.ord = tempOrd;
    svS(); buildNav();
}

/* ===== MODAL SYSTEM ===== */
function openModal(title, htmlContent) {
    if($('modTitle')) $('modTitle').textContent = title;
    if($('modBody')) $('modBody').innerHTML = htmlContent;
    if($('modOv')) $('modOv').classList.add('open');
    cDrw(); 
}
function closeModal() { if($('modOv')) $('modOv').classList.remove('open'); }
onEvent('modClose', 'click', closeModal);
onEvent('modOv', 'click', (e) => { if(e.target.id === 'modOv') closeModal(); });

onEvent('btnAboutApp', 'click', () => openModal(APP_CONTENT.aboutApp.title, APP_CONTENT.aboutApp.html));
onEvent('btnDev', 'click', () => openModal(APP_CONTENT.dev.title, APP_CONTENT.dev.html));
onEvent('btnTerms', 'click', () => openModal(APP_CONTENT.terms.title, APP_CONTENT.terms.html));
onEvent('btnPrivacy', 'click', () => openModal(APP_CONTENT.privacy.title, APP_CONTENT.privacy.html));

/* ===== DOM & UTILS ===== */
function toast(m, t) {
    t = t || 'success';
    var b = $('tB'); if(!b) return;
    var e = document.createElement('div');
    e.className = 'tt ' + t;
    e.innerHTML = `<i class="fas ${t==='success'?'fa-check-circle':t==='error'?'fa-exclamation-circle':'fa-info-circle'}"></i> ${m}`;
    b.appendChild(e);
    setTimeout(() => { e.classList.add('out'); setTimeout(()=>e.remove(), 250); }, 2200);
}

function sO(t, id) {
    if (id === 'NONE') return;
    var e = $(id); if(!e) return;
    e.textContent = t; e.value = t; e.classList.remove('empty');
    e.style.animation = 'none'; void e.offsetHeight; e.style.animation = 'fadeHL 0.3s ease';
    e.dataset.raw = t; 
    if(S.ac) try { navigator.clipboard.writeText(t).then(()=>toast('Copied Output')); } catch(x){}
}

/* ===== FIX 1: IMPROVED UNIVERSAL SHARE FUNCTION ===== */
function shT(id) {
    var e = $(id); if(!e) return;
    var t = e.dataset.raw || e.value || e.textContent; 
    if(!t || e.classList.contains('empty') || t.includes('Waiting for input') || t.includes('Click a')) { 
        toast('Nothing to share', 'error'); 
        return; 
    }
    
    if(navigator.share) { 
        navigator.share({ text: t }).catch(err => { 
            if(err.name !== 'AbortError') {
                // Fallback to copy if share fails but wasn't cancelled by user
                navigator.clipboard.writeText(t);
                toast('Share fallback: Text copied', 'success');
            }
        }); 
    } else { 
        // Fallback for WebViews without share support
        navigator.clipboard.writeText(t);
        toast('Share not supported. Text copied!', 'success'); 
    }
}

function updateStats() {
    try {
        var actInp = document.querySelector('.pg.active textarea');
        if(!actInp || !$('hC') || !$('hW')) return;
        var txt = actInp.value;
        $('hC').textContent = txt.length;
        $('hW').textContent = txt.trim() ? txt.trim().split(/\s+/).length : 0;
        
        if(cpg === 'analyze') {
            let t = $('anaIn').value;
            $('s_ch').textContent = t.length;
            $('s_ch_ns').textContent = t.replace(/\s/g, '').length;
            $('s_wd').textContent = t.trim() ? t.trim().split(/\s+/).length : 0;
            $('s_ln').textContent = t ? t.split('\n').length : 0;
            $('s_pa').textContent = t.trim() ? t.split(/\n\s*\n/).length : 0;
            $('s_by').textContent = new Blob([t]).size + ' B';
            let mins = Math.floor($('s_wd').textContent / 200); let secs = Math.round(($('s_wd').textContent % 200) / (200 / 60));
            $('s_rt').textContent = `${mins}m ${secs}s`;
            let smins = Math.floor($('s_wd').textContent / 130); let ssecs = Math.round(($('s_wd').textContent % 130) / (130 / 60));
            $('s_st').textContent = `${smins}m ${ssecs}s`;
        }
    } catch(e){}
}

/* ===== NAVIGATION CORE ===== */
var cpg = 'style';
function oDrw() { if($('hamBtn')) $('hamBtn').classList.add('open'); if($('drw')) $('drw').classList.add('open'); if($('dov')) $('dov').classList.add('open'); }
function cDrw() { if($('hamBtn')) $('hamBtn').classList.remove('open'); if($('drw')) $('drw').classList.remove('open'); if($('dov')) $('dov').classList.remove('open'); }
onEvent('hamBtn', 'click', () => $('drw').classList.contains('open') ? cDrw() : oDrw());
onEvent('dov', 'click', cDrw);

function nav(p) {
    if(cpg === p) { cDrw(); return; }
    cpg = p;
    document.querySelectorAll('.pg').forEach(e => e.classList.remove('active'));
    var t = $('pg-'+p); if(t) t.classList.add('active');
    
    document.querySelectorAll('.ni').forEach(n => n.classList.toggle('active', n.dataset.nav === p));
    if($('mn')) $('mn').scrollTop = 0; cDrw(); 
    
    var activeNi = document.querySelector(`.ni[data-nav="${p}"]`);
    if(activeNi) activeNi.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    
    if(p === 'text2img') setTimeout(drawT2I, 50); 
    setTimeout(updateStats, 50);
}

/* ===== APP SETTINGS ===== */
onEvent('tAC', 'click', function() { S.ac=!S.ac; this.classList.toggle('on',S.ac); svS(); });
onEvent('fsDec', 'click', function() { S.fs = Math.max(9, S.fs-1); apS(); svS(); });
onEvent('fsInc', 'click', function() { S.fs = Math.min(20, S.fs+1); apS(); svS(); });

// Auto-refresh page on Reset
onEvent('rstBtn', 'click', function() { 
    if(confirm("Wipe all TextKit settings and revert to default?")) { 
        localStorage.removeItem('tk_s'); 
        window.location.reload(true); 
    }
});

/* ===== UNIVERSAL CLEAR & PASTE BUTTON FIX ===== */
const toolIO = [
    {p: 'pasteT2I', c: 'clearT2I', i: 't2iIn'},
    {p: 'pasteSt', c: 'clearSt', i: 'stIn'},
    {p: 'pasteAna', c: 'clearAna', i: 'anaIn'},
    {p: 'pastePlain', c: 'clrPlain', i: 'encPlain'},
    {p: 'pasteCipher', c: 'clrCipher', i: 'encCipher'},
    {p: 'pasteJson', c: 'clearJson', i: 'jsonIn'},
    {p: 'pasteDec', c: 'clearDec', i: 'decIn'},
    {p: 'pasteCase', c: 'clearCase', i: 'caseIn'},
    {p: 'pasteFind', c: 'clearFind', i: 'findIn'},
    {p: 'pasteRep', c: 'clearRep', i: 'repIn'},
    {p: 'pasteCl', c: 'clearCl', i: 'clIn'},
    {p: 'pasteUt', c: 'clearUt', i: 'utilIn'}
];
toolIO.forEach(io => {
    onEvent(io.c, 'click', () => { 
        let el = $(io.i); 
        if(el) { el.value = ''; el.dispatchEvent(new Event('input')); toast('Cleared', 'info'); } 
    });
    onEvent(io.p, 'click', async () => { 
        try { 
            let t = await navigator.clipboard.readText(); 
            let el = $(io.i); 
            if(el && t) { el.value = t; el.dispatchEvent(new Event('input')); toast('Pasted', 'success'); } 
        } catch(e) { toast('Paste failed. Allow permissions.', 'error'); } 
    });
});

/* ===== TEXT TO IMAGE (NEW CANVAS ENGINE WITH DYNAMIC GOOGLE FONTS) ===== */
let t2FontSel = $('t2iFont');
if(t2FontSel) {
    t2FontSel.innerHTML = '';
    T2I_FONTS.sort().forEach(f => {
        let opt = document.createElement('option');
        opt.value = f; opt.textContent = f;
        t2FontSel.appendChild(opt);
    });
}

function loadAndDrawT2I() {
    let fFam = $('t2iFont') ? $('t2iFont').value : 'Space Grotesk';
    let fontId = 'font-' + fFam.replace(/\s+/g, '-').toLowerCase();
    
    if (fFam !== 'Space Grotesk' && !document.getElementById(fontId)) {
        toast('Loading font...', 'info');
        let link = document.createElement('link');
        link.id = fontId;
        link.rel = 'stylesheet';
        link.href = `https://fonts.googleapis.com/css?family=${fFam.replace(/ /g, '+')}&display=swap`;
        document.head.appendChild(link);
        
        let hiddenSpan = document.createElement('span');
        hiddenSpan.style.fontFamily = `"${fFam}", sans-serif`;
        hiddenSpan.style.visibility = 'hidden';
        hiddenSpan.style.position = 'absolute';
        hiddenSpan.textContent = 'A';
        document.body.appendChild(hiddenSpan);
        
        link.onload = () => { 
            setTimeout(drawT2I, 300); // Give browser time to parse CSS
        };
        link.onerror = () => { toast('Font load failed', 'error'); drawT2I(); };
        return;
    }
    drawT2I();
}

function drawT2I() {
    if(!$('t2iCanvas')) return;
    let canvas = $('t2iCanvas');
    let ctx = canvas.getContext('2d');
    let txtRaw = $('t2iIn').value || 'Shyam Kumar Bodhak';
    let bg = $('t2iBg').value;
    let fg = $('t2iFg').value;
    let tbc = $('t2iTbc').value; 
    let tbw = parseInt($('t2iTbw').value) || 0; 
    let fs = parseInt($('t2iFs').value) || 40;
    let pd = parseInt($('t2iPd').value) || 30;
    let isTrans = $('t2iTrans').checked;
    
    let fFam = $('t2iFont') ? $('t2iFont').value : 'Space Grotesk';

    let txt = txtRaw;
    let lines = txt.split('\n');
    
    // IMPORTANT: 'normal' weight used to prevent canvas crashing on fonts without bold weights
    ctx.font = `normal ${fs}px "${fFam}", sans-serif`;
    
    let maxWidth = 0;
    lines.forEach(l => maxWidth = Math.max(maxWidth, ctx.measureText(l).width));

    canvas.width = maxWidth + (pd * 2) + (tbw * 2);
    canvas.height = (lines.length * fs * 1.4) + (pd * 2) + (tbw * 2);

    if(!isTrans) {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    // Must re-apply context settings after resizing canvas
    ctx.font = `normal ${fs}px "${fFam}", sans-serif`;
    ctx.textBaseline = 'top';
    ctx.lineJoin = 'round';
    
    lines.forEach((l, i) => {
        let y = pd + tbw + (i * fs * 1.4);
        let x = pd + tbw;
        if(tbw > 0) {
            ctx.lineWidth = tbw * 2; 
            ctx.strokeStyle = tbc;
            ctx.strokeText(l, x, y);
        }
        ctx.fillStyle = fg;
        ctx.fillText(l, x, y);
    });
}

['t2iIn', 't2iBg', 't2iFg', 't2iTbc', 't2iTbw', 't2iFs', 't2iPd', 't2iTrans'].forEach(id => {
    onEvent(id, 'input', drawT2I);
    onEvent(id, 'change', drawT2I); 
});
onEvent('t2iFont', 'change', loadAndDrawT2I);

onEvent('shImage', 'click', () => {
    let canvas = $('t2iCanvas');
    if(!canvas) return;
    canvas.toBlob((blob) => {
        if(navigator.share) {
            const file = new File([blob], 'TextKit_Image.png', { type: 'image/png' });
            navigator.share({
                title: 'TextKit Image',
                files: [file]
            }).catch(err => {
                if (err.name !== 'AbortError') toast('Share failed or not supported', 'error');
            });
        } else {
            toast('Web Share API not supported on this device', 'error');
        }
    }, 'image/png');
});

/* ===== FIX 2: IMPROVED IMAGE DOWNLOAD (APPEND TO DOM FOR WEBVIEWS) ===== */
onEvent('dlPng', 'click', () => {
    let link = document.createElement('a'); 
    link.download = `TextKit_Image_${Date.now()}.png`;
    link.href = $('t2iCanvas').toDataURL('image/png'); 
    document.body.appendChild(link); // Added fix for WebViews
    link.click(); 
    document.body.removeChild(link);
    toast('PNG Downloaded');
});

onEvent('dlJpg', 'click', () => {
    let link = document.createElement('a'); 
    link.download = `TextKit_Image_${Date.now()}.jpg`;
    let tempCanvas = document.createElement('canvas');
    tempCanvas.width = $('t2iCanvas').width;
    tempCanvas.height = $('t2iCanvas').height;
    let tempCtx = tempCanvas.getContext('2d');
    tempCtx.fillStyle = $('t2iTrans').checked ? '#FFFFFF' : $('t2iBg').value;
    tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
    tempCtx.drawImage($('t2iCanvas'), 0, 0);
    
    link.href = tempCanvas.toDataURL('image/jpeg', 0.9); 
    document.body.appendChild(link); // Added fix for WebViews
    link.click(); 
    document.body.removeChild(link);
    toast('JPG Downloaded');
});

/* ===== WHATSAPP SPOILER ===== */
onEvent('goSpoil', 'click', () => {
    let vis = $('spoilVis').value || 'Shyam Kumar Bodhak'; 
    let hid = $('spoilHid').value;
    if(!hid) { toast('Enter hidden text', 'error'); return; }
    
    let separator = '\u200B\u200E'.repeat(4000); 
    let result = vis + ' ' + separator + '\n\n' + hid;
    
    sO(result, 'spoilOut');
    toast('Spoiler Generated!', 'success');
});

/* ===== CUSTOM PASSWORD ENGINE ===== */
function calcStrength(pwd) {
    let score = 0;
    if (!pwd) return { text: "---", color: "var(--fg3)", w: 0 };
    if (pwd.length >= 6) score += 1;
    if (pwd.length >= 10) score += 1;
    if (pwd.length >= 14) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[a-z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

    let w = Math.min(100, (pwd.length / 24) * 100);
    if (score < 3) return { text: "WEAK", color: "var(--err)", w: Math.max(15, w*0.3) };
    if (score < 5) return { text: "MODERATE", color: "var(--acc-l)", w: Math.max(30, w*0.6) };
    if (score < 7) return { text: "STRONG", color: "var(--ok)", w: Math.max(60, w*0.9) };
    return { text: "VERY STRONG", color: "#3b82f6", w: 100 }; 
}

onEvent('passIn', 'input', function() {
    let pwd = this.value;
    let st = calcStrength(pwd);
    $('passStrengthText').textContent = 'Strength: ' + st.text;
    $('passStrengthText').style.color = st.color;
    $('passStrengthBar').style.background = st.color;
    $('passStrengthBar').style.width = st.w + '%';
    $('passStrengthBar').style.boxShadow = `0 0 10px ${st.color}`;
});

onEvent('goPass', 'click', () => {
    let len = parseInt($('passLen').value) || 16;
    let c = "";
    if($('chkUpper').checked) c += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if($('chkLower').checked) c += "abcdefghijklmnopqrstuvwxyz";
    if($('chkNum').checked) c += "0123456789";
    if($('chkSym').checked) c += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    if(!c) { toast("Select at least one character type!", "error"); return; }
    
    let pwd = Array.from({length:len},()=>c[Math.floor(Math.random()*c.length)]).join('');
    $('passIn').value = pwd;
    $('passIn').dispatchEvent(new Event('input'));
    
    if(S.ac) try { navigator.clipboard.writeText(pwd).then(()=>toast('Generated & Copied!', 'success')); } catch(x){}
    else toast("Password Generated", "success");
});

onEvent('cpPass', 'click', () => {
    let p = $('passIn').value;
    if(p) { navigator.clipboard.writeText(p); toast("Copied", "success"); }
});

/* ===== ID GENERATOR & MULTI-DECODER ===== */
onEvent('btnGenId', 'click', () => {
    let type = $('idGenType').value;
    let qty = parseInt($('idGenQty').value) || 1;
    if(qty < 1) qty = 1; if(qty > 1000) qty = 1000;
    let isUpper = $('idGenUpper').checked;
    let out = [];
    
    for(let i=0; i<qty; i++) {
        let id = "";
        if(type === 'uuid4') {
            id = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c=>{let r=Math.random()*16|0,v=c==='x'?r:(r&0x3|0x8);return v.toString(16);});
        } else if(type === 'uuid7') {
            const t = Date.now();
            const hexTime = t.toString(16).padStart(12, '0');
            const r1 = Math.floor(Math.random() * 0x1000).toString(16).padStart(3, '0');
            const r2 = Math.floor(Math.random() * 0x40000000 + 0x80000000).toString(16).padStart(4, '0');
            const r3 = Math.floor(Math.random() * 0x1000000000000).toString(16).padStart(12, '0');
            id = `${hexTime.substring(0,8)}-${hexTime.substring(8,12)}-7${r1}-${r2}-${r3}`;
        } else if(type === 'ulid') {
            const E = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
            let tm = Date.now();
            for(let j=0;j<10;j++){id=E[tm%32]+id;tm=Math.floor(tm/32);}
            for(let j=0;j<16;j++){id+=E[Math.floor(Math.random()*32)];}
        } else if(type === 'nanoid') {
            let c="_-0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
            id = Array.from({length:21},()=>c[Math.floor(Math.random()*64)]).join('');
        } else if(type === 'mac') {
            id = "XX:XX:XX:XX:XX:XX".replace(/X/g, () => "0123456789ABCDEF".charAt(Math.floor(Math.random() * 16)));
        }
        if(isUpper) id = id.toUpperCase();
        out.push(id);
    }
    $('idGenOut').value = out.join('\n');
    toast(`Generated ${qty} IDs`, 'success');
});

onEvent('btnClearId', 'click', () => { $('idGenOut').value = ''; });
onEvent('btnCopyId', 'click', () => { 
    let t = $('idGenOut').value;
    if(t) { navigator.clipboard.writeText(t); toast('Copied!', 'success'); }
});

// Powerful Multi-Line ID Decoder (Table format)
onEvent('btnDecodeId', 'click', () => {
    let rawInput = $('idDecodeIn').value.trim();
    let lines = rawInput.split('\n').filter(l => l.trim() !== "");
    
    if(lines.length === 0) {
        $('idDecodeOut').innerHTML = "<div style='color:var(--err); text-align:center; padding: 10px;'>Error: Paste ID(s) first to decode.</div>";
        return;
    }

    let html = "";
    lines.forEach(id => {
        id = id.trim();
        let hex = id.replace(/[-:]/g, '').toLowerCase(); 

        html += `<table style="width:100%; border-collapse:collapse; margin-bottom:16px; font-family:monospace; font-size:12px; border:1px solid var(--brd-s); background: rgba(0,0,0,0.3);">`;
        html += `<tr><th style="padding:10px; border:1px solid var(--brd-s); color:var(--acc); width:30%; text-align:left;">Input</th><td style="padding:10px; border:1px solid var(--brd-s); color:var(--fg); background:rgba(255,255,255,0.02); word-break:break-all;">${id}</td></tr>`;

        if(id.length === 26 && /^[0-9A-Z]{26}$/i.test(id)) { 
            const E = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
            let time = 0; let valid = true;
            for (let i=0; i<10; i++) {
                let val = E.indexOf(id[i].toUpperCase());
                if(val===-1) valid = false;
                time = time * 32 + val;
            }
            if(valid) {
                html += `<tr><th style="padding:10px; border:1px solid var(--brd-s); color:var(--acc); text-align:left;">Type</th><td style="padding:10px; border:1px solid var(--brd-s); color:var(--fg);">ULID (Sortable)</td></tr>`;
                html += `<tr><th style="padding:10px; border:1px solid var(--brd-s); color:var(--acc); text-align:left;">Timestamp</th><td style="padding:10px; border:1px solid var(--brd-s); color:var(--fg);">${new Date(time).toLocaleString()}</td></tr>`;
                html += `<tr><th style="padding:10px; border:1px solid var(--brd-s); color:var(--acc); text-align:left;">Randomness</th><td style="padding:10px; border:1px solid var(--brd-s); color:var(--fg); word-break:break-all;">${id.substring(10)}</td></tr>`;
            } else {
                html += `<tr><th style="padding:10px; border:1px solid var(--brd-s); color:var(--acc); text-align:left;">Status</th><td style="padding:10px; border:1px solid var(--brd-s); color:var(--err);">Invalid ULID Characters</td></tr>`;
            }
        } else if(id.length === 36 && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) { 
            let v = id.charAt(14);
            let variant = "RFC 9562 / RFC 4122";
            let verStr = `v${v}`;
            
            if(v === '4') verStr = "v4 (Random)";
            if(v === '7') {
                verStr = "v7 (Time-ordered)";
                let hexTime = id.substring(0,8) + id.substring(9,13);
                let time = parseInt(hexTime, 16);
                html += `<tr><th style="padding:10px; border:1px solid var(--brd-s); color:var(--acc); text-align:left;">Timestamp</th><td style="padding:10px; border:1px solid var(--brd-s); color:var(--fg);">${new Date(time).toLocaleString()}</td></tr>`;
            }
            
            html += `<tr><th style="padding:10px; border:1px solid var(--brd-s); color:var(--acc); text-align:left;">Version</th><td style="padding:10px; border:1px solid var(--brd-s); color:var(--fg);">${verStr}</td></tr>`;
            html += `<tr><th style="padding:10px; border:1px solid var(--brd-s); color:var(--acc); text-align:left;">Variant</th><td style="padding:10px; border:1px solid var(--brd-s); color:var(--fg);">${variant}</td></tr>`;
            html += `<tr><th style="padding:10px; border:1px solid var(--brd-s); color:var(--acc); text-align:left;">Hex</th><td style="padding:10px; border:1px solid var(--brd-s); color:var(--fg); word-break:break-all;">${hex}</td></tr>`;
            html += `<tr><th style="padding:10px; border:1px solid var(--brd-s); color:var(--acc); text-align:left;">Bytes</th><td style="padding:10px; border:1px solid var(--brd-s); color:var(--fg);">16 bytes (128 bits)</td></tr>`;
        } else if (id.length === 21 && /^[-_A-Za-z0-9]{21}$/.test(id)) {
            html += `<tr><th style="padding:10px; border:1px solid var(--brd-s); color:var(--acc); text-align:left;">Type</th><td style="padding:10px; border:1px solid var(--brd-s); color:var(--fg);">Nano ID</td></tr>`;
            html += `<tr><th style="padding:10px; border:1px solid var(--brd-s); color:var(--acc); text-align:left;">Alphabet</th><td style="padding:10px; border:1px solid var(--brd-s); color:var(--fg);">- _ A-Z a-z 0-9</td></tr>`;
            html += `<tr><th style="padding:10px; border:1px solid var(--brd-s); color:var(--acc); text-align:left;">Size</th><td style="padding:10px; border:1px solid var(--brd-s); color:var(--fg);">21 chars (126 bits)</td></tr>`;
        } else if (/^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/.test(id)) {
            html += `<tr><th style="padding:10px; border:1px solid var(--brd-s); color:var(--acc); text-align:left;">Type</th><td style="padding:10px; border:1px solid var(--brd-s); color:var(--fg);">MAC Address (EUI-48)</td></tr>`;
            html += `<tr><th style="padding:10px; border:1px solid var(--brd-s); color:var(--acc); text-align:left;">Format</th><td style="padding:10px; border:1px solid var(--brd-s); color:var(--fg);">Hexadecimal</td></tr>`;
            html += `<tr><th style="padding:10px; border:1px solid var(--brd-s); color:var(--acc); text-align:left;">Size</th><td style="padding:10px; border:1px solid var(--brd-s); color:var(--fg);">6 bytes (48 bits)</td></tr>`;
        } else {
            html += `<tr><th style="padding:10px; border:1px solid var(--brd-s); color:var(--acc); text-align:left;">Status</th><td style="padding:10px; border:1px solid var(--brd-s); color:var(--err);">Unknown Format</td></tr>`;
        }
        html += `</table>`;
    });

    $('idDecodeOut').innerHTML = html;
    toast(`Analyzed ${lines.length} IDs`, 'success');
});

/* ===== UNIFIED ENCODER / DECODER ===== */
const algos = {
    base64: { e: t=>btoa(unescape(encodeURIComponent(t))), d: t=>decodeURIComponent(escape(atob(t))) },
    url: { e: t=>encodeURIComponent(t), d: t=>decodeURIComponent(t) },
    html: { e: t=>t.replace(/[\u00A0-\u9999<>\&]/g, i => '&#'+i.charCodeAt(0)+';'), d: t=>{let e=document.createElement('textarea'); e.innerHTML=t; return e.value;} },
    binary: { e: t=>Array.from(t).map(c=>c.charCodeAt(0).toString(2).padStart(8,'0')).join(' '), d: t=>t.split(' ').map(b=>String.fromCharCode(parseInt(b,2))).join('') },
    hex: { e: t=>Array.from(t).map(c=>c.charCodeAt(0).toString(16).padStart(2,'0')).join(' '), d: t=>t.split(' ').map(h=>String.fromCharCode(parseInt(h,16))).join('') },
    octal: { e: t=>Array.from(t).map(c=>c.charCodeAt(0).toString(8).padStart(3,'0')).join(' '), d: t=>t.split(' ').map(o=>String.fromCharCode(parseInt(o,8))).join('') },
    rot13: { e: t=>t.replace(/[a-zA-Z]/g,c=>String.fromCharCode((c<="Z"?90:122)>=(c=c.charCodeAt(0)+13)?c:c-26)), d: t=>t.replace(/[a-zA-Z]/g,c=>String.fromCharCode((c<="Z"?90:122)>=(c=c.charCodeAt(0)+13)?c:c-26)) }
};

onEvent('btnEncode', 'click', () => {
    let t = $('encPlain').value; if(!t) { toast('Enter plain text', 'error'); return; }
    let a = $('encAlgo').value;
    try { $('encCipher').value = algos[a].e(t); toast('Encoded', 'success'); } catch(e) { toast('Encode error', 'error'); }
});
onEvent('btnDecode', 'click', () => {
    let t = $('encCipher').value; if(!t) { toast('Enter encoded data', 'error'); return; }
    let a = $('encAlgo').value;
    try { $('encPlain').value = algos[a].d(t); toast('Decoded', 'success'); } catch(e) { toast('Decode error', 'error'); }
});

/* ===== FANCY TEXT ENGINE (220+ STYLES GENERATOR) ===== */
function mapStr(t,oA,oa,o0,ex){return Array.from(t).map(c=>{let cp=c.codePointAt(0);let r=c;if(cp>=65&&cp<=90&&oA!==null)r=String.fromCodePoint(cp-65+oA);else if(cp>=97&&cp<=122&&oa!==null)r=String.fromCodePoint(cp-97+oa);else if(cp>=48&&cp<=57&&o0!==null)r=String.fromCodePoint(cp-48+o0);if(ex&&ex[r])return ex[r];return r;}).join('');}
const exScr={'\u1D49D':'\u212C','\u1D4A0':'\u2130','\u1D4A1':'\u2131','\u1D4A3':'\u210B','\u1D4A4':'\u2110','\u1D4A7':'\u2112','\u1D4A8':'\u2133','\u1D4AD':'\u211B','\u1D4BA':'\u212F','\u1D4BC':'\u210A','\u1D4C1':'\u2113'};
const exFrk={'\u1D506':'\u212D','\u1D507':'\u210C','\u1D508':'\u2111','\u1D513':'\u211C','\u1D51B':'\u2128'};
const exDbl={'\u1D53A':'\u2102','\u1D53D':'\u210D','\u1D545':'\u2115','\u1D547':'\u2119','\u1D548':'\u211A','\u1D549':'\u211D','\u1D551':'\u2124'};
const subMap=c=>({'a':'ₐ','e':'ₑ','h':'ₕ','i':'ᵢ','j':'ⱼ','k':'ₖ','l':'ₗ','m':'ₘ','n':'ₙ','o':'ₒ','p':'ₚ','r':'ᵣ','s':'ₛ','t':'ₜ','u':'ᵤ','v':'ᵥ','x':'ₓ','0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'}[c]||c);
const supMap=c=>({'a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','f':'ᶠ','g':'ᵍ','h':'ʰ','i':'ⁱ','j':'ʲ','k':'ᵏ','l':'ˡ','m':'ᵐ','n':'ⁿ','o':'ᵒ','p':'ᵖ','q':'ᵠ','r':'ʳ','s':'ˢ','t':'ᵗ','u':'ᵘ','v':'ᵛ','w':'ʷ','x':'ˣ','y':'ʸ','z':'ᶻ','A':'ᴬ','B':'ᴮ','C':'ᶜ','D':'ᴰ','E':'ᴱ','F':'ᶠ','G':'ᴳ','H':'ᴴ','I':'ᴵ','J':'ᴶ','K':'ᴷ','L':'ᴸ','M':'ᴹ','N':'ᴺ','O':'ᴼ','P':'ᴾ','Q':'ᴼ','R':'ᴿ','S':'ˢ','T':'ᵀ','U':'ᵁ','V':'ⱽ','W':'ᵂ','X':'ˣ','Y':'ʸ','Z':'ᶻ','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'}[c]||c);
const scMap=c=>({'a':'ᴀ','b':'ʙ','c':'ᴄ','d':'ᴅ','e':'ᴇ','f':'ғ','g':'ɢ','h':'ʜ','i':'ɪ','j':'ᴊ','k':'ᴋ','l':'ʟ','m':'ᴍ','n':'ɴ','o':'ᴏ','p':'ᴘ','q':'ǫ','r':'ʀ','s':'s','t':'ᴛ','u':'ᴜ','v':'ᴠ','w':'ᴡ','x':'x','y':'ʏ','z':'ᴢ'}[c.toLowerCase()]||c);
const revMap=c=>({'a':'ɐ','b':'q','c':'ɔ','d':'p','e':'ǝ','f':'ɟ','g':'ƃ','h':'ɥ','i':'ᴉ','j':'ɾ','k':'ʞ','l':'l','m':'ɯ','n':'u','o':'o','p':'d','q':'b','r':'ɹ','s':'s','t':'ʇ','u':'n','v':'ʌ','w':'ʍ','y':'ʎ','A':'∀','C':'Ↄ','E':'Ǝ','F':'Ⅎ','G':'⅁','L':'˥','P':'d','T':'┴','U':'∩','V':'Λ','Y':'⅄'}[c]||c);
const leetMap=c=>({'a':'4','b':'8','e':'3','i':'1','o':'0','s':'5','t':'7','z':'2'}[c.toLowerCase()]||c);
const greekMap=c=>({'a':'α','b':'β','c':'¢','d':'δ','e':'ε','f':'ƒ','g':'g','h':'h','i':'ι','j':'j','k':'κ','l':'ℓ','m':'м','n':'η','o':'σ','p':'ρ','q':'q','r':'я','s':'ѕ','t':'т','u':'υ','v':'ν','w':'ω','x':'x','y':'у','z':'z'}[c.toLowerCase()]||c);
const cyrMap=c=>({'a':'а','b':'в','c':'с','d':'d','e':'е','f':'f','g':'g','h':'н','i':'і','j':'ј','k':'к','l':'l','m':'м','n':'п','o':'о','p':'р','q':'q','r':'г','s':'ѕ','t':'т','u':'u','v':'v','w':'w','x':'х','y':'у','z':'z'}[c.toLowerCase()]||c);
const sorcMap=c=>({'a':'ค','b':'в','c':'८','d':'๔','e':'є','f':'Բ','g':'૭','h':'ɧ','i':'ɿ','j':'ʆ','k':'қ','l':'Ն','m':'ɱ','n':'Ո','o':'૦','p':'ƿ','q':'૧','r':'Ր','s':'ร','t':'੮','u':'υ','v':'౮','w':'ω','x':'૪','y':'ע','z':'ઽ'}[c.toLowerCase()]||c);
const currMap=c=>({'a':'₳','b':'฿','c':'¢','d':'₯','e':'€','f':'₣','g':'₲','h':'ℋ','i':'ł','j':'J','k':'₭','l':'£','m':'ℳ','n':'₦','o':'O','p':'₱','q':'Q','r':'₹','s':'$','t':'₮','u':'U','v':'V','w':'₩','x':'X','y':'¥','z':'Z'}[c.toLowerCase()]||c);

const B=[
    {n:'Normal',f:t=>t},
    {n:'Bold Serif',f:t=>mapStr(t,0x1D400,0x1D41A,0x1D7CE)},
    {n:'Italic Serif',f:t=>mapStr(t,0x1D434,0x1D44E,null)},
    {n:'Bold Italic',f:t=>mapStr(t,0x1D468,0x1D482,null)},
    {n:'Sans Serif',f:t=>mapStr(t,0x1D5A0,0x1D5BA,0x1D7E2)},
    {n:'Bold Sans',f:t=>mapStr(t,0x1D5D4,0x1D5EE,0x1D7EC)},
    {n:'Italic Sans',f:t=>mapStr(t,0x1D608,0x1D622,null)},
    {n:'Monospace',f:t=>mapStr(t,0x1D670,0x1D68A,0x1D7F6)},
    {n:'Script',f:t=>mapStr(t,0x1D49C,0x1D4B6,null,exScr)},
    {n:'Bold Script',f:t=>mapStr(t,0x1D4D0,0x1D4EA,null)},
    {n:'Fraktur',f:t=>mapStr(t,0x1D504,0x1D51E,null,exFrk)},
    {n:'Bold Fraktur',f:t=>mapStr(t,0x1D568,0x1D582,null)},
    {n:'Double Struck',f:t=>mapStr(t,0x1D538,0x1D552,0x1D7D8,exDbl)},
    {n:'Small Caps',f:t=>t.replace(/[a-zA-Z]/g,scMap)},
    {n:'Superscript',f:t=>t.replace(/[a-zA-Z0-9]/g,supMap)},
    {n:'Subscript',f:t=>t.replace(/[a-zA-Z0-9]/g,subMap)},
    {n:'Upside Down',f:t=>Array.from(t).reverse().map(revMap).join('')},
    {n:'Fullwidth',f:t=>Array.from(t).map(c=>{let cp=c.codePointAt(0);if(cp>=33&&cp<=126)return String.fromCodePoint(0xFF01+(cp-33));if(cp===32)return '\u3000';return c;}).join('')},
    {n:'Leetspeak',f:t=>t.replace(/[a-zA-Z]/g,leetMap)},
    {n:'Greek Style',f:t=>t.replace(/[a-zA-Z]/g,greekMap)},
    {n:'Cyrillic Style',f:t=>t.replace(/[a-zA-Z]/g,cyrMap)},
    {n:'Sorcerer',f:t=>t.replace(/[a-zA-Z]/g,sorcMap)},
    {n:'Currency',f:t=>t.replace(/[a-zA-Z]/g,currMap)},
    {n:'Parenthesized',f:t=>t.replace(/[a-zA-Z0-9]/g,c=>`(${c})`)}
];

const D=[
    {n:'',f:t=>t},
    {n:'+ Underline',f:t=>Array.from(t).map(c=>(c.codePointAt(0)<32)?c:c+'\u0332').join('')},
    {n:'+ Strikethrough',f:t=>Array.from(t).map(c=>(c.codePointAt(0)<32)?c:c+'\u0336').join('')},
    {n:'+ Squiggle',f:t=>Array.from(t).map(c=>(c.codePointAt(0)<32)?c:c+'\u035F').join('')},
    {n:'+ Cross',f:t=>Array.from(t).map(c=>(c.codePointAt(0)<32)?c:c+'\u033D').join('')},
    {n:'+ Overline',f:t=>Array.from(t).map(c=>(c.codePointAt(0)<32)?c:c+'\u0305').join('')},
    {n:'+ Sparkles',f:t=>Array.from(t).map(c=>c===' '?' ':'\u2728'+c+'\u2728').join('')},
    {n:'+ Brackets',f:t=>`\u3010 ${t} \u3011`}
];

var US=[];
B.forEach(b=>{
    D.forEach(d=>{
        if(b.n==='Normal'&&d.n==='')return;
        US.push({name:b.n+' '+d.n,cat:'Typography',fn:t=>d.f(b.f(t))});
    });
});

US.push({name:'Circled',cat:'Special',fn:t=>mapStr(t,0x24B6,0x24D0,0x2460).replace(/0/g,'⓪')});
US.push({name:'Negative Circled',cat:'Special',fn:t=>mapStr(t,0x1F150,0x1F150,0x2776).replace(/0/g,'⓿')});
US.push({name:'Squared',cat:'Special',fn:t=>mapStr(t,0x1F130,0x1F130,null)});
US.push({name:'Negative Squared',cat:'Special',fn:t=>mapStr(t,0x1F170,0x1F170,null)});
US.push({name:'Regional Indicator',cat:'Special',fn:t=>Array.from(t.toUpperCase()).map(c=>{let cp=c.codePointAt(0);return(cp>=65&&cp<=90)?String.fromCodePoint(0x1F1E6+(cp-65))+' ':c;}).join('')});

function genStyles() { 
    try { 
        var t = $('stIn').value, c = $('stRes'); 
        if(!t.trim()) { 
            c.innerHTML = '<div class="se">Type something to generate 200+ true Unicode styles</div>'; 
            return; 
        } 
        c.innerHTML = ''; 
        let batch = document.createDocumentFragment(); 
        US.forEach((st, idx) => { 
            var cd = document.createElement('div'); cd.className='sc'; cd.style.animationDelay = (Math.min(idx, 50)*5)+'ms'; 
            var top = document.createElement('div'); top.className='sc-top'; 
            var lb = document.createElement('div'); lb.className='sc-lbl'; lb.textContent = st.name.replace(' +',''); 
            var cs = document.createElement('span'); cs.className='sc-cat'; cs.textContent = st.cat; lb.appendChild(cs); 
            var acts = document.createElement('div'); acts.className='sc-acts'; 
            var cpb = document.createElement('button'); cpb.className='sc-btn'; cpb.title='Copy'; cpb.innerHTML = '<i class="fas fa-copy"></i>'; 
            var shb = document.createElement('button'); shb.className='sc-btn'; shb.title='Share'; shb.innerHTML = '<i class="fas fa-share-alt"></i>'; 
            acts.appendChild(cpb); acts.appendChild(shb); top.appendChild(lb); top.appendChild(acts); 
            var tx = document.createElement('div'); tx.className='sc-txt'; 
            var rawText = t; try { rawText = st.fn(t); } catch(e){} 
            tx.textContent = rawText; cd.dataset.raw = rawText; 
            var doCp = () => { 
                var txt = cd.dataset.raw; 
                if(navigator.clipboard) { 
                    navigator.clipboard.writeText(txt).then(()=>{ toast('Copied','success'); flC(cd, cpb); }).catch(()=>fbCp(txt, cd, cpb)); 
                } else { 
                    fbCp(txt, cd, cpb); 
                } 
            }; 
            shb.onclick = (e)=>{ e.stopPropagation(); var txt = cd.dataset.raw; if(navigator.share) navigator.share({text:txt}).catch(err=>{if(err.name!=='AbortError')doCp()}); else doCp(); }; 
            cpb.onclick = (e)=>{ e.stopPropagation(); doCp(); }; 
            tx.onclick = doCp; cd.appendChild(top); cd.appendChild(tx); batch.appendChild(cd); 
        }); 
        c.appendChild(batch); 
    } catch(e) { console.error("Generator Error", e); } 
}

function fbCp(t, cd, btn) { 
    var a=document.createElement('textarea'); a.value=t; a.style.cssText='position:fixed;opacity:0;left:-9999px'; document.body.appendChild(a); a.select(); 
    try{ document.execCommand('copy'); toast('Copied','success'); if(cd)flC(cd,btn); }catch(e){toast('Failed','error');} document.body.removeChild(a); 
}

function flC(cd, btn) { 
    cd.classList.add('cpd','cfl'); 
    if(btn) { btn.classList.add('done'); btn.innerHTML='<i class="fas fa-check"></i>'; } 
    setTimeout(()=>{ cd.classList.remove('cpd','cfl'); if(btn){ btn.classList.remove('done'); btn.innerHTML='<i class="fas fa-copy"></i>'; } }, 800); 
}

onEvent('cpAllSt', 'click', () => { 
    var t=$('stIn').value; if(!t.trim()){toast('Enter text','error');return;} 
    var ls=[]; US.forEach(s=>{ try{ls.push(s.name.replace(' +','') +': '+s.fn(t));}catch(e){} }); 
    var o=ls.join('\n'); 
    if(navigator.clipboard) navigator.clipboard.writeText(o).then(()=>toast('All copied','success')).catch(()=>fbCp(o)); 
    else fbCp(o); 
});

function rGrid(cid, tools, iid, oid) { 
    var g=$(cid); if(!g) return; 
    tools.forEach(t=>{ 
        var b=document.createElement('button'); b.className='cb'; b.innerHTML=`<div class="ci"><i class="fas ${t.icon}"></i></div><div class="ct">${t.label}</div>`; 
        b.onclick=()=>{ 
            var tx = ''; if(iid === 'NONE') tx = ''; else { tx=$(iid).value; if(!tx.trim() && iid !== 'decIn'){toast('Enter text','error');return;} } 
            try{ var r=t.fn(tx); sO(r, oid); toast('Done','success'); } catch(e){} 
        }; 
        g.appendChild(b); 
    }); 
}

rGrid('blankG', [
    {label:'Hangul Filler', icon:'fa-border-none', fn:t=>'\u3164'.repeat(Math.max(1, parseInt($('blankNum').value)||1))}, 
    {label:'Braille Pattern Blank', icon:'fa-braille', fn:t=>'\u2800'.repeat(Math.max(1, parseInt($('blankNum').value)||1))}, 
    {label:'Zero Width Space', icon:'fa-compress-alt', fn:t=>'\u200B'.repeat(Math.max(1, parseInt($('blankNum').value)||1))}, 
    {label:'Zero Width Joiner', icon:'fa-link', fn:t=>'\u200D'.repeat(Math.max(1, parseInt($('blankNum').value)||1))}
], 'NONE', 'blankOut');

rGrid('jsonG', [
    {label:'Format (2 Spaces)', icon:'fa-indent', fn:t=>JSON.stringify(JSON.parse(t), null, 2)}, 
    {label:'Format (4 Spaces)', icon:'fa-align-right', fn:t=>JSON.stringify(JSON.parse(t), null, 4)}, 
    {label:'Minify (Compact)', icon:'fa-compress-alt', fn:t=>JSON.stringify(JSON.parse(t))}, 
    {label:'Escape String', icon:'fa-quote-right', fn:t=>JSON.stringify(t)}, 
    {label:'Unescape String', icon:'fa-quote-left', fn:t=>{let p=JSON.parse(t); return typeof p==='string'?p:t;}}
], 'jsonIn', 'jsonOut');

const DEC=[]; 
const prs=[
    ["꧁༺","༻꧂"],["★彡","彡★"],["ıllıllı","ıllıllı"],["*•.¸♡","♡¸.•*"],["【☆】","【☆】"],["•?((¯°·._.•","•._.·°¯))؟•"],
    ["(¯`·.¸¸.->","<-.¸¸.·´¯)"],["ʕ•ᴥ•ʔ","ʕ•ᴥ•ʔ"],["▀▄▀▄▀▄","▄▀▄▀▄▀"],["▌│█║▌║▌║","║▌║▌║█│▌"],["×º°”˜`”°º×","×º°”˜`”°º×"],
    ["╰☆☆","☆☆╮"],["★·.·´¯`·.·★","★·.·´¯`·.·★"],["˜”*°•.˜”*°•","•°*”˜.•°*”˜"],["🎀","🎀"],["•´¯`•.",".•´¯`•"],
    ["♔","♔"],["╚»★«╝","╚»★«╝"],["(-_-)","(-_-)"],["»-(¯`·.·´¯)->","<-(¯`·.·´¯)-«"],["Oº°‘¨","¨‘°ºO"],
    ["••¤(`×","×´)¤••"],["—(••÷[","]÷••)—"],["☆(##)","(##)☆"],["(>‿◠)✌","✌(◠‿<)"],["≧◠ᴥ◠≦✊","≧◠ᴥ◠≦✊"],
    ["ミ★","★彡"],[".•°¤*(¯`★´¯)*¤°","°¤*(¯´★`¯)*¤°•."],["´º´•»","«•´º´"],["|!¤*'~``~'*¤!|","|!¤*'~``~'*¤!|"],
    ["♥","♥"],["(◍•ᴗ•◍)❤","❤(◍•ᴗ•◍)"],["(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧","✧ﾟ･:*ヽ(◕ヮ◕ヽ)"],["♩✧♪●♩○♬☆","☆♬○♩●♪✧♩"],
    ["✧○ꊞ○✧","✧○ꊞ○✧"],["༶•┈┈⛧┈♛","♛┈⛧┈┈•༶"],["ₓ˚. ୭ ˚○◦˚.","˚◦○˚ ୧ .˚ₓ"],["*+:｡.｡","｡.｡:+*"],
    ["☆.｡.:* ","  .｡.:*☆"],["••.•´¯`•.••","••.•´¯`•.••"],["*´¯`*.¸¸.*´¯`*","*´¯`*.¸¸.*´¯`*"],
    ["(¯`·._.··¸.-~*´¨¯¨`*·~-.,",",.-~*´¨¯¨`*·~-.¸··._.·´¯)"],["~²ºº²~","~²ºº²~"],["._|.<(+_+)>.|_.","._|.<(+_+)>.|_."],
    ["..|..|(¯`·._.·","·._.·´¯)|..|.."],["ºO•☆.•´¯`•.¸¸.",".¸¸.•´¯`•.☆•Oº"]
];

const emj=["🔥","✨","🌟","💎","👑","⚡","☄️","🌺","🌸","🌹","🌷","🍀","🌻","🥀","🍁"]; 
const ab=["█","▓","▒","░","■","□","▢","▣","▤","▥","▦","▧","▨","▩","▪","▫","▬","▭","▮","▯","▰","▱","▲","△","▴","▵","▶","▷","▸","▹","►","▻","▼","▽","▾","▿","◀","◁","◂","◃","◄","◅","◆","◇","◈","◉","◊","○","◌","◍","◎","●","◐","◑","◒","◓","◔","◕","◖","◗"];

prs.forEach((p,i)=>{DEC.push({label:'Kaomoji '+(i+1),icon:'fa-magic',fn:t=>`${p[0]} ${t} ${p[1]}`});}); 
emj.forEach((e,i)=>{
    DEC.push({label:'Emoji Wings '+(i+1),icon:'fa-star',fn:t=>`${e}━(*｀∀´*)ノ ${t} ヾ(*´∀｀*)━${e}`}); 
    DEC.push({label:'Sparkle '+(i+1),icon:'fa-star',fn:t=>`${e} .•*¨*•.¸♪ ${t} ♪¸.•*¨*•. ${e}`});
}); 
ab.forEach((a,i)=>{
    DEC.push({label:'Border '+(i+1),icon:'fa-border-none',fn:t=>`${a.repeat(3)} ${t} ${a.repeat(3)}`}); 
    DEC.push({label:'Block '+(i+1),icon:'fa-square',fn:t=>`【${a}】 ${t} 【${a}】`});
});
rGrid('decG', DEC, 'decIn', 'decOut');

rGrid('caseG', [
    {label:'UPPERCASE', icon:'fa-arrow-up', fn:t=>t.toUpperCase()}, 
    {label:'lowercase', icon:'fa-arrow-down', fn:t=>t.toLowerCase()}, 
    {label:'Capitalize', icon:'fa-font', fn:t=>t.replace(/\b\w/g,c=>c.toUpperCase())}, 
    {label:'Title Case', icon:'fa-heading', fn:t=>t.toLowerCase().replace(/\b(a|an|the|and|but|or|for|nor|on|at|to|from|by)\b/gi, c=>c).replace(/(^\w|\b\w)/g, c=>c.toUpperCase())}, 
    {label:'Sentence case', icon:'fa-align-left', fn:t=>t.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g,c=>c.toUpperCase())}, 
    {label:'camelCase', icon:'fa-code', fn:t=>t.replace(/[^a-zA-Z0-9]/g,' ').split(/\s+/).filter(Boolean).map((w,i)=>i?w[0].toUpperCase()+w.slice(1).toLowerCase():w.toLowerCase()).join('')}, 
    {label:'snake_case', icon:'fa-minus', fn:t=>t.replace(/[^a-zA-Z0-9]/g,' ').split(/\s+/).filter(Boolean).join('_').toLowerCase()}, 
    {label:'kebab-case', icon:'fa-grip-lines', fn:t=>t.replace(/[^a-zA-Z0-9]/g,' ').split(/\s+/).filter(Boolean).join('-').toLowerCase()}
], 'caseIn', 'caseOut');

rGrid('utilG', [
    {label:'Sort Lines (A-Z)', icon:'fa-sort-alpha-down', fn:t=>t.split('\n').sort((a,b)=>a.localeCompare(b)).join('\n')}, 
    {label:'Sort Lines (Z-A)', icon:'fa-sort-alpha-up', fn:t=>t.split('\n').sort((a,b)=>b.localeCompare(a)).join('\n')}, 
    {label:'Remove Duplicates', icon:'fa-object-ungroup', fn:t=>[...new Set(t.split('\n'))].join('\n')}, 
    {label:'Reverse Text', icon:'fa-exchange-alt', fn:t=>t.split('').reverse().join('')}, 
    {label:'Shuffle Lines', icon:'fa-random', fn:t=>t.split('\n').sort(()=>Math.random()-0.5).join('\n')}, 
    {label:'Format as List', icon:'fa-list-ul', fn:t=>t.split('\n').map(l=>l.trim()?'• '+l:'').join('\n')}, 
    {label:'Extract URLs', icon:'fa-link', fn:t=>(t.match(/https?:\/\/[^\s]+/g)||[]).join('\n')}, 
    {label:'Extract Emails', icon:'fa-envelope', fn:t=>(t.match(/[\w.-]+@[\w.-]+\.\w+/g)||[]).join('\n')}, 
    {label:'Extract IPs', icon:'fa-network-wired', fn:t=>(t.match(/\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g)||[]).join('\n')}, 
    {label:'Extract Hex Colors', icon:'fa-palette', fn:t=>(t.match(/#([a-fA-F0-9]{3}|[a-fA-F0-9]{6})\b/g)||[]).join('\n')}, 
    {label:'Text to Morse', icon:'fa-satellite-dish', fn:t=>Array.from(t.toUpperCase()).map(c=>({'A':'.-','B':'-...','C':'-.-.','D':'-..','E':'.','F':'..-.','G':'--.','H':'....','I':'..','J':'.---','K':'-.-','L':'.-..','M':'--','N':'-.','O':'---','P':'.--.','Q':'--.-','R':'.-.','S':'...','T':'-','U':'..-','V':'...-','W':'.--','X':'-..-','Y':'-.--','Z':'--..','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.','0':'-----',' ':'/'}[c]||c)).join(' ')}, 
    {label:'Morse to Text', icon:'fa-text-width', fn:t=>t.split(' ').map(m=>{let r={'.-':'A','-...':'B','-.-.':'C','-..':'D','.':'E','..-.':'F','--.':'G','....':'H','..':'I','.---':'J','-.-':'K','.-..':'L','--':'M','-.':'N','---':'O','.--.':'P','--.-':'Q','.-.':'R','...':'S','-':'T','..-':'U','...-':'V','.--':'W','-..-':'X','-.--':'Y','--..':'Z','.----':'1','..---':'2','...--':'3','....-':'4','.....':'5','-....':'6','--...':'7','---..':'8','----.':'9','-----':'0','/':' '}; return r[m]||m;}).join('')}
], 'utilIn', 'utilOut');

rGrid('clG', [
    {label:'Trim Spaces', icon:'fa-broom', fn:t=>t.replace(/[^\S\n]+/g,' ').replace(/^ +| +$/gm,'')}, 
    {label:'Strip All Spaces', icon:'fa-compress-arrows-alt', fn:t=>t.replace(/\s+/g,'')}, 
    {label:'Remove Line Breaks', icon:'fa-level-up-alt', fn:t=>t.replace(/[\r\n]+/g, ' ')}, 
    {label:'Remove Empty Lines', icon:'fa-minus', fn:t=>t.split('\n').filter(l=>l.trim()).join('\n')}, 
    {label:'Remove Punctuation', icon:'fa-asterisk', fn:t=>t.replace(/[^\w\s\n]/g,'')}, 
    {label:'Strip HTML Tags', icon:'fa-code', fn:t=>t.replace(/<[^>]*>/g,'')}, 
    {label:'Remove Numbers', icon:'fa-sort-numeric-down-alt', fn:t=>t.replace(/\d+/g,'')}, 
    {label:'Remove Letters', icon:'fa-font', fn:t=>t.replace(/[a-zA-Z]+/g,'')}, 
    {label:'Remove Emojis', icon:'fa-smile-wink', fn:t=>t.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|\u2600-\u27FF|\u2B50|\u2139|\u231A|\u231B/g,'')}
], 'clIn', 'clOut');

onEvent('goFind', 'click', () => { 
    let t=$('findIn').value, f=$('findStr').value, r=$('repStr').value; 
    if(!t||!f)return; 
    let flg='g'+($('fMatchCase').checked?'':'i'); 
    try { 
        sO(t.replace($('fRegex').checked?new RegExp(f,flg):new RegExp(f.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),flg), r), 'findOut'); 
        toast('Replaced All', 'success'); 
    } catch(e){} 
});

/* ===== REPEATER TOOL FIX ===== */
onEvent('rS', 'change', function() {
    if($('rSCustomWrap')) {
        $('rSCustomWrap').style.display = this.value === 'custom' ? 'block' : 'none';
    }
});

onEvent('goRep', 'click', () => { 
    let text = $('repIn').value;
    if(!text && text !== "") return;
    let times = parseInt($('rT').value) || 1;
    let sepType = $('rS').value;
    let customSep = $('rSCustom') ? $('rSCustom').value : '-';
    let prefix = $('rPre') ? $('rPre').value : '';
    let suffix = $('rSuf') ? $('rSuf').value : '';
    let numbered = $('rN') ? $('rN').checked : false;

    let separator = sepType === 'newline' ? '\n' : (sepType === ' ' ? ' ' : (sepType === 'custom' ? customSep : ''));

    let a = []; 
    for(let i=0; i<times; i++) { 
        let item = prefix + text + suffix;
        if(numbered) item = (i + 1) + ". " + item;
        a.push(item); 
    } 
    sO(a.join(separator), 'repOut'); 
    toast('Repeated & Generated!', 'success'); 
});

if($('stIn')) { 
    let timeout; 
    $('stIn').addEventListener('input', () => { 
        clearTimeout(timeout); 
        timeout = setTimeout(genStyles, 300); 
    }); 
}

/* ===== FIX 3: UNIVERSAL SHARE BINDINGS ===== */
const shareBindings = [
    {btn: 'shSpoil', out: 'spoilOut'}, {btn: 'shJson', out: 'jsonOut'},
    {btn: 'shDec', out: 'decOut'}, {btn: 'shC', out: 'caseOut'},
    {btn: 'shFind', out: 'findOut'}, {btn: 'shR', out: 'repOut'},
    {btn: 'shCl', out: 'clOut'}, {btn: 'shUt', out: 'utilOut'},
    {btn: 'shLor', out: 'loremOut'}
];
shareBindings.forEach(b => { onEvent(b.btn, 'click', () => shT(b.out)); });

/* ===== INIT LOOP ===== */
window.onload = () => { 
    try { 
        ldS(); 
        buildNav(); 
        genStyles();
        checkSecurityAndUpdate(); 
    } catch(e) {} 
};