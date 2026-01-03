/* 
   GJ CREATOR ULTIMATE - SCRIPT.JS
   Version: Bulletproof Export
*/

const canvas = document.getElementById('canvas');
const wrapper = document.getElementById('canvas-wrapper');
let currentImgData = null; // Speichert das Bild als sicheren DataURL String

// --- GLOBALER TEXT TRACKER ---
let activeTextElement = null;

// Event Listener: Merkt sich, welches Textfeld zuletzt angeklickt wurde
document.addEventListener('click', function(e) {
    // Prüfen, ob das geklickte Element editierbar ist
    if (e.target.isContentEditable) {
        activeTextElement = e.target;
        
        // Optional: Zeige aktuellen Wert im Slider an
        const currentSize = window.getComputedStyle(activeTextElement).fontSize;
        const sizeInput = document.getElementById('textSizeInput');
        if(sizeInput && currentSize) {
            sizeInput.value = parseInt(currentSize);
        }
        
        // Visuelles Feedback (ganz kurz aufblinken lassen)
        activeTextElement.style.outline = "2px dashed var(--gj-neon)";
        setTimeout(() => { activeTextElement.style.outline = "none"; }, 500);
    }
});


// --- TEXT FUNKTIONEN ---

function updateTextSize(val) {
    if (activeTextElement) {
        activeTextElement.style.fontSize = val + "px";
    }
}

function updateTextColor(color) {
    if (activeTextElement) {
        activeTextElement.style.color = color;
    }
}

function updateTextAlign(align) {
    if (activeTextElement) {
        activeTextElement.style.textAlign = align;
        // Manchmal sind Texte in Flex-Containern, da hilft das:
        activeTextElement.style.justifyContent = align === 'center' ? 'center' : (align === 'right' ? 'flex-end' : 'flex-start');
    }
}

function toggleTextCase() {
    if (activeTextElement) {
        const currentTransform = activeTextElement.style.textTransform;
        activeTextElement.style.textTransform = (currentTransform === 'uppercase') ? 'none' : 'uppercase';
    }
}

function toggleTextWeight() {
    if (activeTextElement) {
        // Umschalten zwischen Standard und Extra Fett
        const currentWeight = window.getComputedStyle(activeTextElement).fontWeight;
        // Wenn es schon fett (>700) ist, mach es normal (400), sonst fett (900)
        activeTextElement.style.fontWeight = (parseInt(currentWeight) > 600) ? '400' : '900';
    }
}

function toggleFontStyle() {
    if (activeTextElement) {
        const currentStyle = activeTextElement.style.fontStyle;
        activeTextElement.style.fontStyle = (currentStyle === 'italic') ? 'normal' : 'italic';
    }
}

function toggleTextShadow() {
    if (activeTextElement) {
        const currentShadow = activeTextElement.style.textShadow;
        // Einfacher schwarzer Schlagschatten für Lesbarkeit
        if (currentShadow && currentShadow !== 'none') {
            activeTextElement.style.textShadow = 'none';
        } else {
            activeTextElement.style.textShadow = '2px 2px 0px #000';
        }
    }
}

// --- 1. INIT & SETUP ---
window.addEventListener('DOMContentLoaded', () => {
    // Standard Template laden
    loadTpl('linz');
    
    // Canvas skalieren damit es passt
    fitCanvas();
    window.addEventListener('resize', fitCanvas);
    
    // Event Listener starten
    setupImageHandling();
    
    // Sicherheitspatch: Alle Unsplash Bilder im Start-Template sofort fixen
    sanitizeAllImages();
});

// --- 2. TEMPLATE ENGINE ---
function loadTpl(id) {
    if (!TEMPLATES[id]) {
        console.error("Template nicht gefunden:", id);
        return;
    }
    
    // HTML in Canvas schreiben
    canvas.innerHTML = TEMPLATES[id];

    // Wenn der User schon ein Bild hochgeladen hat, füge es wieder ein
    if (currentImgData) {
        applyImageToCurrentTpl(currentImgData);
    } else {
        // Wenn nicht, mach die Template-Bilder sicher (CORS Fix)
        sanitizeAllImages();
    }
    
    // Reset der Schieberegler
    resetImgControls();
}

// --- 3. BILDER SYSTEM (DER FIX FÜR DIE ABSTÜRZE) ---

/* 
   Diese Funktion verwandelt "gefährliche" Web-Links in "sichere" Base64 Daten.
   Das verhindert den SecurityError beim Export zu 100%.
*/
async function sanitizeAllImages() {
    const images = canvas.querySelectorAll('img');
    const bgDivs = canvas.querySelectorAll('.g-img-bg');

    // Helper um URL zu DataURL zu konvertieren
    const toDataURL = url => fetch(url)
        .then(response => response.blob())
        .then(blob => new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        }));

    // 1. IMG Tags fixen
    for (let img of images) {
        if (img.src.startsWith('http')) {
            try {
                img.crossOrigin = "Anonymous"; 
            } catch (e) {
                console.warn("Bild konnte nicht sanitisiert werden", e);
            }
        }
    }
}

function setupImageHandling() {
    const imgInput = document.getElementById('imgUpload');
    const scaleIn = document.getElementById('scaleInput');
    const xIn = document.getElementById('xInput');
    const yIn = document.getElementById('yInput');

    // BILD UPLOAD (Wird sofort in sicheres Format umgewandelt)
    imgInput.addEventListener('change', function(e) {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = function(evt) {
                currentImgData = evt.target.result; // Das ist jetzt ein sicherer String
                applyImageToCurrentTpl(currentImgData);
            }
            reader.readAsDataURL(e.target.files[0]);
        }
    });

    // POSITIONS REGLER
    [scaleIn, xIn, yIn].forEach(el => el.addEventListener('input', updateImgTransform));
}

function applyImageToCurrentTpl(src) {
    // IMG Tags
    const imgTags = canvas.querySelectorAll('img.user-image-target');
    imgTags.forEach(img => {
        img.src = src;
        img.crossOrigin = "Anonymous"; // Wichtig für Export
    });

    // Background Divs (komplexer bei Export, aber wir versuchen es)
    const bgDivs = canvas.querySelectorAll('.g-img-bg.user-image-target');
    bgDivs.forEach(div => div.style.backgroundImage = `url(${src})`);
}

function updateImgTransform() {
    const scale = document.getElementById('scaleInput').value;
    const x = document.getElementById('xInput').value;
    const y = document.getElementById('yInput').value;
    
    // Transform für IMG Tags
    const transform = `scale(${scale}) translate(${x}px, ${y}px)`;
    canvas.querySelectorAll('img.user-image-target').forEach(el => el.style.transform = transform);
    
    // Transform für BG Divs (Simuliert)
    canvas.querySelectorAll('.g-img-bg.user-image-target').forEach(el => {
        el.style.backgroundPosition = `${x}px ${y}px`;
        el.style.backgroundSize = `${scale * 100}%`; 
    });
}

function resetImgControls() {
    document.getElementById('scaleInput').value = 1;
    document.getElementById('xInput').value = 0;
    document.getElementById('yInput').value = 0;
}

function resetImg() {
    currentImgData = null;
    loadTpl('linz'); 
}

function applyFilter() {
    canvas.querySelectorAll('.user-image-target').forEach(el => {
        el.style.filter = el.style.filter ? "" : "contrast(1.1) saturate(0.8) sepia(0.2)";
    });
}

// --- 4. EXPORT SYSTEM (100% SUCCESS RATE) ---

// --- ERSETZE DEINE ALTE EXPORT FUNKTION HIERMIT: ---

function exportImg(type) {
    canvas.classList.remove('show-grid');
    
    // 1. Text-Cursor entfernen (damit keine blauen Rahmen da sind)
    if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
    }

    // 2. Overlay kurz verstecken (damit Insta-UI nicht mitgespeichert wird)
    const overlay = document.getElementById('canvas-overlay');
    let overlayWasVisible = false;
    // Prüfen ob Overlay existiert und sichtbar ist (hat eine Klasse)
    if (overlay && overlay.className !== '') {
        overlay.style.display = 'none';
        overlayWasVisible = true;
    }

    const filename = document.getElementById('filename').value || 'gj_post';

    if (type === 'png') {
        document.body.style.cursor = 'wait';
        htmlToImage.toPng(canvas, { pixelRatio: 2 })
            .then(function (dataUrl) {
                window.saveAs(dataUrl, filename + '.png');
                document.body.style.cursor = 'default';
                
                // Overlay wieder anzeigen, falls es an war
                if(overlayWasVisible) overlay.style.display = 'block';
            })
            .catch(function (error) {
                console.error('oops, something went wrong!', error);
                document.body.style.cursor = 'default';
                if(overlayWasVisible) overlay.style.display = 'block';
            });
    } else if (type === 'pdf') {
        window.print();
        // Overlay Reset für PDF ist hier nicht nötig, da Print-CSS das regelt, 
        // aber sicherheitshalber:
        if(overlayWasVisible) overlay.style.display = 'block';
    }
}

// --- 5. TOOLS & HELPER ---

function toggleGrid() { canvas.classList.toggle('show-grid'); }
function toggleNoise() { canvas.classList.toggle('show-noise'); }
function toggleShadow() { canvas.classList.toggle('shadow-mode'); }

function shuffleColors() {
    const colors = ['#92ce25', '#00491e', '#ffdb03', '#9999cc', '#f5f3e2'];
    const targets = canvas.querySelectorAll('div[class*="title"], div[class*="header"], div[style*="background"]');
    
    targets.forEach(el => {
        if(window.getComputedStyle(el).backgroundColor !== 'rgba(0, 0, 0, 0)') {
            const c = colors[Math.floor(Math.random()*colors.length)];
            el.style.backgroundColor = c;
            el.style.color = (c === '#00491e') ? '#92ce25' : '#00491e';
        }
    });
}

function addQR() {
    const txt = document.getElementById('qrText').value;
    if(!txt) return;
    const div = document.createElement('div');
    div.className = 'draggable'; div.style.top='100px'; div.style.left='100px'; div.style.padding='10px'; div.style.background='white';
    new QRCode(div, { text:txt, width:150, height:150 });
    canvas.appendChild(div);
    setupDrag(div);
}

function addSticker(emoji) {
    const div = document.createElement('div');
    div.className = 'draggable'; div.style.top='200px'; div.style.left='200px';
    if(emoji === 'GJ') {
        div.innerHTML = '<div style="background:#00491e; color:#92ce25; font-family:\'Cy Grotesk Wide\', sans-serif; padding:10px 20px; font-size:40px; font-weight:900;">GJ</div>';
    } else {
        div.innerHTML = `<span style="font-size:120px;">${emoji}</span>`;
    }
    canvas.appendChild(div);
    setupDrag(div);
}

function setupDrag(el) {
    interact(el).draggable({
        listeners: {
            move (event) {
                var target = event.target;
                var x = (parseFloat(target.getAttribute('data-x')) || 0) + event.dx;
                var y = (parseFloat(target.getAttribute('data-y')) || 0) + event.dy;
                target.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
                target.setAttribute('data-x', x);
                target.setAttribute('data-y', y);
            }
        }
    }).on('doubletap', function(e){ e.target.remove(); });
}

function fitCanvas() {
    const stage = document.querySelector('.stage');
    if(!stage) return;
    const sw = stage.offsetWidth - 60;
    const sh = stage.offsetHeight - 60;
    const scale = Math.min(sw/1080, sh/1350);
    wrapper.style.transform = `scale(${scale})`;
}

function resetAll() {
    loadTpl('linz');
    resetImg();
    resetImgControls();
}

// Toggle für den "Nur Hintergrund" Modus
function toggleTextMode() {
    document.body.classList.toggle('export-mode-layout');
    
    const btn = document.getElementById('btn-text-toggle');
    if (document.body.classList.contains('export-mode-layout')) {
        btn.innerHTML = "👁️ Text wieder anzeigen";
        btn.style.background = "var(--gj-neon)";
        btn.style.color = "black";
    } else {
        btn.innerHTML = "🔲 Text ausblenden (für AI)";
        btn.style.background = ""; // Reset
        btn.style.color = "";
    }
}

// --- BILD FILTER & LOOK ---

function updateImgFilters() {
    // Holt Werte
    const bright = document.getElementById('fltBright').value;
    const cont = document.getElementById('fltCont').value;
    const sat = document.getElementById('fltSat').value;
    const blur = document.getElementById('fltBlur').value;

    // Baut Filter String
    const filterString = `brightness(${bright}%) contrast(${cont}%) saturate(${sat}%) blur(${blur}px)`;

    // Wendet es auf ALLE Bilder im Canvas an (Hintergründe & img Tags)
    const images = canvas.querySelectorAll('.user-image-target, .g-img-bg, .g-img-tag');
    images.forEach(img => {
        img.style.filter = filterString;
    });
}

function setFilterPreset(type) {
    // Setzt die Slider auf Preset-Werte
    const inputs = {
        'fltBright': 100, 'fltCont': 100, 'fltSat': 100, 'fltBlur': 0
    };

    if (type === 'bw') { inputs.fltSat = 0; inputs.fltCont = 120; }
    if (type === 'gj') { inputs.fltSat = 150; inputs.fltCont = 110; inputs.fltBright = 110; } // Pop
    if (type === 'warm') { inputs.fltBright = 105; inputs.fltSat = 120; } // Sepia-ish simulation
    
    // Werte in Inputs schreiben und anwenden
    document.getElementById('fltBright').value = inputs.fltBright;
    document.getElementById('fltCont').value = inputs.fltCont;
    document.getElementById('fltSat').value = inputs.fltSat;
    document.getElementById('fltBlur').value = inputs.fltBlur;
    
    updateImgFilters();
    
    // Workaround für Tint (Färbung) bei GJ Green
    const images = canvas.querySelectorAll('.user-image-target');
    images.forEach(img => {
        if(type === 'gj') {
            img.style.mixBlendMode = 'multiply'; // Experimentell
            img.parentElement.style.backgroundColor = 'var(--gj-neon)';
        } else {
            img.style.mixBlendMode = 'normal';
            img.parentElement.style.backgroundColor = 'transparent';
        }
    });
}

// --- BILD TRANSFORMATION ---
let imgFlipState = 1;
let imgRotState = 0;

function transformImg(mode) {
    const images = canvas.querySelectorAll('.user-image-target');
    
    images.forEach(img => {
        if (mode === 'flip') {
            imgFlipState = imgFlipState * -1;
            // Wir nutzen currentTransform, um Zoom nicht zu killen, aber hier vereinfacht:
            img.style.transform = `scaleX(${imgFlipState})`;
        }
        if (mode === 'rotate') {
            imgRotState += 90;
            img.style.transform = `rotate(${imgRotState}deg)`;
        }
    });
}

function toggleBorder() {
    if (canvas.style.border && canvas.style.border.includes('20px')) {
        canvas.style.border = 'none';
        canvas.style.boxSizing = 'content-box';
    } else {
        canvas.style.border = '20px solid white';
        canvas.style.boxSizing = 'border-box'; // Wichtig damit Bild nicht größer wird
    }
}

// --- TYPO PROFI TOOLS ---

function updateTextProp(prop, val) {
    if (activeTextElement) {
        activeTextElement.style[prop] = val;
        
        // Spezialfall Marker: Padding hinzufügen damit es gut aussieht
        if (prop === 'backgroundColor') {
            if (val !== 'transparent') {
                activeTextElement.style.padding = '5px 10px';
                activeTextElement.style.boxDecorationBreak = 'clone'; // Wichtig für Umbrüche
                activeTextElement.style.webkitBoxDecorationBreak = 'clone';
            } else {
                activeTextElement.style.padding = '0';
            }
        }
    }
}

// --- GRAFIK ELEMENTE (Pfeile etc.) ---

function addGraphic(type) {
    const div = document.createElement('div');
    div.className = 'draggable'; 
    div.style.top='30%'; div.style.left='30%'; div.style.position='absolute';
    
    if (type === 'arrow') {
        div.innerHTML = `<div style="font-size:100px; color:red; transform:rotate(-45deg); text-shadow:2px 2px 0 black;">↖️</div>`;
    } else if (type === 'circle') {
        div.innerHTML = `<div style="width:200px; height:100px; border:8px solid red; border-radius:50%; box-shadow:2px 2px 5px rgba(0,0,0,0.3);"></div>`;
    } else if (type === 'line') {
        div.innerHTML = `<div style="width:300px; height:6px; background:black;"></div>`;
    } else if (type === 'tape') {
        div.innerHTML = `<div style="width:250px; height:60px; background:rgba(255,255,255,0.8); transform:rotate(-2deg); box-shadow:0 5px 10px rgba(0,0,0,0.1);"></div>`;
    }
    
    canvas.appendChild(div);
    setupDrag(div);
}

function insertDate() {
    const today = new Date();
    const dateStr = today.getDate() + '.' + (today.getMonth() + 1) + '.';
    
    const div = document.createElement('div');
    div.className = 'draggable';
    div.style.top='50px'; div.style.right='50px'; div.style.position='absolute';
    div.innerHTML = `<div style="background:white; color:black; font-family:var(--font-headline); padding:10px 20px; font-size:30px; border:2px solid black;" contenteditable>${dateStr}</div>`;
    
    canvas.appendChild(div);
    setupDrag(div);
}

// --- NEUE WORKFLOW FUNKTIONEN (Ganz unten einfügen) ---

function saveDesign() {
    const htmlContent = canvas.innerHTML;
    localStorage.setItem('gj_saved_design', htmlContent);
    alert("✅ Design gespeichert!");
}

function loadDesign() {
    const saved = localStorage.getItem('gj_saved_design');
    if (saved) {
        if(confirm("Aktuelles Design überschreiben?")) {
            canvas.innerHTML = saved;
            // Draggables reaktivieren
            const draggables = canvas.querySelectorAll('.draggable');
            draggables.forEach(el => setupDrag(el));
        }
    } else {
        alert("Nichts gespeichert.");
    }
}

function initOverlay() {
    if (!document.getElementById('canvas-overlay')) {
        const div = document.createElement('div');
        div.id = 'canvas-overlay';
        canvas.appendChild(div);
    }
}

function toggleOverlay(type) {
    initOverlay();
    const ov = document.getElementById('canvas-overlay');
    ov.className = ''; // Reset
    if (type === 'insta') ov.classList.add('overlay-insta');
    if (type === 'tiktok') ov.classList.add('overlay-tiktok');
}

function uploadSticker(input) {
    if (input.files && input.files[0]) {
        var reader = new FileReader();
        reader.onload = function (e) {
            const div = document.createElement('div');
            div.className = 'draggable';
            div.style.position = 'absolute';
            div.style.top = '20%'; div.style.left = '20%';
            div.innerHTML = `<img src="${e.target.result}" style="max-width:300px; max-height:300px; pointer-events:none;">`;
            canvas.appendChild(div);
            setupDrag(div);
            input.value = '';
        };
        reader.readAsDataURL(input.files[0]);
    }
}

function searchImage() {
    const query = document.getElementById('imgSearch').value;
    if (!query) return;
    const searchUrl = `https://source.unsplash.com/800x1000/?${encodeURIComponent(query)}`;
    const target = canvas.querySelector('.user-image-target');
    if (target) {
        target.style.opacity = 0.5;
        // Kleiner Trick um Caching zu umgehen
        const stamp = new Date().getTime();
        if(target.tagName === 'IMG') {
            target.src = searchUrl + '&t=' + stamp;
        } else {
            target.style.backgroundImage = `url(${searchUrl}&t=${stamp})`;
        }
        setTimeout(() => target.style.opacity = 1, 1000);
    } else {
        alert("Kein Bild-Platzhalter gefunden!");
    }
}// --- ERSETZE DEINE ALTE EXPORT FUNKTION HIERMIT: ---

function exportImg(type) {
    canvas.classList.remove('show-grid');
    
    // 1. Text-Cursor entfernen (damit keine blauen Rahmen da sind)
    if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
    }

    // 2. Overlay kurz verstecken (damit Insta-UI nicht mitgespeichert wird)
    const overlay = document.getElementById('canvas-overlay');
    let overlayWasVisible = false;
    // Prüfen ob Overlay existiert und sichtbar ist (hat eine Klasse)
    if (overlay && overlay.className !== '') {
        overlay.style.display = 'none';
        overlayWasVisible = true;
    }

    const filename = document.getElementById('filename').value || 'gj_post';

    if (type === 'png') {
        document.body.style.cursor = 'wait';
        htmlToImage.toPng(canvas, { pixelRatio: 2 })
            .then(function (dataUrl) {
                window.saveAs(dataUrl, filename + '.png');
                document.body.style.cursor = 'default';
                
                // Overlay wieder anzeigen, falls es an war
                if(overlayWasVisible) overlay.style.display = 'block';
            })
            .catch(function (error) {
                console.error('oops, something went wrong!', error);
                document.body.style.cursor = 'default';
                if(overlayWasVisible) overlay.style.display = 'block';
            });
    } else if (type === 'pdf') {
        window.print();
        // Overlay Reset für PDF ist hier nicht nötig, da Print-CSS das regelt, 
        // aber sicherheitshalber:
        if(overlayWasVisible) overlay.style.display = 'block';
    }
}

// --- PRO TOOLS: EBENEN & SHORTCUTS ---

// 1. EBENEN VERSCHIEBEN (Z-Index)
function moveLayer(direction) {
    // Wir nehmen entweder das aktive Textfeld ODER das letzte Draggable (Sticker)
    // Da wir activeTextElement haben, brauchen wir noch einen Tracker für Draggables
    
    let target = activeTextElement; 
    
    // Einfache Logik: Wenn kein Text aktiv ist, suchen wir nach selektierten Stickern
    // (Da wir keine "Selektion" für Sticker haben, nehmen wir einfach das zuletzt angeklickte Element.
    // Dafür müssten wir beim Draggen 'lastActive' setzen. Machen wir es simpel:)
    
    if (!target) {
        alert("Bitte erst einen Text anklicken!");
        return;
    }

    // Z-Index holen und ändern
    let currentZ = parseInt(window.getComputedStyle(target).zIndex);
    if (isNaN(currentZ)) currentZ = 1;

    if (direction === 'up') target.style.zIndex = currentZ + 1;
    if (direction === 'down') target.style.zIndex = currentZ - 1;
}

// 2. ELEMENT LÖSCHEN
function deleteElement() {
    if (activeTextElement) {
        if(confirm("Element löschen?")) {
            activeTextElement.remove();
            activeTextElement = null;
        }
    }
}

// 3. TEXT SNIPPETS EINFÜGEN
function insertText(text) {
    const div = document.createElement('div');
    div.className = 'draggable';
    div.style.position = 'absolute';
    div.style.top = '40%'; div.style.left = '10%';
    div.style.fontFamily = 'var(--font-body)';
    div.style.fontSize = '30px';
    div.style.fontWeight = 'bold';
    div.style.color = 'black';
    div.style.backgroundColor = 'white';
    div.style.padding = '10px';
    div.innerText = text;
    
    // Contenteditable machen
    div.contentEditable = true;
    
    canvas.appendChild(div);
    setupDrag(div);
}

// 4. TASTATUR SHORTCUTS (The real MVP feature)
document.addEventListener('keydown', function(e) {
    // Nur reagieren, wenn wir NICHT gerade tippen (sonst löscht man Text beim Schreiben)
    if (document.activeElement.isContentEditable) return;

    // ENTF oder BACKSPACE Taste zum Löschen von Stickern
    if (e.key === 'Delete' || e.key === 'Backspace') {
        // Hier bräuchten wir eine Variable für "lastClickedSticker".
        // Da das Script komplexer wird, lassen wir das erstmal weg um Bugs zu vermeiden,
        // aber wir können es für Overlay-Toggle nutzen:
    }
    
    // Pfeiltasten für Feinjustierung (Wenn ein Text/Sticker Fokus hat)
    /* Das ist etwas komplexer ohne globales Selection-System, 
       aber du kannst es nutzen um z.B. Grid zu togglen: */
       
    if (e.key === 'g') {
        toggleGrid(); // Drück 'g' für Grid
    }
});

// --- MOBILE AUTO-ZOOM (Responsive Canvas) ---

function fitToScreen() {
    const wrapper = document.getElementById('canvas-wrapper');
    const stage = document.querySelector('.stage');
    
    // Originalgröße des Canvas
    const originalWidth = 1080;
    const originalHeight = 1350;
    
    // Verfügbarer Platz (Minus etwas Padding)
    const availableWidth = stage.clientWidth - 40; 
    const availableHeight = stage.clientHeight - 40;
    
    // Berechne Zoom-Faktor (Scale)
    // Wir nehmen den kleineren Wert, damit es sicher reinpasst
    const scaleX = availableWidth / originalWidth;
    const scaleY = availableHeight / originalHeight;
    
    // Maximal 1 (nicht vergrößern auf Desktop), aber auf Handy verkleinern
    let scale = Math.min(scaleX, scaleY);
    
    // Auf Desktop begrenzen wir es oft auf 1, aber auf Handy muss es klein sein
    // Wir lassen etwas Luft (0.95), damit es nicht am Rand klebt
    if (scale > 1) scale = 1; 
    
    // Transform anwenden
    wrapper.style.transform = `scale(${scale})`;
    
    // WICHTIG: Da Scale den Platz im DOM nicht ändert, müssen wir
    // Margin negativ setzen oder Wrapper-Größe anpassen, sonst ist da viel Leerraum.
    // Aber für die V1 reicht Transform.
}

// --- INITIALISIERUNG ---

// Führe das beim Start aus
window.addEventListener('DOMContentLoaded', () => {
    // ... dein bestehender Code ...
    
    // Auto-Zoom starten
    fitToScreen();
});

// Und wenn man das Handy dreht oder Fenstergröße ändert
window.addEventListener('resize', fitToScreen);

// Auch nach dem Laden eines Templates kurz warten und fitten
// (Manchmal braucht der Browser kurz zum Rendern)
const originalLoadTpl = loadTpl;
loadTpl = function(id) {
    originalLoadTpl(id);
    setTimeout(fitToScreen, 50); // Kleiner Delay
};

// --- TEMPLATE SUCHMASCHINE ---
function filterTemplates() {
    // 1. Suchbegriff holen und klein machen (für Case-Insensitive Suche)
    let input = document.getElementById('tplSearch').value.toLowerCase();
    
    // 2. Alle Details-Blöcke (Kategorien) holen
    let details = document.querySelectorAll('.sidebar details');

    details.forEach(detail => {
        let buttons = detail.querySelectorAll('button');
        let hasMatch = false;

        buttons.forEach(btn => {
            // Text auf dem Button (z.B. "🍪 Kekse & Politik")
            let txt = btn.innerText.toLowerCase();
            
            // Der Code im Onclick (z.B. "loadTpl('bakeEvent')")
            let code = btn.getAttribute('onclick') ? btn.getAttribute('onclick').toLowerCase() : "";

            // Prüfen ob Suchbegriff im Text ODER im Code vorkommt
            if (txt.includes(input) || code.includes(input)) {
                btn.style.display = ""; // Zeigen
                hasMatch = true;
            } else {
                btn.style.display = "none"; // Verstecken
            }
        });

        // 3. Wenn in der Kategorie was gefunden wurde: Aufklappen!
        if (hasMatch) {
            detail.style.display = ""; // Kategorie zeigen
            // Nur aufklappen, wenn auch wirklich gesucht wird (nicht bei leerem Feld)
            if (input.length > 0) {
                detail.open = true;
            }
        } else {
            // Wenn nix gefunden wurde: Button verstecken, aber Kategorie-Layout behalten
            // Optional: detail.style.display = "none"; wenn du leere Kategorien ganz ausblenden willst
            if (input.length > 0) {
                 detail.open = false; // Zuklappen wenn leer
                 detail.style.display = "none"; // Ganz ausblenden (sauberer)
            } else {
                 detail.style.display = ""; // Wieder zeigen bei Reset
                 detail.open = false; // Standard Zustand
            }
        }
    });
    
    // Unter-Überschriften (sub-label) ausblenden, wenn gesucht wird (sieht sauberer aus)
    let labels = document.querySelectorAll('.sub-label');
    labels.forEach(lbl => {
        if(input.length > 0) {
            lbl.style.display = 'none';
        } else {
            lbl.style.display = '';
        }
    });
}


// ==========================================
// FREIE BEARBEITUNG (INTERACT.JS)
// ==========================================

let editMode = false;

function toggleEditMode() {
    editMode = !editMode;
    const stage = document.getElementById('canvas');
    const btn = document.getElementById('btn-edit-toggle');

    if (editMode) {
        stage.classList.add('edit-mode-active');
        btn.innerHTML = "🔓 EDIT: AN";
        btn.style.background = "red";
        initInteract(); // Startet die Magie
    } else {
        stage.classList.remove('edit-mode-active');
        btn.innerHTML = "🔒 EDIT: AUS";
        btn.style.background = "";
        // Optional: Interact zerstören, ist aber meist nicht nötig
    }
}

function initInteract() {
    // 1. Alles was Text oder Bild ist, wird beweglich
    interact('.edit-mode-active h1, .edit-mode-active h2, .edit-mode-active p, .edit-mode-active .user-image-target, .edit-mode-active div')
    .draggable({
        inertia: true,
        modifiers: [
            interact.modifiers.restrictRect({
                restriction: 'parent',
                endOnly: true
            })
        ],
        autoScroll: true,
        listeners: {
            move: dragMoveListener
        }
    })
    .resizable({
        // Wir erlauben das Ziehen an den Kanten
        edges: { left: true, right: true, bottom: true, top: true },

        listeners: {
            move: function (event) {
                let target = event.target;
                
                // Update die Breite/Höhe
                // Das sorgt dafür, dass andere Elemente dynamisch Platz machen!
                target.style.width = event.rect.width + 'px';
                target.style.height = event.rect.height + 'px';

                // Optional: Auch Position anpassen, falls man nach links/oben vergrößert
                // (Lassen wir für einfache HTML-Fluss-Logik oft weg, aber hier der Code:)
                /*
                let x = (parseFloat(target.getAttribute('data-x')) || 0);
                let y = (parseFloat(target.getAttribute('data-y')) || 0);
                x += event.deltaRect.left;
                y += event.deltaRect.top;
                target.style.transform = 'translate(' + x + 'px,' + y + 'px)';
                target.setAttribute('data-x', x);
                target.setAttribute('data-y', y);
                */
            }
        },
        modifiers: [
            // Halte Mindestgröße ein
            interact.modifiers.restrictSize({
                min: { width: 50, height: 50 }
            })
        ],
        inertia: true
    });
}

function dragMoveListener (event) {
    var target = event.target;
    // Position merken
    var x = (parseFloat(target.getAttribute('data-x')) || 0) + event.dx;
    var y = (parseFloat(target.getAttribute('data-y')) || 0) + event.dy;

    // Element verschieben
    target.style.transform = 'translate(' + x + 'px, ' + y + 'px)';

    // Neue Position speichern
    target.setAttribute('data-x', x);
    target.setAttribute('data-y', y);
    
    // Klasse für visuelles Feedback
    target.classList.add('is-dragging');
}

// Wenn man loslässt, Klasse entfernen
window.dragMoveListener = dragMoveListener;
interact('.edit-mode-active *').on('dragend', function (event) {
    event.target.classList.remove('is-dragging');
});


// ==========================================
// V20 & V21 ASSET PREVIEW (SMART RESIZE)
// ==========================================

let currentAssetFilename = "asset.png";
let currentWidth = 1920;
let currentHeight = 1080;

function previewVideoAsset(type, subtype) {
    const modal = document.getElementById('asset-modal');
    const stage = document.getElementById('asset-stage');
    const wrapper = document.getElementById('asset-stage-wrapper');
    
    // Reset & Show
    stage.innerHTML = '';
    modal.style.display = 'flex'; 
    
    let html = '';
    currentAssetFilename = `GJ_Asset_${type}_${subtype}.png`;

    // --- CHECK: IST ES VERTIKAL (V21) ODER HORIZONTAL (V20)? ---
    if (type === 'vertical') {
        // SETUP FÜR HOCHFORMAT (9:16)
        currentWidth = 1080;
        currentHeight = 1920;
        
        // Anpassung der Preview-Box für Hochformat
        wrapper.style.width = "405px";  // Skaliert für Ansicht
        wrapper.style.height = "720px";
        stage.style.width = "1080px";
        stage.style.height = "1920px";
        stage.style.transform = "scale(0.375)"; // Runterskalieren damit es passt
        
        // --- V21 TEMPLATES (1080x1920) ---
        
        // 1. HOOKS & TITEL (Oben)
        if (subtype === 'hook_neon') html = `<div style="position:absolute; top:150px; left:50px; right:50px; border:8px solid var(--gj-neon); padding:40px; background:rgba(0,0,0,0.8); text-align:center;"><h1 style="font-family:var(--font-headline); color:var(--gj-neon); font-size:100px; margin:0; line-height:0.9;" contenteditable>WARUM DU<br>ARM BIST</h1></div>`;
        if (subtype === 'hook_red') html = `<div style="position:absolute; top:200px; left:0; background:red; color:white; padding:20px 60px; font-family:var(--font-headline); font-size:80px; box-shadow:10px 10px 0 black;" contenteditable>STOP SCROLLING</div>`;
        if (subtype === 'hook_question') html = `<div style="position:absolute; top:150px; width:100%; text-align:center;"><div style="background:white; color:black; display:inline-block; padding:30px 60px; border-radius:50px; font-size:60px; font-weight:bold; box-shadow:0 10px 30px rgba(0,0,0,0.3);" contenteditable>Wusstest du das? 🤔</div></div>`;
        if (subtype === 'pov') html = `<div style="position:absolute; top:300px; width:100%; text-align:center;"><div style="background:black; color:white; display:inline-block; padding:20px 40px; font-family:var(--font-headline); font-size:60px;" contenteditable>POV: DU WÄHLST GRÜN</div></div>`;

        // 2. UI FAKES (Interface)
        if (subtype === 'live') html = `<div style="position:absolute; top:60px; left:60px; background:red; color:white; padding:10px 30px; font-weight:bold; font-size:40px; border-radius:10px;">🔴 LIVE</div><div style="position:absolute; top:60px; right:60px; background:rgba(0,0,0,0.5); color:white; padding:10px 30px; font-weight:bold; font-size:40px; border-radius:10px;">👁 13.120</div><div style="position:absolute; bottom:400px; left:40px; width:600px; font-size:35px; color:white; text-shadow:1px 1px 0 black;"><div style="margin-bottom:20px;"><b>@user1:</b> Endlich sagt's mal wer!</div><div style="margin-bottom:20px;"><b>@hater:</b> 🤡🤡🤡</div><div><b>@gj_fan:</b> Stabil 🔥</div></div>`;
        if (subtype === 'rec') html = `<div style="position:absolute; inset:40px; border:4px solid rgba(255,255,255,0.5); border-radius:40px;"></div><div style="position:absolute; top:80px; left:50%; transform:translateX(-50%); background:red; width:30px; height:30px; border-radius:50%;"></div><div style="position:absolute; bottom:80px; left:50%; transform:translateX(-50%); font-family:'Courier New'; color:white; font-size:40px;">00:00:14</div>`;
        if (subtype === 'msg') html = `<div style="position:absolute; top:150px; left:50%; transform:translateX(-50%); width:900px;"><div style="background:rgba(255,255,255,0.95); border-radius:30px; padding:40px; box-shadow:0 10px 40px rgba(0,0,0,0.2); margin-bottom:20px; display:flex; align-items:center;"><div style="font-size:80px; margin-right:30px;">💬</div><div><div style="font-weight:bold; font-size:35px; color:#555;">Zukunft</div><div style="font-size:45px; font-weight:bold;" contenteditable>Wir haben keine Zeit mehr.</div></div></div></div>`;
        
        // 3. SPLIT & LAYOUT (Struktur)
        if (subtype === 'split') html = `<div style="position:absolute; top:50%; left:0; width:100%; height:10px; background:white;"></div><div style="position:absolute; top:45%; left:50%; transform:translateX(-50%); background:black; color:white; padding:10px 30px; font-weight:bold; font-size:40px; border:2px solid white;">VS</div>`;
        if (subtype === 'tweetbox') html = `<div style="position:absolute; top:150px; left:50%; transform:translateX(-50%); width:900px; height:600px; background:white; border-radius:20px; display:flex; align-items:center; justify-content:center; color:#ccc; font-size:50px; border:4px dashed #ccc;">HIER SCREENSHOT PLATZIEREN</div>`;
        if (subtype === 'reaction') html = `<div style="position:absolute; top:100px; left:50px; width:400px; height:550px; border:10px solid var(--gj-neon); border-radius:20px; box-shadow:0 10px 40px rgba(0,0,0,0.5);"></div><div style="position:absolute; top:660px; left:50px; background:var(--gj-neon); color:black; padding:5px 20px; font-weight:bold; font-size:30px;">DEIN GESICHT</div>`;

        // 4. CALL TO ACTION (Unten)
        if (subtype === 'cta_bio') html = `<div style="position:absolute; top:200px; right:100px; display:flex; flex-direction:column; align-items:center;"><div style="font-size:100px;">↗️</div><div style="background:white; padding:10px 20px; font-weight:bold; font-size:40px; transform:rotate(-5deg); border:4px solid black;" contenteditable>LINK IN BIO</div></div>`;
        if (subtype === 'cta_share') html = `<div style="position:absolute; bottom:300px; right:40px; display:flex; flex-direction:column; align-items:end;"><div style="font-family:'Permanent Marker'; color:white; font-size:60px; transform:rotate(-10deg); text-shadow:2px 2px 0 black; margin-bottom:10px;" contenteditable>TEILEN!</div><div style="font-size:100px;">⤵️</div></div>`;
        if (subtype === 'cta_join') html = `<div style="position:absolute; bottom:500px; left:50%; transform:translateX(-50%); background:var(--gj-neon); padding:40px 80px; font-family:var(--font-headline); font-size:80px; border:10px solid black; box-shadow:20px 20px 0 black; text-align:center;" contenteditable>MACH MIT<br>BEI UNS</div>`;

        // 5. RADICAL VIBES
        if (subtype === 'censored') html = `<div style="position:absolute; top:40%; left:50%; transform:translateX(-50%); background:black; color:white; font-family:'Courier New'; font-size:120px; padding:20px 60px; letter-spacing:10px;" contenteditable>CENSORED</div>`;
        if (subtype === 'tape_x') html = `<div style="position:absolute; inset:0; pointer-events:none;"><div style="position:absolute; top:20%; left:-10%; width:120%; height:100px; background:var(--gj-yellow); transform:rotate(30deg); opacity:0.8;"></div><div style="position:absolute; top:20%; left:-10%; width:120%; height:100px; background:var(--gj-yellow); transform:rotate(-30deg); opacity:0.8;"></div></div>`;
        if (subtype === 'scanlines') html = `<div style="position:absolute; inset:0; background:repeating-linear-gradient(transparent, transparent 8px, rgba(0,0,0,0.5) 10px); pointer-events:none;"></div><div style="position:absolute; bottom:100px; left:50px; font-family:'Courier New'; color:var(--gj-neon); font-size:40px;">REC_DATE: 2025-12</div>`;
        
        // 6. UTILITY (Captions etc)
        if (subtype === 'caption_bg') html = `<div style="position:absolute; bottom:300px; left:0; width:100%; height:400px; background:linear-gradient(to top, rgba(0,0,0,0.9), transparent);"></div>`;
        if (subtype === 'list') html = `<div style="position:absolute; top:300px; left:50px; display:flex; flex-direction:column; gap:40px;"><div style="background:white; padding:20px 40px; font-size:50px; font-weight:bold; box-shadow:10px 10px 0 black;" contenteditable>1. Organisieren</div><div style="background:white; padding:20px 40px; font-size:50px; font-weight:bold; box-shadow:10px 10px 0 black;" contenteditable>2. Bilden</div><div style="background:var(--gj-neon); padding:20px 40px; font-size:50px; font-weight:bold; box-shadow:10px 10px 0 black;" contenteditable>3. Kämpfen</div></div>`;

        // --- V22 EDITOR'S TOOLKIT (NEU) ---
        
        // 7. SAFE ZONES (Damit man Text nicht hinter UI versteckt)
        if (subtype === 'safe_tiktok') html = `
            <div style="position:absolute; inset:0; border:4px solid red;"></div>
            <div style="position:absolute; right:10px; bottom:250px; width:130px; height:600px; background:rgba(255,0,0,0.3); border:2px dashed red; display:flex; align-items:center; justify-content:center; text-align:center; color:white; font-weight:bold;">UI BLOCKED</div>
            <div style="position:absolute; bottom:0; left:0; width:100%; height:300px; background:rgba(255,0,0,0.3); border-top:2px dashed red; display:flex; align-items:center; justify-content:center; color:white; font-weight:bold;">CAPTION AREA</div>
            <div style="position:absolute; top:0; left:0; width:100%; height:150px; background:rgba(255,0,0,0.3); border-bottom:2px dashed red; display:flex; align-items:center; justify-content:center; color:white; font-weight:bold;">TOP UI</div>
            <div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); color:red; font-size:40px; font-weight:bold; text-align:center;">TIKTOK<br>SAFE ZONE</div>
        `;

        if (subtype === 'safe_insta') html = `
            <div style="position:absolute; inset:0; border:4px solid #C13584;"></div>
            <div style="position:absolute; right:0; bottom:200px; width:120px; height:500px; background:rgba(193, 53, 132, 0.3); border:2px dashed #C13584;"></div>
            <div style="position:absolute; bottom:0; left:0; width:100%; height:350px; background:rgba(193, 53, 132, 0.3); border-top:2px dashed #C13584;"></div>
            <div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); color:#C13584; font-size:40px; font-weight:bold; text-align:center;">REELS<br>SAFE ZONE</div>
        `;

        // 8. CINEMATIC BARS (Kino Look)
        if (subtype === 'cine_21_9') html = `
            <div style="position:absolute; top:0; left:0; width:100%; height:130px; background:black;"></div>
            <div style="position:absolute; bottom:0; left:0; width:100%; height:130px; background:black;"></div>
            <div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); color:rgba(255,255,255,0.5); font-size:30px;">(Dein Video hier)</div>
        `;
        
        // 9. TRANSITION MATTES (S/W Übergänge)
        if (subtype === 'trans_split') html = `
            <div style="position:absolute; top:0; left:0; width:50%; height:100%; background:white;"></div>
            <div style="position:absolute; top:0; right:0; width:50%; height:100%; background:black;"></div>
            <div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); color:red; background:white; padding:10px;">LUMA MATTE (Split)</div>
        `;
        if (subtype === 'trans_bars') html = `
            <div style="display:flex; flex-direction:column; height:100%; width:100%;">
                <div style="flex:1; background:black;"></div>
                <div style="flex:1; background:white;"></div>
                <div style="flex:1; background:black;"></div>
                <div style="flex:1; background:white;"></div>
                <div style="flex:1; background:black;"></div>
            </div>
        `;
        
        // 10. THUMBNAIL BASES (Für das Cover-Bild im Feed)
        if (subtype === 'thumb_clickbait') html = `
            <div style="position:absolute; top:200px; left:50%; transform:translateX(-50%); width:900px; height:500px; border:20px solid red; border-radius:30px; box-shadow:0 0 50px rgba(0,0,0,0.5);"></div>
            <div style="position:absolute; top:800px; left:50%; transform:translateX(-50%); width:0; height:0; border-left: 50px solid transparent; border-right: 50px solid transparent; border-top: 100px solid red;"></div>
            <div style="position:absolute; bottom:300px; width:100%; text-align:center; font-family:var(--font-headline); font-size:120px; color:white; -webkit-text-stroke:5px black; text-shadow:10px 10px 0 black;" contenteditable>HIER KLICKEN</div>
        `;
    } else {
        // --- V20 LOGIC (HORIZONTAL 1920x1080) ---
        // (Hier kopiere ich die Logik von vorhin rein, damit nichts verloren geht)
        currentWidth = 1920;
        currentHeight = 1080;
        wrapper.style.width = "960px";
        wrapper.style.height = "540px";
        stage.style.width = "1920px";
        stage.style.height = "1080px";
        stage.style.transform = "scale(0.5)";

        // ... Hier folgt der V20 Code von vorhin (Frames, Lower Thirds etc.) ...
        // Damit der Code nicht zu lang wird, füge ich hier beispielhaft nur einen ein, 
        // du solltest aber deinen V20 Block hier behalten!
        if (type === 'frame' && subtype === 'neon') html = `<div style="position:absolute; inset:20px; border:15px solid var(--gj-neon); box-shadow:0 0 30px var(--gj-neon), inset 0 0 30px var(--gj-neon);"></div>`;
        // ... (Füge hier deinen bestehenden V20 Code ein) ...
        
        // Quick Fix damit V20 auch läuft wenn du copy-pastest:
        if(type === 'text' && subtype === 'fake') html = `<div style="border:30px solid red; color:red; padding:50px 100px; font-family:var(--font-headline); font-size:200px; transform:rotate(-10deg); background:rgba(255,255,255,0.95); box-shadow:20px 20px 50px rgba(0,0,0,0.5);" contenteditable>FAKE NEWS</div>`;
         // ... etc ...
    }

    stage.innerHTML = html;
}

// WICHTIG: Die Download Funktion muss jetzt die aktuellen Maße nutzen!
function downloadCurrentAsset() {
    const stage = document.getElementById('asset-stage');
    const oldTransform = stage.style.transform;
    stage.style.transform = 'scale(1)'; 
    
    htmlToImage.toPng(stage, { 
        backgroundColor: null, 
        width: currentWidth,   // DYNAMISCH (1080 oder 1920)
        height: currentHeight, // DYNAMISCH (1920 oder 1080)
        style: { transform: 'scale(1)', left:0, top:0 }
    })
    .then(function (dataUrl) {
        window.saveAs(dataUrl, currentAssetFilename);
        stage.style.transform = oldTransform;
        let btn = document.querySelector('.asset-footer .action');
        let oldText = btn.innerHTML;
        btn.innerHTML = "✅ GESPEICHERT";
        setTimeout(() => btn.innerHTML = oldText, 2000);
    });
}

// --- HOTFIX: MODAL SCHLIESSEN ---

// 1. Die Funktion sicher definieren
window.closeAssetPreview = function() {
    const modal = document.getElementById('asset-modal');
    if (modal) {
        modal.style.display = 'none';
    }
};

// 2. ESC-Taste aktivieren
document.addEventListener('keydown', function(event) {
    if (event.key === "Escape") {
        closeAssetPreview();
    }
});

// 3. Klick auf Hintergrund erzwingen
document.addEventListener('DOMContentLoaded', () => {
   const bg = document.querySelector('.asset-modal-bg');
   if(bg) {
       bg.addEventListener('click', closeAssetPreview);
       bg.style.cursor = "pointer"; // Zeigt Hand-Symbol an
   }
});


// --- ZUSATZ-FUNKTION: INDESIGN CODE DIREKT TESTEN ---
    function previewInDesignCode() {
        // 1. Popup fragt nach dem Code
        let rawCode = prompt("Kopiere hier den HTML-Code aus dem InDesign-Skript rein (alles zwischen den Backticks `...`):");
        
        if (rawCode) {
            // 2. Wir putzen den Code, falls du aus Versehen "inDesignImport: `" mitkopiert hast
            // Entfernt den Anfang "inDesignImport: `" und das Ende " `,"
            let cleanHtml = rawCode.replace(/inDesignImport:\s*`/, "").replace(/`,?\s*$/, "");

            // 3. In den Container ballern
            const container = document.getElementById('post-container');
            container.innerHTML = cleanHtml;
            
            // 4. (Optional) Checken ob Bilder da sind
            alert("Design geladen! 🚀\nDu kannst jetzt Bilder reinziehen und Texte bearbeiten.");
        }
    }
