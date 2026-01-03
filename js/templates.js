/* 
   GJ TEMPLATE COLLECTION
*/

const TEMPLATES = {
    
    // --- 1. STANDARD LAYOUTS ---
    
    // KORRIGIERT: Linz Classic
    linz: `
        <div class="tpl-linz h-100 flex-col" style="background:white; display:flex; flex-direction:column;">
            <div style="padding:40px 40px 0 40px;">
                <h2 style="font-family:var(--font-body); font-weight:bold; font-size:30px; color:var(--gj-dark); margin:0;" contenteditable>BACKEN & DISKUTIEREN</h2>
            </div>
            <div style="padding:0 40px; margin-bottom:20px;">
                <h1 style="font-family:var(--font-headline); font-size:120px; line-height:0.85; color:black; margin:0;" contenteditable>KEKSE,<br>KREUZ UND<br>KOPFTUCH</h1>
            </div>
            <div style="flex:1; position:relative; min-height:400px;">
                <img src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70" class="g-img-tag user-image-target" style="width:100%; height:100%; object-fit:cover;">
            </div>
            <div style="background:var(--gj-neon); padding:30px 40px;">
                <p style="font-family:var(--font-headline); font-size:50px; margin:0; color:black;" contenteditable>5. DEZ, 17:00</p>
                <p style="font-family:var(--font-body); font-size:30px; margin:0; color:black;" contenteditable>Linz, Landgutstraße</p>
            </div>
        </div>
    `,

    purple: `
        <div class="tpl-purple flex-col h-100">
            <div style="display:flex; border-bottom:3px solid white;">
                <div style="background:white; color:#5c4b8a; flex:1; padding:30px; font-size:40px; font-weight:bold;" contenteditable>ACT NOW</div>
                <div style="background:white; color:#5c4b8a; padding:30px; font-size:40px; font-weight:bold; border-left:3px solid #5c4b8a;" contenteditable>16.11</div>
            </div>
            <div style="background:#5c4b8a; padding:60px;">
                <h1 style="font-size:110px; line-height:0.9; color:var(--gj-yellow); margin:0;" contenteditable>LEBEN STATT<br>HACKELN</h1>
                <p style="color:white; font-size:50px; margin-top:20px;" contenteditable>Workshop zur Kritik der Arbeit</p>
            </div>
            <div style="flex:1; position:relative; overflow:hidden; border-top:3px solid white;">
                <img src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8" class="g-img-tag user-image-target">
            </div>
            <div style="background:var(--gj-yellow); padding:30px; display:flex; justify-content:space-between; color:black; font-size:40px; font-weight:bold;">
                <span contenteditable>Grünes Haus</span><span contenteditable>17:00 Uhr</span>
            </div>
        </div>
    `,

    side: `
        <div class="tpl-side" style="display:flex; height:100%;">
            <div style="width:60px; background:var(--gj-lilac); border-right:3px solid var(--gj-dark);"></div>
            <div style="flex:1; display:flex; flex-direction:column;">
                <div style="background:white; padding:40px; border-bottom:3px solid var(--gj-dark);">
                    <h2 style="font-size:60px; margin:0; color:var(--gj-dark);" contenteditable>AUSFLUG</h2>
                </div>
                <div style="background:var(--gj-neon); padding:60px 40px;">
                    <h1 style="font-size:100px; line-height:0.9; margin:0; color:var(--gj-dark);" contenteditable>SCHLOSS<br>HARTHEIM</h1>
                </div>
                <div style="flex:1; position:relative; overflow:hidden; border-top:3px solid var(--gj-dark);">
                    <img src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?q=80&w=1080&auto=format&fit=crop" class="g-img-tag user-image-target">
                </div>
                <div style="background:white; padding:40px; color:var(--gj-dark);">
                    <p style="font-size:70px; margin:0; font-family:'Cy Grotesk Wide';" contenteditable>26. OKT, 10:30</p>
                </div>
            </div>
        </div>
    `,

    // =========================================
    // FIXES & NEUE PRESSE-TEMPLATES
    // =========================================

    // FIX: QUOTE STANDARD (Robuster & Cleaner)
    quote: `
        <div class="tpl-quote h-100 flex-col" style="background:var(--gj-dark); justify-content:center; padding:70px; color:white;">
            <div style="font-family:var(--font-headline); font-size:200px; line-height:0.8; color:var(--gj-neon); opacity:0.8;">“</div>
            <h1 style="font-family:var(--font-headline); font-size:80px; margin:30px 0 50px 0; line-height:1.1;" contenteditable>
                "Wir brauchen keine kleinen Schritte, wir brauchen den großen Sprung."
            </h1>
             <div style="display:flex; align-items:center;">
                <div style="width:60px; height:6px; background:var(--gj-neon); margin-right:25px;"></div>
                <div>
                    <div style="font-family:var(--font-body); font-size:35px; font-weight:bold;" contenteditable>Anna Mayer</div>
                    <div style="font-family:var(--font-body); font-size:30px; color:#ccc;" contenteditable>Sprecherin GJ OÖ</div>
                </div>
            </div>
        </div>
    `,

    // FIX: PRESS STANDARD (Klassisch Weiß)
    press: `
        <div class="tpl-press h-100 flex-col" style="background:white; color:black; padding:60px;">
            <div style="border-bottom:4px solid var(--gj-dark); padding-bottom:20px; margin-bottom:40px; display:flex; justify-content:space-between; align-items:end;">
                <h1 style="font-family:var(--font-headline); font-size:50px; margin:0; color:var(--gj-dark); text-transform:uppercase;">Pressemitteilung</h1>
                 <div style="font-family:var(--font-body); font-size:30px; color:#666;" contenteditable>Linz, 24.10.2025</div>
            </div>
             <h2 style="font-family:var(--font-headline); font-size:75px; margin:0 0 40px 0; line-height:1.1;" contenteditable>
                GRÜNE JUGEND FORDERT SOFORTIGES HANDELN BEIM LEERSTAND.
            </h2>
            <div style="flex:1; font-family:var(--font-body); font-size:38px; line-height:1.5;">
                <p contenteditable>
                    <b>Linz.</b> Hier steht der Fließtext der Pressemitteilung. Er sollte klar und deutlich die Position der Grünen Jugend Oberösterreich darstellen. Wichtige Fakten zuerst.
                </p>
                <p contenteditable style="margin-top:30px; padding-left:30px; border-left:6px solid var(--gj-neon); font-style:italic;">
                    "Zitate von Sprecher*innen lockern den Text auf und geben eine persönliche Note, die für Social Media wichtig ist", sagt Max Mustermann.
                </p>
            </div>
             <div style="margin-top:auto; padding-top:30px; border-top:2px solid #ccc; font-family:var(--font-body); font-size:25px; color:#666; display:flex; justify-content:space-between;">
                <div contenteditable><b>Rückfragen:</b> Anna Sprecherin, +43 660 1234567</div>
                <div contenteditable>oberoesterreich@gruene-jugend.at</div>
            </div>
        </div>
    `,

    // NEU 1: PRESS ALERT (Dringend / Skandal)
    pressAlert: `
        <div class="tpl-press-alert h-100 flex-col" style="background:black; color:white; padding:20px;">
            <div style="background:red; color:white; text-align:center; padding:15px; font-family:var(--font-headline); font-size:40px;">+++ DRINGENDE PRESSEAUSSENDUNG +++</div>
            <div style="border:4px solid red; flex:1; padding:50px; display:flex; flex-direction:column;">
                <h1 style="font-family:var(--font-headline); font-size:90px; color:red; line-height:1; margin-bottom:40px;" contenteditable>REGIERUNG BRICHT KLIMA-VERSPRECHEN.</h1>
                <p style="font-family:var(--font-body); font-size:45px; line-height:1.4;" contenteditable>
                    Das heute beschlossene Gesetz ist ein Schlag ins Gesicht für unsere Generation. Wir kündigen Widerstand an.
                </p>
                <div style="margin-top:auto;">
                    <div style="background:red; color:white; display:inline-block; padding:10px 30px; font-size:30px; font-weight:bold;">STATEMENT FOLGT.</div>
                </div>
            </div>
        </div>
    `,

    // NEU 2: PRESS FACT SHEET (Sachlich / Daten)
    pressFact: `
        <div class="tpl-press-fact h-100 flex-col" style="background:#f4f4f4; padding:60px; color:black;">
            <div style="display:flex; align-items:center; margin-bottom:40px;">
                <div style="width:60px; height:60px; background:var(--gj-dark); margin-right:20px;"></div>
                 <h1 style="font-family:var(--font-headline); font-size:50px; margin:0; color:var(--gj-dark);">FAKTENCHECK PRESSE</h1>
            </div>
            <h2 style="font-family:var(--font-body); font-weight:bold; font-size:60px; margin-bottom:40px;" contenteditable>Thema: Budgetkürzungen 2025</h2>
            
            <div style="background:white; padding:40px; border-radius:20px; box-shadow:0 10px 20px rgba(0,0,0,0.1); flex:1;">
                <ul style="font-family:var(--font-body); font-size:40px; line-height:1.6; padding-left:40px;">
                    <li contenteditable>Jugendarbeit wird um 20% gekürzt.</li>
                    <li contenteditable>Klimaschutz-Fonds wird halbiert.</li>
                    <li contenteditable>Fakt 3: Geld fließt stattdessen in Straßenbau.</li>
                </ul>
            </div>
             <div style="margin-top:40px; font-family:var(--font-body); font-size:30px; color:#666;" contenteditable>Quelle: Eigene Berechnung / Haushaltsentwurf</div>
        </div>
    `,

    // NEU 3: PRESS STATEMENT MODERN (Social Media optimiert)
    pressModern: `
        <div class="tpl-press-mod h-100 flex-col" style="background:var(--gj-dark); justify-content:center; align-items:center; padding:40px;">
            <div style="background:var(--gj-white); width:100%; padding:60px; border-radius:30px; box-shadow:0 20px 40px rgba(0,0,0,0.3);">
                <div style="font-family:var(--font-body); font-size:30px; color:var(--gj-dark); font-weight:bold; text-transform:uppercase; margin-bottom:20px;">Offizielles Statement</div>
                <h1 style="font-family:var(--font-headline); font-size:70px; line-height:1.1; color:black; margin-bottom:40px;" contenteditable>
                    WIR FORDERN EINEN MIE-TEN-DECKEL FÜR STUDIERENDE.
                </h1>
                <div style="width:100px; height:6px; background:var(--gj-neon); margin-bottom:40px;"></div>
                <p style="font-family:var(--font-body); font-size:40px; line-height:1.4; color:#333;" contenteditable>
                    Wohnen ist ein Grundrecht, keine Ware. Die aktuelle Situation in Unistädten ist untragbar. Unsere Forderungen liegen am Tisch.
                </p>
                <div style="margin-top:40px; display:flex; align-items:center;">
                    <div style="width:60px; height:60px; background:var(--gj-neon); border-radius:50%; margin-right:20px;"></div>
                    <div style="font-size:30px; font-weight:bold;">Grüne Jugend OÖ</div>
                </div>
            </div>
        </div>
    `,

    // NEU 4: PRESS HEADLINE (Nur die Schlagzeile)
    pressHead: `
        <div class="tpl-press-head h-100 flex-col" style="background:white; padding:60px; justify-content:center;">
            <div style="font-family:var(--font-headline); font-size:40px; color:var(--gj-dark); border-bottom:4px solid var(--gj-neon); display:inline-block; margin-bottom:40px; padding-bottom:10px;">PRESSE EILMELDUNG</div>
            <h1 style="font-family:var(--font-headline); font-size:130px; line-height:0.9; color:black;" contenteditable>
                KOALITION<br>GEPLATZT.
            </h1>
            <p style="font-family:var(--font-body); font-size:50px; margin-top:40px; color:#666;" contenteditable>
                GJ OÖ fordert Neuwahlen statt Hinterzimmer-Deals.
            </p>
        </div>
    `,

    // NEU 5: PRESS SPLIT (Bild + Text)
    pressSplit: `
        <div class="tpl-press-split h-100" style="display:flex;">
            <div style="flex:1; background:var(--gj-dark); color:white; padding:60px; display:flex; flex-direction:column; justify-content:center;">
                <div style="font-family:var(--font-headline); font-size:30px; color:var(--gj-neon); margin-bottom:20px;">PRESSE BILDMATERIAL</div>
                <h1 style="font-family:var(--font-headline); font-size:70px; line-height:1.1; margin-bottom:40px;" contenteditable>
                    AKTION GEGEN<br>BODENVERBRAUCH
                </h1>
                <p style="font-family:var(--font-body); font-size:35px; line-height:1.4;" contenteditable>
                    Heute morgen haben Aktivist*innen die Baustelle besetzt. Wir fordern einen sofortigen Stopp.
                </p>
            </div>
            <div style="flex:1; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1596791227091-689974201385');"></div>
                 <div style="position:absolute; bottom:0; left:0; background:white; color:black; padding:10px 30px; font-size:25px;">FOTO ZUR VFF. (© GJ OÖ)</div>
            </div>
        </div>
    `,

    eventStd: `
        <div class="tpl-event-std h-100 flex-col">
            <div class="img-c" style="flex:1; overflow:hidden; position:relative;">
                <img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94" class="g-img-tag user-image-target">
            </div>
            <div class="info-c" style="background:var(--gj-neon); padding:60px; color:var(--gj-dark);">
                <h1 style="font-size:100px; line-height:0.9;" contenteditable>NEUEN<br>MITGLIEDER<br>TREFFEN</h1>
                <div style="display:grid; grid-template-columns:1fr 1fr; margin-top:40px; font-size:35px; font-weight:bold; border-top:3px solid var(--gj-dark); padding-top:20px;">
                    <div contenteditable>DO, 12.11.</div>
                    <div contenteditable>19:00 UHR</div>
                    <div contenteditable style="grid-column:span 2; margin-top:20px;">JUGENDZENTRUM</div>
                </div>
            </div>
        </div>
    `,

    // --- 2. CREATIVE LAYOUTS ---

    notify: `
        <div class="tpl-notify h-100">
            <div class="bg g-img-bg user-image-target" style="background-image:url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe');"></div>
            <div class="content">
                <div class="notify-item">
                    <div class="notify-head">
                        <span>NACHRICHTEN</span><span>JETZT</span>
                    </div>
                    <div class="notify-body" contenteditable>Klimakrise: Wir haben keine Zeit mehr.</div>
                </div>
                <div class="notify-item">
                    <div class="notify-head">
                        <span>POLITIK</span><span>VOR 5 MIN</span>
                    </div>
                    <div class="notify-body" contenteditable>Wir blockieren weiter.</div>
                </div>
            </div>
        </div>
    `,

    receipt: `
        <div class="tpl-receipt h-100">
            <div class="receipt-paper">
                <div style="text-align:center; font-size:50px; margin-bottom:50px; font-family:'Space Grotesk'; color:black;">*** RECHNUNG ***</div>
                <div class="r-row"><span contenteditable>BODENVERSIEGELUNG</span><span contenteditable>UNBEZAHLBAR</span></div>
                <div class="r-row"><span contenteditable>LOBBYISMUS</span><span contenteditable>$$$</span></div>
                <div class="r-row"><span contenteditable>ZUKUNFT</span><span contenteditable>GRATIS</span></div>
                <div style="border-top:5px solid black; margin-top:50px; padding-top:20px; font-size:70px; font-weight:bold; color:black;" contenteditable>SUMME: SYSTEM CHANGE</div>
            </div>
        </div>
    `,

    os: `
        <div style="background:#00491e; height:100%; display:flex; align-items:center; justify-content:center;">
            <div style="background:#c0c0c0; border:6px solid white; border-right-color:#444; border-bottom-color:#444; width:90%; box-shadow:20px 20px 0 rgba(0,0,0,0.5);">
                <div style="background:#000080; color:white; padding:20px; font-size:40px; font-weight:bold; display:flex; justify-content:space-between;">
                    <span>SYSTEM ERROR</span><span>X</span>
                </div>
                <div style="padding:80px; font-size:50px; color:black; display:flex; align-items:center; gap:40px;">
                    <span style="font-size:120px;">⚠️</span>
                    <span contenteditable>Regierung reagiert nicht.<br>Prozess 'Kapitalismus' beenden?</span>
                </div>
                <div style="text-align:center; padding-bottom:50px;">
                    <button style="font-size:40px; padding:20px 60px; background:#c0c0c0; border:4px solid black; box-shadow:inset 3px 3px white;">SOFORT BEENDEN</button>
                </div>
            </div>
        </div>
    `,

    sticker: `
        <div class="tpl-sticker h-100">
            <div class="sticker-bg"></div>
            <div class="sticker-card">
                <h1 style="font-size:120px; line-height:0.85; margin:0; color:black;" contenteditable>PLATZ<br>NEHMEN</h1>
                <p style="font-size:40px; color:black; margin-top:20px;" contenteditable>Wir weichen nicht.</p>
            </div>
        </div>
    `,

    ticket: `
        <div style="background:#00491e; height:100%; display:flex; align-items:center; justify-content:center; padding:50px;">
            <div style="background:white; width:100%; border-radius:40px; overflow:hidden;">
                <div style="background:#92ce25; padding:50px; border-bottom:4px dashed black;">
                    <h2 style="margin:0; font-size:40px; color:black;">BOARDING PASS</h2>
                </div>
                <div style="padding:60px; color:black;">
                    <div style="color:#888; font-size:40px;">DESTINATION</div>
                    <div style="font-size:140px; line-height:0.9;" class="ticket-dest" contenteditable>BETTER<br>FUTURE</div>
                    <div style="display:flex; gap:100px; margin-top:50px;">
                        <div><div style="color:#888; font-size:30px;">DATE</div><div style="font-size:50px; font-weight:bold;" contenteditable>24. OKT</div></div>
                        <div><div style="color:#888; font-size:30px;">GATE</div><div style="font-size:50px; font-weight:bold;" contenteditable>DEMO</div></div>
                    </div>
                </div>
            </div>
        </div>
    `,

    news: `
        <div style="background:#f4f4f4; height:100%; padding:60px; color:black;">
            <div style="border-bottom:6px solid black; padding-bottom:20px; font-family:'Times New Roman'; font-size:50px; display:flex; justify-content:space-between; text-transform:uppercase;">
                <span>The Daily Truth</span><span>Gratis</span>
            </div>
            <h1 style="font-size:130px; line-height:0.9; margin:50px 0; text-transform:uppercase;" contenteditable>JUGEND<br>MACHT DRUCK</h1>
            <div style="height:500px; background:#999; margin-bottom:50px; overflow:hidden; position:relative;">
                <img src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3" class="g-img-tag user-image-target" style="filter:grayscale(100%);">
            </div>
            <div style="column-count:2; column-gap:50px; font-size:35px; text-align:justify;" contenteditable>
                Hier steht der Text für den Artikel. Er kann lang sein und über zwei Spalten gehen. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Wir fordern echte Veränderung und keine leeren Versprechen mehr.
            </div>
        </div>
    `,

    search: `
        <div style="background:white; height:100%; display:flex; flex-direction:column; justify-content:center; padding:80px;">
            <div style="font-size:150px; font-weight:900; text-align:center; margin-bottom:80px; font-family:'Inter';">
                <span style="color:#4285F4">G</span><span style="color:#EA4335">o</span><span style="color:#FBBC05">o</span><span style="color:#4285F4">d</span><span style="color:#34A853">Bye</span>
            </div>
            <div style="border:5px solid #ccc; border-radius:100px; padding:40px; font-size:50px; display:flex; justify-content:space-between; color:#333; box-shadow:0 10px 30px rgba(0,0,0,0.05);">
                <span contenteditable>Warum tut niemand was?</span><span>🔍</span>
            </div>
            <div style="padding:40px; margin-top:40px;">
                <div style="font-size:40px; color:#EA4335; font-style:italic;">Meinten Sie: <span style="color:#4285F4; text-decoration:underline; font-weight:bold;" contenteditable>Selber aktiv werden</span></div>
            </div>
        </div>
    `,

    // --- NEW CREATIVE (V4) ---

    slice: `
        <div class="tpl-slice h-100">
            <div class="slice-chart">
                <div class="slice-inner" contenteditable>75%</div>
            </div>
            <div class="slice-label" contenteditable>DER JUNGEN MENSCHEN<br>WOLLEN VERÄNDERUNG</div>
        </div>
    `,

    debate: `
        <div class="tpl-debate h-100">
            <div class="debate-l">
                <div class="debate-h" contenteditable>PROFIT</div>
                <div class="debate-p" contenteditable>Kurzfristige Gewinne für wenige Aktionäre.</div>
            </div>
            <div class="debate-r">
                <div class="debate-h" contenteditable>ZUKUNFT</div>
                <div class="debate-p" contenteditable>Lebenswerte Welt für alle Generationen.</div>
            </div>
        </div>
    `,

    ba: `
        <div class="tpl-ba h-100">
            <div class="ba-top">
                <div class="ba-badge">VORHER</div>
                <div class="g-img-bg user-image-target" style="position:absolute; inset:0; filter:grayscale(100%); background-image:url('https://images.unsplash.com/photo-1596423985392-f08940827252');"></div>
            </div>
            <div class="ba-bot">
                <div class="ba-badge">NACHHER</div>
                <div class="g-img-bg user-image-target" style="position:absolute; inset:0; background-image:url('https://images.unsplash.com/photo-1523580494863-6f3031224c94');"></div>
            </div>
        </div>
    `,

    burst: `
        <div class="tpl-burst h-100">
            <div class="burst-bg"></div>
            <div class="burst-card">
                <div class="burst-text" contenteditable>ES GIBT KEINEN PLANET B!</div>
            </div>
        </div>
    `,

    cd: `
        <div class="tpl-cd h-100">
            <div class="cd-label">NOCH</div>
            <div class="cd-num" contenteditable>3</div>
            <div class="cd-label" contenteditable>JAHRE ZEIT</div>
        </div>
    `,

    facts: `
        <div class="tpl-facts h-100">
            <div class="fact-row">
                <div class="fact-icon">🌡️</div>
                <div class="fact-text" contenteditable>1.5 Grad Ziel ist akut gefährdet.</div>
            </div>
            <div class="fact-row">
                <div class="fact-icon">💶</div>
                <div class="fact-text" contenteditable>Milliarden an Subventionen für Öl & Gas.</div>
            </div>
            <div class="fact-row">
                <div class="fact-icon">✊</div>
                <div class="fact-text" contenteditable>Wir sind die letzte Generation, die handeln kann.</div>
            </div>
        </div>
    `,

    plan: `
        <div class="tpl-plan h-100">
            <h1 style="font-size:80px; margin-bottom:60px;">UNSER PLAN</h1>
            <div class="plan-step">
                <div class="plan-num">1</div>
                <div class="plan-txt" contenteditable>Organisieren und vernetzen.</div>
            </div>
            <div class="plan-step">
                <div class="plan-num">2</div>
                <div class="plan-txt" contenteditable>Auf die Straße gehen.</div>
            </div>
            <div class="plan-step">
                <div class="plan-num">3</div>
                <div class="plan-txt" contenteditable>Politik unter Druck setzen.</div>
            </div>
        </div>
    `,

    info: `
        <div class="tpl-info h-100">
            <div>
                <div class="info-stat" contenteditable>99%</div>
                <div class="info-desc" contenteditable>Der Wissenschaftler sind sich einig.</div>
            </div>
            <div class="info-bar"><div class="info-fill"></div></div>
            <div style="margin-top:40px; font-size:40px; color:#666;" contenteditable>Es gibt keinen Zweifel am menschengemachten Klimawandel.</div>
        </div>
    `,

    qa: `
        <div class="tpl-qa h-100">
            <div class="qa-q" contenteditable>Warum blockiert ihr Straßen?</div>
            <div class="qa-a" contenteditable>Weil wir sonst ignoriert werden.</div>
            <div class="qa-q" contenteditable>Aber die Autofahrer?</div>
            <div class="qa-a" contenteditable>Stau ist nervig. Klimakollaps ist tödlich.</div>
        </div>
    `,

    flash: `
        <div class="tpl-flash h-100">
            <div class="flash-badge">BREAKING NEWS</div>
            <div class="flash-head" contenteditable>REGIERUNG<br>BESCHLIESST<br>NICHTS.</div>
            <div style="margin-top:40px; font-size:40px; font-weight:bold;" contenteditable>Wieder keine Maßnahmen gegen die Krise.</div>
        </div>
    `,

    play: `
        <div class="tpl-play h-100">
            <div class="play-cover">🎵</div>
            <div class="play-title" contenteditable>SYSTEM CHANGE</div>
            <div class="play-artist" contenteditable>The People</div>
            <div class="play-ctrl">⏮ ⏸ ⏭</div>
        </div>
    `,

    testi: `
        <div class="tpl-testi h-100">
            <div class="testi-pic g-img-bg user-image-target" style="background-image:url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2');"></div>
            <div class="testi-txt" contenteditable>"Ich engagiere mich, weil ich nicht zusehen will, wie meine Zukunft verbrannt wird."</div>
            <div class="testi-name" contenteditable>– LISA, 19</div>
        </div>
    `,

    events: `
        <div class="tpl-events h-100">
            <div class="event-card">
                <div class="event-date" contenteditable>12<br>OKT</div>
                <div class="event-info" contenteditable>Plenum</div>
            </div>
            <div class="event-card">
                <div class="event-date" contenteditable>15<br>OKT</div>
                <div class="event-info" contenteditable>Demo Wien</div>
            </div>
            <div class="event-card">
                <div class="event-date" contenteditable>20<br>OKT</div>
                <div class="event-info" contenteditable>Workshop</div>
            </div>
        </div>
    `,

    quiz: `
        <div class="tpl-quiz h-100">
            <div class="quiz-q" contenteditable>WER IST SCHULD AN DER KRISE?</div>
            <div class="quiz-opt" contenteditable>A) Die Jugend</div>
            <div class="quiz-opt" style="background:var(--gj-neon); border-color:var(--gj-neon);" contenteditable>B) Fossile Konzerne</div>
            <div class="quiz-opt" contenteditable>C) Niemand</div>
        </div>
    `,

    mani: `
        <div class="tpl-mani h-100">
            <div class="mani-txt" contenteditable>WIR SIND NICHT RADIKAL.<br>DIE REALITÄT IST ES.</div>
        </div>
    `,

    icon: `
        <div class="tpl-icon h-100">
            <div class="icon-c">✊</div>
            <div class="icon-t" contenteditable>SOLIDARITÄT<br>STATT<br>ELLBOGEN</div>
        </div>
    `,

    time: `
        <div class="tpl-time h-100">
            <div class="time-line"></div>
            <div class="time-item">
                <div class="time-dot"></div>
                <div class="time-year" contenteditable>2018</div>
                <div class="time-txt" contenteditable>Fridays for Future beginnt.</div>
            </div>
            <div class="time-item">
                <div class="time-dot"></div>
                <div class="time-year" contenteditable>2020</div>
                <div class="time-txt" contenteditable>Klimavolksbegehren.</div>
            </div>
            <div class="time-item">
                <div class="time-dot"></div>
                <div class="time-year" contenteditable>HEUTE</div>
                <div class="time-txt" contenteditable>Wir machen weiter.</div>
            </div>
        </div>
    `,

    sidenote: `
        <div class="tpl-sidenote h-100">
            <div class="side-img g-img-bg user-image-target" style="background-image:url('https://images.unsplash.com/photo-1504711434969-e33886168f5c');"></div>
            <div class="side-col">
                <div class="side-txt" contenteditable>WISSENSWERTES</div>
            </div>
        </div>
    `,

    comp: `
        <div class="tpl-comp h-100">
            <div class="comp-row comp-head">
                <div contenteditable>ÖVP</div>
                <div contenteditable>WIR</div>
            </div>
            <div class="comp-row">
                <div contenteditable>Autobahn</div>
                <div contenteditable>Bahn</div>
            </div>
            <div class="comp-row">
                <div contenteditable>Profit</div>
                <div contenteditable>Mensch</div>
            </div>
            <div class="comp-row">
                <div contenteditable>Gestern</div>
                <div contenteditable>Morgen</div>
            </div>
        </div>
    `,

    proof: `
        <div class="tpl-proof h-100">
            <div class="proof-stat" contenteditable>10K</div>
            <div class="proof-sub" contenteditable>MENSCHEN AUF DER STRASSE</div>
        </div>
    `,

    // --- 3. NEWS & EDUCATION (V5) ---

    newsCover: `
        <div class="tpl-news-cover">
            <div class="nc-img">
                <div class="nc-tag" contenteditable>NEWS</div>
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1080&auto=format&fit=crop');"></div>
            </div>
            <div class="nc-body">
                <h1 class="nc-head" contenteditable>WARUM WIR<br>STREIKEN</h1>
                <div style="font-size:35px;" contenteditable>Eine kurze Erklärung für alle, die es immer noch nicht checken.</div>
            </div>
            <div class="slide-dots"><div class="dot active"></div><div class="dot"></div><div class="dot"></div></div>
        </div>
    `,

    newsText: `
        <div class="tpl-news-text">
            <h2 class="nt-head" contenteditable>WAS IST PASSIERT?</h2>
            <div class="nt-body" contenteditable>
                Gestern hat der Nationalrat ein neues Gesetz verabschiedet. 
                <br><br>
                Das bedeutet konkret:<br>
                <span class="nt-highlight">Kein Geld für Klimaschutz.</span><br>
                <span class="nt-highlight">Mehr Geld für Autobahnen.</span>
                <br><br>
                Das ist ein Skandal, den wir so nicht hinnehmen werden.
            </div>
            <div class="slide-dots"><div class="dot"></div><div class="dot active"></div><div class="dot"></div></div>
        </div>
    `,

    newsMyth: `
        <div class="tpl-news-myth">
            <div class="myth-top">
                <div class="myth-label">MYTHOS</div>
                <div style="font-size:50px; font-weight:bold; color:#555;" contenteditable>"Klimaschutz ist zu teuer für uns."</div>
                <div class="myth-x">✕</div>
            </div>
            <div class="myth-bot">
                <div class="myth-label" style="color:var(--gj-dark);">WAHRHEIT</div>
                <div style="font-size:50px; font-weight:bold; color:var(--gj-dark);" contenteditable>Kein Klimaschutz kostet uns unsere Existenzgrundlage. Das ist unbezahlbar.</div>
            </div>
        </div>
    `,

    newsTweet: `
        <div class="tpl-news-tweet">
            <div class="tweet-card">
                <div class="tweet-header">
                    <div class="tweet-avi g-img-bg user-image-target" style="background-image:url('https://images.unsplash.com/photo-1570295999919-56ceb5ecca61');"></div>
                    <div class="tweet-meta">
                        <strong style="color:black; display:block;" contenteditable>Max Mustermann</strong>
                        <span contenteditable>@max_aktivist</span>
                    </div>
                </div>
                <div class="tweet-content" contenteditable>
                    Es ist eigentlich ganz einfach: Wenn wir den Planeten zerstören, gibt es auch keine Wirtschaft mehr. #SystemChange
                </div>
            </div>
        </div>
    `,

    newsStat: `
        <div class="tpl-news-stat">
            <div class="stat-huge" contenteditable>73%</div>
            <div class="stat-context" contenteditable>der Emissionen werden von nur 100 Firmen verursacht.</div>
            <div style="margin-top:60px; font-size:30px; color:#888;">QUELLE: CARBON MAJORS REPORT</div>
        </div>
    `,

    newsList: `
        <div class="tpl-news-list">
            <h2 class="list-head" contenteditable>3 GRÜNDE FÜR...</h2>
            <div class="list-item">
                <div class="list-bullet">1</div>
                <div class="list-content" contenteditable>Weil es fair ist. Reiche müssen für ihre Verschmutzung zahlen.</div>
            </div>
            <div class="list-item">
                <div class="list-bullet">2</div>
                <div class="list-content" contenteditable>Weil wir es uns leisten können. Geld ist genug da.</div>
            </div>
            <div class="list-item">
                <div class="list-bullet">3</div>
                <div class="list-content" contenteditable>Weil es keine Alternative gibt.</div>
            </div>
        </div>
    `,

    newsDef: `
        <div class="tpl-news-def">
            <div class="def-word" contenteditable>Greed·fla·tion</div>
            <div class="def-phon">[ˈɡriːdˌfleɪʃən]</div>
            <div class="def-text" contenteditable>
                Wenn Konzerne die allgemeine Inflation als Ausrede nutzen, um ihre Preise künstlich zu erhöhen und Rekordgewinne einzufahren, während wir ärmer werden.
            </div>
        </div>
    `,

    // KORRIGIERT: News Quote (Bild Handling verbessert)
    newsQuote: `
        <div class="tpl-news-quote h-100 flex-col">
            <div style="flex:1; position:relative; overflow:hidden;">
                <div class="g-img-bg user-image-target" style="position:absolute; inset:0; background-image:url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2'); background-size:cover; background-position:center;"></div>
            </div>
            <div style="background:var(--gj-white); padding:60px; display:flex; flex-direction:column; justify-content:center;">
                <div style="font-size:100px; color:var(--gj-neon); line-height:0.5;">“</div>
                <div style="font-family:var(--font-headline); font-size:50px; margin:20px 0; line-height:1.2; color:black;" contenteditable>
                    "Wir haben nicht mehr die Zeit für kleine Schritte. Wir brauchen jetzt den großen Sprung."
                </div>
                <div style="font-family:var(--font-body); font-size:30px; font-weight:bold; color:var(--gj-dark); text-transform:uppercase;" contenteditable>— DR. KLIMA FORSCHERIN</div>
            </div>
        </div>
    `,

    newsSum: `
        <div class="tpl-news-sum">
            <div class="sum-card">
                <div class="sum-head" contenteditable>ZUSAMMENGEFASST</div>
                <div class="sum-points" contenteditable>
                    • Das Gesetz wurde abgelehnt.<br><br>
                    • Die Jugend protestiert weiter.<br><br>
                    • Nächste Demo ist am Freitag.<br><br>
                    • Wir brauchen dich jetzt mehr denn je.
                </div>
            </div>
        </div>
    `,

    newsSwipe: `
        <div class="tpl-news-swipe">
            <div class="swipe-arrow">→</div>
            <h1 style="font-size:80px; margin:0;" contenteditable>SWIPE</h1>
            <div class="swipe-txt" contenteditable>Für mehr Infos<br>und Hintergründe.</div>
        </div>
    `,

    // --- NEUE KREATIVE V5 TEMPLATES ---

    // 1. ALERT (Wichtige Warnung/Aufruf)
    alert: `
        <div class="tpl-alert h-100 flex-col" style="background:var(--gj-yellow); justify-content:center; align-items:center; padding:40px;">
            <div style="background:var(--gj-white); border:6px solid black; padding:60px; text-align:center; box-shadow:20px 20px 0 black; max-width:90%;">
                <div style="font-size:100px; margin-bottom:20px;">⚠️</div>
                <h1 style="font-family:var(--font-headline); font-size:70px; color:black; margin:0; line-height:1;">WARNUNG</h1>
                <p style="font-family:var(--font-body); font-size:40px; margin:30px 0; font-weight:bold; color:black;" contenteditable>Die Klimaziele werden verfehlt.</p>
                <div style="background:black; color:white; padding:20px 40px; font-family:var(--font-headline); font-size:30px; display:inline-block; cursor:pointer;" contenteditable>JETZT HANDELN</div>
            </div>
        </div>
    `,

    // 2. SEARCH (Suchanfrage - entlarvend)
    search: `
        <div class="tpl-search h-100 flex-col" style="background:white; padding:60px;">
            <div style="font-family:var(--font-headline); color:#888; font-size:50px; text-align:center; margin-bottom:20px;">Suche</div>
            <div style="border:4px solid #ccc; border-radius:50px; padding:30px 50px; display:flex; justify-content:space-between; align-items:center; margin-bottom:60px;">
                <span style="font-family:var(--font-body); font-size:45px; color:black;" contenteditable>Plan gegen Kinderarmut?</span>
                <span style="font-size:45px; color:var(--gj-neon);">🔍</span>
            </div>
            <div style="flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
                <div style="font-size:120px; margin-bottom:30px;">🚫</div>
                <h2 style="font-family:var(--font-headline); font-size:60px; color:black;" contenteditable>0 ERGEBNISSE GEFUNDEN</h2>
                <p style="font-family:var(--font-body); font-size:35px; color:#666; max-width:80%;" contenteditable>Die Regierung hat dazu leider keine passenden Antworten.</p>
            </div>
        </div>
    `,

    // 3. REMINDER (iOS Style Liste)
    reminder: `
        <div class="tpl-reminder h-100" style="background:var(--gj-dark); padding:60px;">
            <h1 style="font-family:var(--font-headline); font-size:90px; color:var(--gj-neon); margin-bottom:60px;">TO DO LISTE</h1>
            <div style="display:flex; flex-direction:column; gap:30px;">
                <div style="background:white; padding:40px; border-radius:20px; display:flex; align-items:center; gap:30px;">
                    <div style="width:50px; height:50px; border:4px solid var(--gj-dark); border-radius:50%;"></div>
                    <span style="font-family:var(--font-body); font-size:45px; color:black; font-weight:bold;" contenteditable>Wählen gehen</span>
                </div>
                <div style="background:white; padding:40px; border-radius:20px; display:flex; align-items:center; gap:30px;">
                    <div style="width:50px; height:50px; border:4px solid var(--gj-dark); border-radius:50%; background:var(--gj-neon);"></div>
                    <span style="font-family:var(--font-body); font-size:45px; color:#888; text-decoration:line-through;" contenteditable>Sich beschweren</span>
                </div>
                <div style="background:white; padding:40px; border-radius:20px; display:flex; align-items:center; gap:30px;">
                    <div style="width:50px; height:50px; border:4px solid var(--gj-dark); border-radius:50%;"></div>
                    <span style="font-family:var(--font-body); font-size:45px; color:black; font-weight:bold;" contenteditable>GJ beitreten</span>
                </div>
            </div>
        </div>
    `,

    // 4. WIKI (Lexikon Artikel)
    wiki: `
        <div class="tpl-wiki h-100" style="background:white; padding:60px; color:black;">
            <div style="font-family:'Times New Roman', serif; font-size:100px; border-bottom:2px solid #ccc; padding-bottom:20px; margin-bottom:40px;" contenteditable>Gerechtigkeit</div>
            <div style="font-family:var(--font-body); font-size:35px; color:#666; margin-bottom:40px;">Substantiv, feminin</div>
            <div style="font-family:var(--font-body); font-size:45px; line-height:1.5;">
                <p contenteditable>1. Zustand, in dem alle Menschen die gleichen Chancen auf ein gutes Leben haben.</p>
                <p style="margin-top:30px; color:var(--gj-dark); font-weight:bold;" contenteditable>Beispiel: "Was die Grüne Jugend fordert."</p>
            </div>
        </div>
    `,

    // 5. LOADING (Fortschrittsbalken)
    loading: `
        <div class="tpl-loading h-100 flex-col" style="background:var(--gj-dark); justify-content:center; padding:60px;">
            <h1 style="font-family:var(--font-headline); font-size:80px; color:white; text-align:center; margin-bottom:60px;" contenteditable>SYSTEM CHANGE</h1>
            <div style="width:100%; height:60px; border:4px solid white; padding:5px; border-radius:30px;">
                <div style="width:40%; height:100%; background:var(--gj-neon); border-radius:20px;"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-family:var(--font-headline); color:var(--gj-neon); font-size:40px; margin-top:20px;">
                <span>LOADING...</span>
                <span contenteditable>40%</span>
            </div>
            <p style="font-family:var(--font-body); font-size:40px; color:white; text-align:center; margin-top:100px;" contenteditable>Wir brauchen deine Hilfe um die 100% zu knacken.</p>
        </div>
    `,

    // 6. CHAT (WhatsApp/Signal Style)
    chat: `
        <div class="tpl-chat h-100 flex-col" style="background:#e5ddd5; padding:40px;">
            <div style="background:white; align-self:flex-start; padding:30px 40px; border-radius:0 30px 30px 30px; margin-bottom:30px; max-width:80%; box-shadow:0 5px 10px rgba(0,0,0,0.1);">
                <div style="font-family:var(--font-body); font-size:40px; color:black;" contenteditable>Kommst du heute zur Demo?</div>
                <div style="font-size:25px; color:#888; text-align:right; margin-top:10px;">14:02</div>
            </div>
            <div style="background:var(--gj-dark); align-self:flex-end; padding:30px 40px; border-radius:30px 0 30px 30px; margin-bottom:30px; max-width:80%; box-shadow:0 5px 10px rgba(0,0,0,0.1);">
                <div style="font-family:var(--font-body); font-size:40px; color:var(--gj-neon);" contenteditable>Fix! Ich bringe auch Plakate mit.</div>
                <div style="font-size:25px; color:var(--gj-neon); opacity:0.7; text-align:right; margin-top:10px;">14:03 ✓✓</div>
            </div>
             <div style="background:white; align-self:flex-start; padding:30px 40px; border-radius:0 30px 30px 30px; margin-bottom:30px; max-width:80%; box-shadow:0 5px 10px rgba(0,0,0,0.1);">
                <div style="font-family:var(--font-body); font-size:40px; color:black;" contenteditable>Ehre. Bis dann!</div>
                <div style="font-size:25px; color:#888; text-align:right; margin-top:10px;">14:04</div>
            </div>
        </div>
    `,

    // 7. FOLDER (Geheime Akten)
    folder: `
        <div class="tpl-folder h-100" style="background:#dcbba0; padding:40px; position:relative;">
            <div style="background:var(--gj-white); position:absolute; top:100px; left:40px; right:40px; bottom:40px; padding:60px; box-shadow:0 -10px 20px rgba(0,0,0,0.1); transform:rotate(-1deg);">
                <div style="position:absolute; top:-40px; left:0; background:#d2a679; width:300px; height:50px; border-radius:10px 10px 0 0;"></div>
                <h1 style="font-family:var(--font-headline); font-size:80px; color:red; border:5px solid red; display:inline-block; padding:10px 20px; transform:rotate(-5deg); opacity:0.8;" contenteditable>CONFIDENTIAL</h1>
                <h2 style="font-family:var(--font-body); font-size:60px; color:black; margin-top:50px;" contenteditable>FAKTEN-CHECK:</h2>
                <p style="font-family:var(--font-body); font-size:45px; color:#333; line-height:1.4;" contenteditable>
                    • Subventionen für Diesel steigen<br>
                    • Armut nimmt zu<br>
                    • Die Reichen werden reicher
                </p>
            </div>
        </div>
    `,

    // 8. CAMERA (Sucher-Ansicht)
    cam: `
        <div class="tpl-cam h-100" style="position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1555848960-8c3fd4eff5f4');"></div>
            <div style="position:absolute; inset:40px; border:4px solid white; pointer-events:none; display:flex; flex-direction:column; justify-content:space-between; padding:20px;">
                <div style="display:flex; justify-content:space-between; color:white; font-family:monospace; font-size:40px; font-weight:bold;">
                    <span>REC ●</span>
                    <span>BAT 85%</span>
                </div>
                <div style="text-align:center; pointer-events:auto;">
                    <div style="border:4px solid white; width:100px; height:100px; border-radius:50%; margin:0 auto;"></div>
                </div>
                <div style="display:flex; justify-content:space-between; color:white; font-family:monospace; font-size:40px; font-weight:bold;">
                    <span>ISO 800</span>
                    <span contenteditable>FOKUS: ZUKUNFT</span>
                </div>
            </div>
            <div style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:50px; height:50px; border:2px solid rgba(255,255,255,0.7);"></div>
            <div style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:2px; height:80px; background:rgba(255,255,255,0.7);"></div>
            <div style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:80px; height:2px; background:rgba(255,255,255,0.7);"></div>
        </div>
    `,

    // 9. REVIEW (Bewertung)
   

    // 10. STREET SIGN (Straßenschild)
    street: `
        <div class="tpl-street h-100" style="background:url('https://images.unsplash.com/photo-1519501025264-65ba15a82390'); background-size:cover; display:flex; flex-direction:column; justify-content:center; align-items:center;">
            <div style="background:#0055a4; color:white; padding:20px 60px; border:6px solid white; box-shadow:0 20px 40px rgba(0,0,0,0.5); text-align:center; transform:rotate(-5deg);">
                <h1 style="font-family:var(--font-headline); font-size:80px; margin:0;" contenteditable>GERECHTIGKEITS</h1>
                <h2 style="font-family:var(--font-body); font-size:50px; margin:0;" contenteditable>STRASSE</h2>
            </div>
            <div style="width:15px; height:300px; background:#888; margin-top:-10px; box-shadow:10px 0 20px rgba(0,0,0,0.5);"></div>
        </div>
    `,

    // 11. MASK (Text maskiert Bild)
    mask: `
        <div class="tpl-mask h-100" style="background:white; display:flex; align-items:center; justify-content:center;">
             <div class="g-img-bg user-image-target" style="position:absolute; inset:0; background-image:url('https://images.unsplash.com/photo-1496307653780-42ee777d480d');"></div>
             <div style="position:absolute; inset:0; background:var(--gj-dark); opacity:0.8;"></div>
             <h1 style="font-family:var(--font-headline); font-size:250px; line-height:0.8; color:transparent; -webkit-text-stroke:4px var(--gj-neon); position:relative; z-index:2; text-align:center;" contenteditable>
                RISE<br>UP
             </h1>
        </div>
    `,

    // 12. GLITCH ERROR (Cyberpunk/Aktivismus)
    glitch: `
        <div class="tpl-glitch h-100" style="background:black; color:var(--gj-neon); padding:60px; display:flex; flex-direction:column; justify-content:center; font-family:'Courier New', monospace;">
            <h1 style="font-family:var(--font-headline); font-size:100px; line-height:0.9; text-shadow:5px 0 red, -5px 0 blue;" contenteditable>FATAL ERROR:<br>KLIMA.EXE</h1>
            <div style="border-top:2px solid var(--gj-neon); margin:40px 0;"></div>
            <p style="font-size:40px;" contenteditable>> Politics not found<br>> Courage not found<br>> Future.dll corrupted</p>
            <div style="margin-top:60px; background:var(--gj-neon); color:black; display:inline-block; padding:20px; font-weight:bold; font-size:40px;" contenteditable>REBOOT SYSTEM</div>
        </div>
    `,

    // 13. ZINE (Punk/Analog Stil)
    zine: `
        <div class="tpl-zine h-100" style="background:#333; padding:40px; display:flex; flex-direction:column; justify-content:center; align-items:center;">
            <div style="background:var(--gj-white); padding:60px; transform:rotate(2deg); box-shadow:10px 10px 0 black; max-width:90%;">
                <div style="overflow:hidden; height:400px; margin-bottom:40px; border:4px solid black;">
                     <img src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205" class="g-img-tag user-image-target" style="filter:grayscale(100%) contrast(1.2);">
                </div>
                <h1 style="font-family:var(--font-headline); font-size:80px; background:black; color:white; display:inline; padding:10px; box-decoration-break:clone;" contenteditable>LAUT SEIN!</h1>
                <p style="font-family:var(--font-body); font-size:40px; margin-top:30px;" contenteditable>Wir lassen uns den Mund nicht verbieten.</p>
            </div>
        </div>
    `,

    // 14. BATTERY (Energie Level)
    battery: `
        <div class="tpl-battery h-100 flex-col" style="background:var(--gj-dark); justify-content:center; align-items:center; color:white;">
            <div style="font-size:300px; transform:rotate(90deg); color:red;" contenteditable>🪫</div>
            <h1 style="font-family:var(--font-headline); font-size:80px; margin-top:0;" contenteditable>ENERGIE LEVEL</h1>
            <p style="font-family:var(--font-body); font-size:40px; text-align:center; max-width:80%;" contenteditable>Unsere Geduld mit der Regierung ist bei 1%.</p>
        </div>
    `,

    // 15. TWEET DARK (Modern X/Twitter)
    tweetDark: `
        <div class="tpl-tweet-dark h-100 flex-col" style="background:black; justify-content:center; padding:60px;">
            <div style="border:1px solid #333; padding:40px; border-radius:20px;">
                <div style="display:flex; gap:20px; margin-bottom:30px;">
                    <div style="width:80px; height:80px; background:#555; border-radius:50%;"></div>
                    <div>
                        <div style="font-family:var(--font-body); font-size:35px; color:white; font-weight:bold;" contenteditable>Grüne Jugend</div>
                        <div style="font-family:var(--font-body); font-size:30px; color:#666;">@gruene_jugend</div>
                    </div>
                </div>
                <div style="font-family:var(--font-body); font-size:50px; color:white; line-height:1.3; margin-bottom:40px;" contenteditable>
                    Niemand hat Bock auf Klimakatastrophe. Warum regieren wir dann so, als wäre es egal?
                </div>
                <div style="font-family:var(--font-body); font-size:30px; color:#666;">10:23 AM · 24. Okt 2025</div>
            </div>
        </div>
    `,

    // 16. GRAPH BAR (Balkendiagramm)
    graphBar: `
        <div class="tpl-graph-bar h-100" style="background:var(--gj-white); padding:80px; display:flex; flex-direction:column; justify-content:flex-end;">
            <h1 style="font-family:var(--font-headline); font-size:70px; margin-bottom:60px; color:black;" contenteditable>MIETPREISE</h1>
            <div style="display:flex; align-items:flex-end; gap:40px; height:600px; border-bottom:4px solid black;">
                <div style="flex:1; background:#ccc; height:40%; display:flex; align-items:flex-end; justify-content:center; padding-bottom:10px; font-size:40px; font-weight:bold;">2010</div>
                <div style="flex:1; background:#999; height:60%; display:flex; align-items:flex-end; justify-content:center; padding-bottom:10px; font-size:40px; font-weight:bold;">2020</div>
                <div style="flex:1; background:var(--gj-neon); height:90%; display:flex; align-items:flex-end; justify-content:center; padding-bottom:10px; font-size:40px; font-weight:bold;">2025</div>
            </div>
            <p style="font-family:var(--font-body); font-size:40px; margin-top:40px;" contenteditable>Es geht nur in eine Richtung: Steil nach oben.</p>
        </div>
    `,

    // 17. STICKY (Post-its)
    sticky: `
        <div class="tpl-sticky h-100" style="background:#555; padding:40px; position:relative;">
            <div class="g-img-bg user-image-target" style="position:absolute; inset:0; opacity:0.3; background-image:url('https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8');"></div>
            
            <div class="draggable" style="background:var(--gj-yellow); padding:40px; width:400px; height:400px; position:absolute; top:100px; left:50px; transform:rotate(-3deg); box-shadow:10px 10px 20px rgba(0,0,0,0.3); font-family:'Permanent Marker', cursive; font-size:50px; color:black; display:flex; align-items:center; justify-content:center; text-align:center;" contenteditable>
                Plenum heute nicht vergessen!
            </div>
            
            <div class="draggable" style="background:var(--gj-neon); padding:40px; width:400px; height:400px; position:absolute; bottom:150px; right:50px; transform:rotate(5deg); box-shadow:10px 10px 20px rgba(0,0,0,0.3); font-family:'Permanent Marker', cursive; font-size:50px; color:black; display:flex; align-items:center; justify-content:center; text-align:center;" contenteditable>
                Bring deine Freunde mit!
            </div>
        </div>
    `,

    // 18. HOLO (Holographischer Sticker/Button)
    holo: `
        <div class="tpl-holo h-100 flex-col" style="background:black; justify-content:center; align-items:center;">
            <div style="width:600px; height:600px; border-radius:50%; background:conic-gradient(var(--gj-neon), var(--gj-lilac), var(--gj-yellow), var(--gj-neon)); display:flex; align-items:center; justify-content:center; animation:spin 10s linear infinite; padding:10px;">
                <div style="width:95%; height:95%; background:black; border-radius:50%; display:flex; flex-direction:column; justify-content:center; align-items:center; color:white; text-align:center;">
                    <h1 style="font-family:var(--font-headline); font-size:120px; line-height:0.8; margin:0; background:linear-gradient(to right, var(--gj-neon), var(--gj-lilac)); -webkit-background-clip:text; color:transparent;" contenteditable>JOIN<br>US</h1>
                    <div style="font-family:var(--font-body); font-size:40px; margin-top:20px;">NOW</div>
                </div>
            </div>
        </div>
    `,

    // 19. POV (Aus deiner Sicht)
    pov: `
        <div class="tpl-pov h-100" style="position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8');"></div>
            <div style="position:absolute; bottom:50px; left:50px; background:white; color:black; padding:20px 40px; border-radius:50px;">
                <span style="font-family:var(--font-headline); font-size:30px;">POV:</span>
                <span style="font-family:var(--font-body); font-size:30px; margin-left:10px;" contenteditable>Du veränderst gerade die Welt.</span>
            </div>
        </div>
    `,

    // 20. SPLIT (Vergleich)
    split: `
        <div class="tpl-split h-100" style="display:grid; grid-template-rows:1fr 1fr;">
            <div style="background:var(--gj-white); display:flex; align-items:center; justify-content:center; position:relative; overflow:hidden;">
                <div style="font-family:var(--font-headline); font-size:150px; color:#ccc; opacity:0.5; position:absolute;">THEM</div>
                <p style="font-family:var(--font-body); font-size:50px; color:black; position:relative; z-index:2; text-align:center; padding:20px;" contenteditable>"Wir müssen sparen."</p>
            </div>
            <div style="background:var(--gj-neon); display:flex; align-items:center; justify-content:center; position:relative; overflow:hidden;">
                <div style="font-family:var(--font-headline); font-size:150px; color:var(--gj-dark); opacity:0.2; position:absolute;">US</div>
                <p style="font-family:var(--font-body); font-size:50px; color:var(--gj-dark); font-weight:bold; position:relative; z-index:2; text-align:center; padding:20px;" contenteditable>"Wir investieren in Zukunft."</p>
            </div>
        </div>
    `,

    // --- V5 ULTRA PACK (NEU) ---

    // 21. MUSIC PLAYER (Spotify Style)
    music: `
        <div class="tpl-music h-100 flex-col" style="background:linear-gradient(to bottom, #444, black); color:white; padding:40px; position:relative;">
            <div style="width:100%; height:800px; position:relative; box-shadow:0 20px 40px rgba(0,0,0,0.5);">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1504198458649-3128b932f49e');"></div>
            </div>
            <div style="margin-top:40px;">
                <h1 style="font-family:var(--font-headline); font-size:60px; margin:0;" contenteditable>ANTHEM OF CHANGE</h1>
                <p style="font-family:var(--font-body); font-size:35px; color:#aaa; margin:10px 0;" contenteditable>Grüne Jugend - The Revolution Album</p>
            </div>
            <div style="margin-top:auto;">
                <div style="width:100%; height:10px; background:#555; border-radius:5px; margin:40px 0; position:relative;">
                    <div style="width:75%; height:100%; background:var(--gj-neon); border-radius:5px;"></div>
                </div>
                <div style="display:flex; justify-content:space-between; font-family:monospace; font-size:25px; color:#aaa;">
                    <span contenteditable>2:24</span>
                    <span contenteditable>4:20</span>
                </div>
                <div style="display:flex; justify-content:center; align-items:center; gap:60px; margin-top:20px; font-size:60px;">
                    <span>⏮</span><span style="font-size:100px; color:var(--gj-neon);">▶</span><span>⏭</span>
                </div>
            </div>
        </div>
    `,

    // 22. DATING APP (Tinder Match)
    match: `
        <div class="tpl-match h-100 flex-col" style="background:black; position:relative;">
            <div class="g-img-bg user-image-target" style="position:absolute; inset:0; opacity:0.6; background-image:url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac');"></div>
            
            <div style="position:absolute; inset:0; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; z-index:2;">
                <h1 style="font-family:'Brush Script MT', cursive; font-size:150px; color:var(--gj-neon); transform:rotate(-10deg); text-shadow:0 10px 0 rgba(0,0,0,0.5);" contenteditable>It's a Match!</h1>
                <p style="font-family:var(--font-body); font-size:50px; color:white; margin-top:20px; text-shadow:0 2px 4px black;" contenteditable>Du und Soziale Gerechtigkeit</p>
            </div>
            <div style="position:absolute; bottom:50px; width:100%; text-align:center; z-index:2;">
                <div style="background:var(--gj-neon); color:black; display:inline-block; padding:20px 60px; border-radius:50px; font-family:var(--font-body); font-size:40px; font-weight:bold;" contenteditable>NACHRICHT SENDEN</div>
            </div>
        </div>
    `,

    // 23. MAPS (Location Pin)
    maps: `
        <div class="tpl-maps h-100" style="position:relative;">
            <div class="g-img-bg user-image-target" style="position:absolute; inset:0; filter:grayscale(100%); background-image:url('https://images.unsplash.com/photo-1524661135-423995f22d0b');"></div>
            
            <div style="position:absolute; top:40px; left:40px; right:40px; background:white; padding:30px; border-radius:20px; box-shadow:0 10px 20px rgba(0,0,0,0.2); display:flex; align-items:center; z-index:2;">
                <span style="font-size:50px; margin-right:20px;">🔍</span>
                <span style="font-family:var(--font-body); font-size:40px; color:#333; width:100%;" contenteditable>Weg zur Klimaneutralität</span>
            </div>
            <div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -100%); text-align:center; z-index:2;">
                <div style="font-size:120px; color:red; filter:drop-shadow(0 10px 10px rgba(0,0,0,0.5));">📍</div>
                <div style="background:white; padding:20px 40px; border-radius:20px; font-family:var(--font-headline); font-size:40px; color:black; box-shadow:0 10px 20px rgba(0,0,0,0.3); white-space:nowrap;" contenteditable>HIER STARTEN</div>
            </div>
        </div>
    `,

    // 24. WIN95 (Retro Popup)
    win95: `
        <div class="tpl-win95 h-100 flex-col" style="background:#008080; justify-content:center; align-items:center; padding:40px;">
            <div style="background:#c0c0c0; border:4px solid white; border-right-color:black; border-bottom-color:black; padding:5px; box-shadow:10px 10px 0 rgba(0,0,0,0.5); width:90%;">
                <div style="background:#000080; color:white; font-family:var(--font-body); padding:10px 20px; font-weight:bold; font-size:30px; display:flex; justify-content:space-between;">
                    <span>System Warnung</span>
                    <span>X</span>
                </div>
                <div style="padding:40px; text-align:center;">
                    <div style="font-size:100px; margin-bottom:30px;">💣</div>
                    <p style="font-family:'Courier New', monospace; font-size:40px; color:black; margin-bottom:40px;" contenteditable>
                        Das System "Kapitalismus" reagiert nicht mehr.<br>
                        Möchten Sie den Prozess beenden?
                    </p>
                    <div style="display:flex; justify-content:center; gap:40px;">
                        <button style="font-family:var(--font-body); font-size:40px; padding:10px 40px; border:4px solid black; border-left-color:white; border-top-color:white; background:#c0c0c0;">JA</button>
                        <button style="font-family:var(--font-body); font-size:40px; padding:10px 40px; border:4px solid black; border-left-color:white; border-top-color:white; background:#c0c0c0;">SOFORT</button>
                    </div>
                </div>
            </div>
        </div>
    `,

    // 25. NUTRITION (Fakten Label)
    nutrition: `
        <div class="tpl-nutrition h-100 flex-col" style="background:white; padding:60px; color:black; font-family:Arial, sans-serif;">
            <div style="border:6px solid black; padding:40px; height:100%;">
                <h1 style="font-size:90px; margin:0; font-weight:900;" contenteditable>WAHRHEIT</h1>
                <p style="font-size:35px; border-bottom:4px solid black; padding-bottom:10px; margin:0;">Serving Size: 1 Reality Check</p>
                <div style="height:20px; background:black; margin:10px 0;"></div>
                
                <div style="display:flex; justify-content:space-between; font-size:40px; border-bottom:2px solid #ccc; padding:15px 0;">
                    <span style="font-weight:bold;">Heisse Luft</span>
                    <span contenteditable>0%</span>
                </div>
                <div style="display:flex; justify-content:space-between; font-size:40px; border-bottom:2px solid #ccc; padding:15px 0;">
                    <span style="font-weight:bold;">Mut</span>
                    <span contenteditable>100%</span>
                </div>
                <div style="display:flex; justify-content:space-between; font-size:40px; border-bottom:2px solid #ccc; padding:15px 0;">
                    <span style="font-weight:bold;">Klimaschutz</span>
                    <span contenteditable>100%</span>
                </div>
                <div style="display:flex; justify-content:space-between; font-size:40px; border-bottom:2px solid #ccc; padding:15px 0;">
                    <span style="font-weight:bold;">Faule Ausreden</span>
                    <span contenteditable>0%</span>
                </div>
                
                <p style="margin-top:40px; font-size:30px; color:#555;" contenteditable>* Prozentwerte basieren auf radikaler Ehrlichkeit.</p>
            </div>
        </div>
    `,

    // 26. ACHIEVEMENT (Gaming Unlock)
    achievement: `
        <div class="tpl-achieve h-100 flex-col" style="background:var(--gj-dark); justify-content:center; align-items:center; padding:40px;">
             <div class="g-img-bg user-image-target" style="position:absolute; inset:0; opacity:0.3; background-image:url('https://images.unsplash.com/photo-1542751371-adc38448a05e');"></div>
             
             <div style="background:#222; border:4px solid var(--gj-neon); padding:30px; border-radius:80px; display:flex; align-items:center; gap:40px; width:95%; position:relative; z-index:2; box-shadow:0 0 40px var(--gj-neon);">
                <div style="width:120px; height:120px; background:var(--gj-neon); border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:60px;">🏆</div>
                <div>
                    <div style="font-family:var(--font-body); font-size:35px; color:var(--gj-neon); text-transform:uppercase;">Achievement Unlocked</div>
                    <div style="font-family:var(--font-headline); font-size:55px; color:white;" contenteditable>POLITISCH AKTIV</div>
                    <div style="font-family:var(--font-body); font-size:30px; color:#ccc;" contenteditable>Du hast dich eingemischt. +100 XP</div>
                </div>
             </div>
        </div>
    `,

    // 27. CAPTCHA (Robot Check)
    captcha: `
        <div class="tpl-captcha h-100 flex-col" style="background:#f9f9f9; justify-content:center; align-items:center; padding:40px;">
            <div style="background:white; border:2px solid #ccc; padding:40px; width:90%; box-shadow:0 5px 15px rgba(0,0,0,0.1); border-radius:10px;">
                <div style="display:flex; align-items:center; gap:40px; padding:20px; background:#f0f0f0; border:2px solid #d3d3d3; border-radius:5px;">
                    <div style="width:60px; height:60px; border:4px solid #c1c1c1; background:white;"></div>
                    <div style="font-family:var(--font-body); font-size:45px; color:black;" contenteditable>Ich bin kein Zuschauer.</div>
                    <div style="margin-left:auto; text-align:center;">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/a/ad/RecaptchaLogo.svg" style="width:80px; opacity:0.5;">
                        <div style="font-size:15px; color:#aaa;">reCAPTCHA</div>
                    </div>
                </div>
                <p style="font-family:var(--font-body); font-size:35px; color:#666; margin-top:40px; text-align:center;" contenteditable>Wähle alle Bilder aus, die zeigen, dass wir etwas verändern können.</p>
                <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:10px; margin-top:20px;">
                    <div style="height:150px; background:#ddd;"></div>
                    <div style="height:150px; background:var(--gj-neon);"></div>
                    <div style="height:150px; background:#ddd;"></div>
                </div>
            </div>
        </div>
    `,

    // 28. X-RAY (Transparenz)
    xray: `
        <div class="tpl-xray h-100" style="background:black; display:flex; justify-content:center; align-items:center; overflow:hidden;">
            <div style="border:4px solid white; width:80%; height:80%; position:relative; border-radius:40px;">
                <div class="g-img-bg user-image-target" style="position:absolute; inset:0; opacity:0.5; filter:invert(1) grayscale(100%) contrast(2); background-image:url('https://images.unsplash.com/photo-1517048676732-d65bc937f952');"></div>
                <div style="position:absolute; top:40px; left:40px; font-family:monospace; color:var(--gj-neon); font-size:40px;">
                    SCANNING SYSTEM...<br>
                    STRUCTURAL FAILURE DETECTED
                </div>
                
                <div style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); border:4px dashed var(--gj-neon); padding:40px; color:white; text-align:center; background:rgba(0,0,0,0.8);">
                    <h1 style="font-family:var(--font-headline); font-size:80px; margin:0;" contenteditable>LEERE VERSPRECHEN</h1>
                    <p style="font-family:var(--font-body); font-size:40px; color:var(--gj-neon);" contenteditable>Inhalt nicht gefunden.</p>
                </div>
            </div>
        </div>
    `,

    // 29. MENU (Restaurant Karte)
    menu: `
        <div class="tpl-menu h-100" style="background:#fff8e7; padding:60px; color:black;">
            <div style="border:4px double black; height:100%; padding:40px; text-align:center;">
                <h1 style="font-family:'Times New Roman', serif; font-size:90px; border-bottom:2px solid black; padding-bottom:20px; display:inline-block;" contenteditable>MENU OF THE FUTURE</h1>
                
                <div style="margin-top:60px; text-align:left;">
                    <div style="margin-bottom:50px;">
                        <div style="display:flex; justify-content:space-between; font-family:var(--font-headline); font-size:50px;">
                            <span contenteditable>Klimaschutz Deluxe</span>
                            <span>€€€€</span>
                        </div>
                        <p style="font-family:var(--font-body); font-size:35px; color:#666; font-style:italic;" contenteditable>Serviert mit einer Prise Gerechtigkeit und frischer Luft.</p>
                    </div>

                    <div style="margin-bottom:50px;">
                        <div style="display:flex; justify-content:space-between; font-family:var(--font-headline); font-size:50px; color:#aaa; text-decoration:line-through;">
                            <span contenteditable>Billigfleisch Surprise</span>
                            <span>0.99</span>
                        </div>
                        <p style="font-family:var(--font-body); font-size:35px; color:red; font-weight:bold;" contenteditable>LEIDER AUSVERKAUFT (Planet kaputt)</p>
                    </div>
                </div>
                <div style="margin-top:auto; font-family:var(--font-body); font-size:30px;">Wir empfehlen dazu: <b>Einen Regierungswechsel.</b></div>
            </div>
        </div>
    `,

    // 30. TICKET (Eintrittskarte)
    ticket2: `
        <div class="tpl-ticket2 h-100 flex-col" style="background:var(--gj-lilac); justify-content:center; align-items:center; padding:40px;">
            <div style="background:white; width:100%; border-radius:30px; overflow:hidden; display:flex; flex-direction:column; box-shadow:0 20px 40px rgba(0,0,0,0.2);">
                <div style="background:var(--gj-dark); color:white; padding:30px; text-align:center;">
                    <h1 style="font-family:var(--font-headline); font-size:60px; margin:0;" contenteditable>ADMIT ONE: REVOLUTION</h1>
                </div>
                <div style="padding:40px; display:flex; justify-content:space-between; align-items:center; border-bottom:4px dashed #ccc;">
                    <div>
                        <div style="font-size:30px; color:#888;">DATE</div>
                        <div style="font-size:50px; font-weight:bold;" contenteditable>ASAP</div>
                    </div>
                    <div>
                        <div style="font-size:30px; color:#888;">SEAT</div>
                        <div style="font-size:50px; font-weight:bold;" contenteditable>FRONT ROW</div>
                    </div>
                    <div>
                         <div style="font-size:30px; color:#888;">PRICE</div>
                        <div style="font-size:50px; font-weight:bold;" contenteditable>YOUR VOICE</div>
                    </div>
                </div>
                <div style="padding:30px; text-align:center; font-family:'Courier New', monospace; font-size:30px; color:#888;">
                    ||| ||||| || |||| |||| || ||| ||||<br>1234 5678 9101 1121
                </div>
            </div>
        </div>
    `,

    // 31. MISSING (Gesucht Poster)
    missing: `
        <div class="tpl-missing h-100" style="background:white; padding:40px; display:flex; flex-direction:column; align-items:center; text-align:center;">
            <div style="border:10px solid red; padding:40px; height:100%; width:100%;">
                <h1 style="font-family:var(--font-headline); font-size:140px; background:red; color:white; margin:0; line-height:1;">MISSING</h1>
                <div style="font-family:var(--font-body); font-size:50px; margin:20px 0; font-weight:bold;" contenteditable>HAST DU DIESE ZUKUNFT GESEHEN?</div>
                
                <div style="width:100%; height:400px; background:#eee; margin:30px 0; overflow:hidden; position:relative;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; filter:grayscale(100%); background-image:url('https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05');"></div>
                </div>
                
                <p style="font-family:var(--font-body); font-size:40px; text-align:left;" contenteditable>
                    <strong>Name:</strong> Eine lebenswerte Welt<br>
                    <strong>Zuletzt gesehen:</strong> In Parteiprogrammen vor der Wahl.<br>
                    <strong>Merkmale:</strong> Grün, gerecht, solidarisch.
                </p>
                <div style="font-family:var(--font-headline); font-size:50px; margin-top:40px; color:red;" contenteditable>HINWEISE AN: DEINE REGIERUNG</div>
            </div>
        </div>
    `,

    // 32. CHESS (Schachzug)
    chess: `
        <div class="tpl-chess h-100 flex-col" style="background:#333; justify-content:center;">
             <div style="display:grid; grid-template-columns:1fr 1fr; width:100%; height:500px;">
                 <div style="background:white;"></div><div style="background:black;"></div>
                 <div style="background:black;"></div><div style="background:white;"></div>
             </div>
             <div style="position:absolute; inset:0; display:flex; flex-direction:column; justify-content:center; align-items:center;">
                 <h1 style="font-family:var(--font-headline); font-size:120px; color:var(--gj-neon); text-shadow:4px 4px 0 black; margin-bottom:20px;" contenteditable>YOUR MOVE.</h1>
                 <div style="background:white; padding:40px; border-radius:20px; text-align:center; max-width:80%; box-shadow:0 20px 50px rgba(0,0,0,0.5);">
                     <p style="font-family:var(--font-body); font-size:40px; color:black;" contenteditable>Wir haben die Argumente. Ihr habt die Verantwortung.</p>
                     <div style="font-size:60px; margin-top:20px;">♟️ ♜ ♝</div>
                 </div>
             </div>
        </div>
    `,

    // 33. WEATHER (Wetterbericht)
    weather: `
        <div class="tpl-weather h-100 flex-col" style="background:#4da6ff; padding:50px;">
            <div style="background:white; border-radius:40px; padding:60px; height:100%; box-shadow:0 20px 0 rgba(0,0,0,0.1); display:flex; flex-direction:column; align-items:center; text-align:center;">
                <h1 style="font-family:var(--font-body); font-size:50px; color:#666;" contenteditable>WETTERBERICHT LINZ</h1>
                <div style="font-size:180px; margin:20px 0;">⛈️</div>
                <h2 style="font-family:var(--font-headline); font-size:100px; margin:0;" contenteditable>STÜRMISCHE ZEITEN</h2>
                <p style="font-family:var(--font-body); font-size:40px; margin-top:30px;" contenteditable>Es wird ungemütlich für Konzerne, die unsere Zukunft verbrennen.</p>
                <div style="margin-top:auto; display:flex; gap:40px; width:100%; justify-content:center;">
                    <div style="background:#eee; padding:20px; border-radius:20px;">
                        <div>MO</div>
                        <div style="font-size:40px;">🌧️</div>
                    </div>
                    <div style="background:#eee; padding:20px; border-radius:20px;">
                        <div>DI</div>
                        <div style="font-size:40px;">⚡</div>
                    </div>
                    <div style="background:var(--gj-neon); padding:20px; border-radius:20px;">
                        <div>MI</div>
                        <div style="font-size:40px;">☀️</div>
                    </div>
                </div>
            </div>
        </div>
    `,

    // 34. DICTIONARY (Duden)
    dict: `
        <div class="tpl-dict h-100" style="background:white; padding:60px; font-family:'Times New Roman', serif;">
            <div style="border-bottom:4px solid var(--gj-dark); padding-bottom:20px; margin-bottom:40px;">
                <h1 style="font-size:120px; margin:0; color:var(--gj-dark);" contenteditable>Solidarität</h1>
                <span style="font-size:40px; font-style:italic; color:#666;">/so·li·da·ri·tät/</span>
            </div>
            <p style="font-family:var(--font-body); font-size:45px; line-height:1.5;" contenteditable>
                <b>Substantiv, feminin</b><br><br>
                1. Unbedingtes Zusammenhalten mit jemandem.<br>
                2. Was wir brauchen, damit niemand zurückgelassen wird.<br>
            </p>
             <div style="background:#eee; padding:30px; margin-top:60px; font-family:var(--font-body); font-size:35px; border-left:10px solid var(--gj-neon);" contenteditable>
                "Ohne Solidarität ist alles nichts."
            </div>
        </div>
    `,

    // 35. INSTALL (Lade Assistent)
    install: `
        <div class="tpl-install h-100 flex-col" style="background:#ccc; justify-content:center; align-items:center;">
             <div style="background:var(--gj-white); width:90%; border:2px solid white; box-shadow:5px 5px 0 gray; padding:5px;">
                 <div style="background:linear-gradient(to right, #000080, #1084d0); color:white; padding:10px; font-family:var(--font-body); font-weight:bold; font-size:30px;">
                     Setup - Zukunft 2.0
                 </div>
                 <div style="padding:40px; display:flex; gap:40px;">
                     <div style="font-size:100px;">💿</div>
                     <div>
                         <h2 style="font-family:var(--font-headline); font-size:50px; margin-top:0;" contenteditable>Installiere Gerechtigkeit...</h2>
                         <p style="font-family:var(--font-body); font-size:30px;" contenteditable>Kopiere Dateien: <br><i>soziales_netz.dll...</i></p>
                         
                         <div style="border:2px solid #888; height:40px; width:100%; margin-top:30px; position:relative;">
                             <div style="background:#000080; width:60%; height:100%;"></div>
                         </div>
                     </div>
                 </div>
                 <div style="border-top:2px solid #ccc; padding:20px; text-align:right;">
                     <button style="font-size:30px; padding:10px 30px;">Zurück</button>
                     <button style="font-size:30px; padding:10px 30px; font-weight:bold; border:2px solid black;">Weiter ></button>
                 </div>
             </div>
        </div>
    `,

    // 36. SPRAY (Graffiti Stencil)
    spray: `
        <div class="tpl-spray h-100" style="background:url('https://www.transparenttextures.com/patterns/concrete-wall.png'), #333; display:flex; align-items:center; justify-content:center;">
            <div style="border:10px solid white; padding:60px; transform:rotate(-2deg);">
                <h1 style="font-family:'Permanent Marker', cursive; font-size:120px; color:var(--gj-neon); line-height:0.9; filter:drop-shadow(0 0 10px var(--gj-neon));" contenteditable>MAKE<br>LINZ<br>GREEN</h1>
                <div style="font-family:'Courier New', monospace; font-size:40px; color:white; background:black; display:inline-block; padding:10px; margin-top:20px;" contenteditable>#GrüneJugend</div>
            </div>
            <div style="position:absolute; top:60%; left:40%; width:10px; height:100px; background:var(--gj-neon); border-radius:5px; opacity:0.8;"></div>
        </div>
    `,

    // 37. TETRIS (Bausteine)
    tetris: `
        <div class="tpl-tetris h-100" style="background:#111; padding:40px; display:flex; flex-direction:column;">
            <div style="display:flex; justify-content:space-between; color:white; font-family:'VT323', monospace; font-size:50px;">
                <span>SCORE: 0</span>
                <span>LINES: 0</span>
            </div>
            <div style="border:4px solid white; flex:1; margin:20px 0; position:relative; background:rgba(255,255,255,0.05);">
                <div style="position:absolute; bottom:0; left:0; width:100px; height:100px; background:red; border:4px solid #111;"></div>
                <div style="position:absolute; bottom:0; left:100px; width:100px; height:100px; background:red; border:4px solid #111;"></div>
                <div style="position:absolute; bottom:100px; left:100px; width:100px; height:100px; background:red; border:4px solid #111;"></div>
                <div style="position:absolute; bottom:0; left:200px; width:100px; height:300px; background:cyan; border:4px solid #111;"></div>
                
                <div style="position:absolute; top:20%; left:40%; text-align:center;">
                    <h1 style="font-family:var(--font-headline); color:white; font-size:80px; text-shadow:4px 4px 0 black;" contenteditable>ES PASST NICHT</h1>
                    <p style="font-family:var(--font-body); color:white; font-size:40px; background:black; padding:10px;" contenteditable>Alte Politik löst keine neuen Probleme.</p>
                </div>
            </div>
        </div>
    `,

    // 38. CODE (Programmieren)
    code: `
        <div class="tpl-code h-100" style="background:#1e1e1e; padding:40px; font-family:'Courier New', monospace; color:#d4d4d4; font-size:35px; overflow:hidden;">
            <div style="color:#6a9955;">// TODO: Fix the Climate Crisis</div>
            <div style="margin-top:20px;">
                <span style="color:#569cd6;">function</span> <span style="color:#dcdcaa;">changeSystem</span>() {
            </div>
            <div style="padding-left:40px;">
                <span style="color:#c586c0;">if</span> (government == <span style="color:#ce9178;">"ignorant"</span>) {
                <div style="padding-left:40px; color:var(--gj-neon);" contenteditable>
                    protest.loudness = 100%;<br>
                    organize();<br>
                    vote();
                </div>
                } <span style="color:#c586c0;">else</span> {
                <div style="padding-left:40px; color:#ce9178;">
                    return "Hope";
                </div>
                }
            </div>
            <div>}</div>
            
            <div style="margin-top:60px; border-top:2px solid #333; padding-top:20px;">
                <div style="color:white;">TERMINAL</div>
                <div style="color:var(--gj-neon);">> Compiling Revolution... Success.</div>
            </div>
        </div>
    `,

    // 39. BILLBOARD (Werbetafel)
    billboard: `
        <div class="tpl-billboard h-100 flex-col" style="background:#87CEEB; justify-content:center; align-items:center;">
            <div style="border:20px solid #555; background:var(--gj-yellow); padding:40px; width:90%; box-shadow:0 30px 20px rgba(0,0,0,0.3); text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:90px; color:black; margin:0;" contenteditable>ACHTUNG</h1>
                <p style="font-family:var(--font-body); font-size:50px; color:black; line-height:1.2; margin:30px 0;" contenteditable>Hier könnte ein Baum stehen.<br>Stattdessen: Beton.</p>
                <div style="background:black; color:white; display:inline-block; padding:10px 30px; font-size:30px;">#StadtplanungDesGrauens</div>
            </div>
            <div style="width:20px; height:300px; background:#444;"></div>
        </div>
    `,

    // 40. RECEIPT LONG (Langer Kassenbon)
    receiptLong: `
        <div class="tpl-recl h-100 flex-col" style="background:#333; padding:40px; align-items:center;">
             <div style="background:white; width:80%; padding:40px; box-shadow:0 10px 10px rgba(0,0,0,0.2); font-family:'Courier New', monospace; clip-path: polygon(0 0, 100% 0, 100% 98%, 95% 100%, 90% 98%, 85% 100%, 80% 98%, 75% 100%, 70% 98%, 65% 100%, 60% 98%, 55% 100%, 50% 98%, 45% 100%, 40% 98%, 35% 100%, 30% 98%, 25% 100%, 20% 98%, 15% 100%, 10% 98%, 5% 100%, 0 98%);">
                 <div style="text-align:center; border-bottom:2px dashed black; padding-bottom:20px; margin-bottom:20px;">
                     <h2 style="margin:0; font-size:50px;">RECHNUNG</h2>
                     <div>ÖVP/FPÖ Politik GmbH</div>
                 </div>
                 
                 <div style="font-size:30px; line-height:1.5;">
                     <div style="display:flex; justify-content:space-between;">
                         <span>1x Autobahn</span>
                         <span>Mrd €</span>
                     </div>
                     <div style="display:flex; justify-content:space-between;">
                         <span>1x Bodenversiegelung</span>
                         <span>Hoch</span>
                     </div>
                     <div style="display:flex; justify-content:space-between;">
                         <span>1x Kinderarmut</span>
                         <span>Steigt</span>
                     </div>
                 </div>
                 
                 <div style="border-top:4px solid black; margin-top:20px; padding-top:20px; font-size:40px; font-weight:bold;">
                     <div style="display:flex; justify-content:space-between;">
                         <span>TOTAL:</span>
                         <span>ZUKUNFT</span>
                     </div>
                 </div>
                 <div style="text-align:center; margin-top:40px; font-size:30px;">
                     DANKE FÜR NICHTS!<br>
                     Kein Rückgaberecht.
                 </div>
                 <div style="text-align:center; margin-top:20px;">
                     <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" style="width:100px;">
                 </div>
             </div>
        </div>
    `,

    // --- V6 ESSENTIALS PACK (HIGH UTILITY) ---

    // 41. STATEMENT PUR (Der Klassiker für schnelle Takes)
    statement: `
        <div class="tpl-statement h-100 flex-col" style="background:var(--gj-dark); padding:60px; justify-content:center;">
            <div style="border-left:10px solid var(--gj-neon); padding-left:40px;">
                <h1 style="font-family:var(--font-headline); font-size:90px; color:white; margin:0; line-height:1.1;" contenteditable>
                    WIR LASSEN UNS DAS NICHT MEHR GEFALLEN.
                </h1>
            </div>
            <p style="font-family:var(--font-body); font-size:40px; color:#ccc; margin-top:40px;" contenteditable>
                Die Entscheidung heute zeigt: Wir brauchen eine neue Regierung. Jetzt.
            </p>
            <div style="margin-top:60px; display:flex; gap:20px; align-items:center;">
                <div style="width:60px; height:60px; background:var(--gj-neon); border-radius:50%;"></div>
                <span style="font-family:var(--font-headline); font-size:30px; color:white;">GRÜNE JUGEND</span>
            </div>
        </div>
    `,

    // 42. HEADLINE FIX (Zeitung korrigieren)
    headfix: `
        <div class="tpl-headfix h-100 flex-col" style="background:#f0f0f0; padding:60px; justify-content:center;">
            <div style="background:white; padding:40px; box-shadow:0 10px 20px rgba(0,0,0,0.1); transform:rotate(-2deg);">
                <div style="font-family:'Times New Roman', serif; color:#666; border-bottom:1px solid #ccc; margin-bottom:20px;">DIE TAGESZEITUNG • HEUTE</div>
                <h1 style="font-family:'Times New Roman', serif; font-size:70px; margin:0; color:black; position:relative;" contenteditable>
                    Klimaschutz ist zu teuer für uns
                    <div style="position:absolute; top:50%; left:-20px; right:-20px; height:6px; background:red;"></div>
                </h1>
            </div>
            <div style="margin-top:40px; transform:rotate(2deg);">
                <div style="background:var(--gj-neon); color:black; display:inline-block; padding:10px 20px; font-family:var(--font-headline); font-size:30px;">KORREKTUR:</div>
                <h2 style="font-family:var(--font-headline); font-size:70px; color:var(--gj-dark); margin-top:10px;" contenteditable>KEIN KLIMASCHUTZ IST ZU TEUER.</h2>
            </div>
        </div>
    `,

    // 43. QUOTE CARD SIMPLE (Mit Bild)
    quoteSimp: `
        <div class="tpl-qsimp h-100" style="background:white; display:flex; flex-direction:column;">
            <div style="flex:1; overflow:hidden; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1438761681033-6461ffad8d80');"></div>
                 <div style="position:absolute; bottom:0; left:0; background:var(--gj-neon); color:black; padding:10px 40px; font-family:var(--font-headline); font-size:40px;" contenteditable>SARA, 19</div>
            </div>
            <div style="flex:1; padding:60px; display:flex; flex-direction:column; justify-content:center;">
                <div style="font-size:100px; color:var(--gj-neon); line-height:0.5;">“</div>
                <p style="font-family:var(--font-body); font-size:55px; color:black; line-height:1.2;" contenteditable>
                    Ich bin bei der GJ, weil ich nicht nur zuschauen will, wie meine Zukunft verbrannt wird.
                </p>
            </div>
        </div>
    `,

    // 44. EVENT LINEUP (Wer spricht?)
    lineup: `
        <div class="tpl-lineup h-100 flex-col" style="background:var(--gj-lilac); padding:50px;">
            <h1 style="font-family:var(--font-headline); font-size:80px; text-align:center; margin-bottom:50px;" contenteditable>UNSERE SPEAKER</h1>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:30px; flex:1;">
                <div style="background:white; padding:20px; text-align:center; border-radius:10px;">
                    <div style="width:150px; height:150px; background:#ddd; border-radius:50%; margin:0 auto 20px;"></div>
                    <div style="font-weight:bold; font-size:30px;" contenteditable>Anna</div>
                    <div style="color:#666; font-size:25px;" contenteditable>Klima</div>
                </div>
                <div style="background:white; padding:20px; text-align:center; border-radius:10px;">
                    <div style="width:150px; height:150px; background:#ddd; border-radius:50%; margin:0 auto 20px;"></div>
                    <div style="font-weight:bold; font-size:30px;" contenteditable>Paul</div>
                    <div style="color:#666; font-size:25px;" contenteditable>Soziales</div>
                </div>
                <div style="background:white; padding:20px; text-align:center; border-radius:10px;">
                    <div style="width:150px; height:150px; background:#ddd; border-radius:50%; margin:0 auto 20px;"></div>
                    <div style="font-weight:bold; font-size:30px;" contenteditable>Lisa</div>
                    <div style="color:#666; font-size:25px;" contenteditable>Bildung</div>
                </div>
                <div style="background:var(--gj-neon); padding:20px; text-align:center; border-radius:10px; display:flex; align-items:center; justify-content:center;">
                    <div style="font-family:var(--font-headline); font-size:40px;" contenteditable>+ DU?</div>
                </div>
            </div>
        </div>
    `,

    // 45. PRO / CONTRA (Vergleich)
    vs: `
        <div class="tpl-vs h-100" style="display:grid; grid-template-columns:1fr 1fr;">
            <div style="background:#ffcccc; padding:40px; display:flex; flex-direction:column; align-items:center; text-align:center;">
                <div style="font-size:80px;">🚫</div>
                <h2 style="font-family:var(--font-headline); font-size:50px; color:red;" contenteditable>REGIERUNG</h2>
                <ul style="font-family:var(--font-body); font-size:35px; text-align:left; margin-top:40px; list-style:none; padding:0;">
                    <li contenteditable>❌ Mehr Autobahnen</li>
                    <li contenteditable>❌ Kinderarmut egal</li>
                    <li contenteditable>❌ Hetze</li>
                </ul>
            </div>
            <div style="background:#ccffcc; padding:40px; display:flex; flex-direction:column; align-items:center; text-align:center;">
                <div style="font-size:80px;">✅</div>
                <h2 style="font-family:var(--font-headline); font-size:50px; color:var(--gj-dark);" contenteditable>WIR FORDERN</h2>
                <ul style="font-family:var(--font-body); font-size:35px; text-align:left; margin-top:40px; list-style:none; padding:0;">
                    <li contenteditable>✔ Kostenlose Öffis</li>
                    <li contenteditable>✔ Faire Löhne</li>
                    <li contenteditable>✔ Solidarität</li>
                </ul>
            </div>
        </div>
    `,

    // 46. SAVE THE DATE (Kalenderblatt)
    calendar: `
        <div class="tpl-cal h-100 flex-col" style="background:white; justify-content:center; align-items:center; border:20px solid var(--gj-neon);">
            <h2 style="font-family:var(--font-headline); font-size:60px; color:black; margin-bottom:20px;" contenteditable>SAVE THE DATE</h2>
            <div style="width:500px; height:500px; border:6px solid black; border-radius:20px; overflow:hidden;">
                <div style="height:150px; background:red; color:white; font-family:var(--font-headline); font-size:100px; display:flex; justify-content:center; align-items:center;" contenteditable>NOV</div>
                <div style="height:350px; background:white; color:black; font-family:var(--font-headline); font-size:250px; display:flex; justify-content:center; align-items:center;" contenteditable>24</div>
            </div>
            <p style="font-family:var(--font-body); font-size:50px; margin-top:40px;" contenteditable>Großdemo Linz</p>
        </div>
    `,

    // 47. 3-STEP PLAN (Erklärer)
    steps: `
        <div class="tpl-steps h-100 flex-col" style="background:var(--gj-dark); padding:50px; color:white;">
            <h1 style="font-family:var(--font-headline); font-size:60px; margin-bottom:40px;" contenteditable>WIE WIR GEWINNEN:</h1>
            
            <div style="display:flex; align-items:center; margin-bottom:30px;">
                <div style="font-size:80px; font-weight:bold; color:var(--gj-neon); margin-right:30px;">1</div>
                <div style="font-family:var(--font-body); font-size:40px;" contenteditable>Organisieren und vernetzen.</div>
            </div>
            <div style="display:flex; align-items:center; margin-bottom:30px;">
                <div style="font-size:80px; font-weight:bold; color:var(--gj-neon); margin-right:30px;">2</div>
                <div style="font-family:var(--font-body); font-size:40px;" contenteditable>Auf die Straße gehen.</div>
            </div>
            <div style="display:flex; align-items:center;">
                <div style="font-size:80px; font-weight:bold; color:var(--gj-neon); margin-right:30px;">3</div>
                <div style="font-family:var(--font-body); font-size:40px;" contenteditable>Das System ändern.</div>
            </div>
        </div>
    `,

    // 48. TWEET SCREENSHOT (Fake, aber clean)
    // KORRIGIERT: Tweet Clean (Profilbild austauschbar + Fonts)
    tweetReal: `
        <div class="tpl-tweet-real h-100 flex-col" style="background:white; padding:60px; justify-content:center;">
            <div style="border:1px solid #eee; box-shadow:0 10px 30px rgba(0,0,0,0.1); padding:40px; border-radius:20px;">
                <div style="display:flex; justify-content:space-between;">
                    <div style="display:flex; gap:20px;">
                        <div style="width:80px; height:80px; border-radius:50%; overflow:hidden; position:relative;">
                            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1534528741775-53994a69daeb');"></div>
                        </div>
                        <div>
                            <div style="font-family:var(--font-body); font-weight:bold; font-size:35px; color:black;" contenteditable>Grüne Jugend</div>
                            <div style="font-family:var(--font-body); color:#666; font-size:30px;" contenteditable>@gruene_jugend</div>
                        </div>
                    </div>
                    <div style="font-size:40px; color:#ccc;">...</div>
                </div>
                <div style="font-family:var(--font-body); font-size:55px; margin:40px 0; line-height:1.3; color:black;" contenteditable>
                    Es ist eigentlich ganz einfach: Wer das Klima schützt, schützt Menschenleben. Wer es nicht tut, gefährdet uns alle.
                </div>
                <div style="font-family:var(--font-body); color:#666; font-size:30px; border-bottom:1px solid #eee; padding-bottom:20px;" contenteditable>18:00 · 12. Okt 2025</div>
                <div style="display:flex; justify-content:space-around; margin-top:20px; font-size:40px; color:#666;">
                    <span>💬 42</span><span>🔄 120</span><span>❤️ 1.5k</span>
                </div>
            </div>
        </div>
    `,
    
    // KORRIGIERT: Review (Profilbild Fix)
    review: `
        <div class="tpl-review h-100 flex-col" style="background:var(--gj-white); justify-content:center; align-items:center; padding:60px; text-align:center;">
            <div style="width:250px; height:250px; background:#ccc; border-radius:50%; margin-bottom:40px; overflow:hidden;">
                 <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2" class="g-img-tag user-image-target" style="width:100%; height:100%; object-fit:cover;">
            </div>
            <h2 style="font-family:var(--font-headline); font-size:60px; color:black; margin:0;" contenteditable>POLITIK DER REGIERUNG</h2>
            <div style="font-size:100px; color:var(--gj-yellow); margin:20px 0;">★☆☆☆☆</div>
            <p style="font-family:var(--font-body); font-size:45px; color:#333; font-style:italic;" contenteditable>"Würde ich nicht nochmal wählen. Zu wenig Inhalt, zu viel Show."</p>
        </div>
    `,

    // 49. CHECKLIST (Demo Vorbereitung)
    checklist: `
        <div class="tpl-check h-100 flex-col" style="background:var(--gj-yellow); padding:60px;">
            <h1 style="font-family:var(--font-headline); font-size:70px; color:black; margin-bottom:40px;" contenteditable>DEMO CHECKLISTE</h1>
            <div style="background:white; flex:1; padding:40px; border-radius:10px; box-shadow:10px 10px 0 black;">
                <div style="display:flex; align-items:center; margin-bottom:30px; font-size:45px;">
                    <span style="margin-right:20px;">✅</span> <span contenteditable>Wasserflasche</span>
                </div>
                <div style="display:flex; align-items:center; margin-bottom:30px; font-size:45px;">
                    <span style="margin-right:20px;">✅</span> <span contenteditable>Lautes Organ</span>
                </div>
                <div style="display:flex; align-items:center; margin-bottom:30px; font-size:45px;">
                    <span style="margin-right:20px;">✅</span> <span contenteditable>Schilder</span>
                </div>
                <div style="display:flex; align-items:center; margin-bottom:30px; font-size:45px;">
                    <span style="margin-right:20px;">✅</span> <span contenteditable>Deine Freunde</span>
                </div>
            </div>
        </div>
    `,

    // 50. BINGO (Interaktiv für Story)
    bingo: `
        <div class="tpl-bingo h-100 flex-col" style="background:white; padding:40px; text-align:center;">
            <h1 style="font-family:var(--font-headline); font-size:60px; margin-bottom:20px;" contenteditable>REGIERUNGS BINGO</h1>
            <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:10px; flex:1;">
                <div style="border:2px solid black; display:flex; align-items:center; justify-content:center; font-size:25px; padding:5px;" contenteditable>"Technologie-offen"</div>
                <div style="border:2px solid black; display:flex; align-items:center; justify-content:center; font-size:25px; padding:5px;" contenteditable>"Hausverstand"</div>
                <div style="border:2px solid black; display:flex; align-items:center; justify-content:center; font-size:25px; padding:5px;" contenteditable>"Autoland"</div>
                
                <div style="border:2px solid black; display:flex; align-items:center; justify-content:center; font-size:25px; padding:5px;" contenteditable>"Geht nicht"</div>
                <div style="background:var(--gj-neon); display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:30px;">BINGO</div>
                <div style="border:2px solid black; display:flex; align-items:center; justify-content:center; font-size:25px; padding:5px;" contenteditable>"Zu teuer"</div>
                
                <div style="border:2px solid black; display:flex; align-items:center; justify-content:center; font-size:25px; padding:5px;" contenteditable>"Später"</div>
                <div style="border:2px solid black; display:flex; align-items:center; justify-content:center; font-size:25px; padding:5px;" contenteditable>"Wirtschaft"</div>
                <div style="border:2px solid black; display:flex; align-items:center; justify-content:center; font-size:25px; padding:5px;" contenteditable>"Normalität"</div>
            </div>
        </div>
    `,

    // 51. BREAKING NEWS (TV Ticker)
    breaking: `
        <div class="tpl-breaking h-100" style="position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1541872703-74c59636a226');"></div>
            <div style="position:absolute; bottom:100px; left:0; width:100%;">
                <div style="background:red; color:white; display:inline-block; padding:10px 40px; font-family:var(--font-headline); font-size:40px;">BREAKING NEWS</div>
                <div style="background:white; padding:30px; opacity:0.95;">
                    <h1 style="font-family:var(--font-headline); font-size:60px; color:black; margin:0;" contenteditable>SKANDAL IM PARLAMENT</h1>
                    <p style="font-family:var(--font-body); font-size:35px; margin-top:10px;" contenteditable>Regierung stimmt gegen Klimaschutzgesetz.</p>
                </div>
            </div>
        </div>
    `,

    // 52. PIE CHART (Statistik einfach)
    pie: `
        <div class="tpl-pie h-100 flex-col" style="background:white; padding:60px; align-items:center;">
            <h1 style="font-family:var(--font-headline); font-size:50px; text-align:center;" contenteditable>WER PROFITIERT?</h1>
            <div style="width:600px; height:600px; background:conic-gradient(red 0% 1%, var(--gj-neon) 1% 100%); border-radius:50%; margin:40px 0; position:relative;">
                <div style="position:absolute; top:50%; left:50%; width:300px; height:2px; background:white; transform-origin:left; transform:rotate(-90deg);"></div>
            </div>
            <div style="display:flex; justify-content:space-between; width:100%;">
                <div style="color:red; font-size:40px; font-weight:bold;" contenteditable>1% Reiche</div>
                <div style="color:var(--gj-dark); font-size:40px; font-weight:bold;" contenteditable>99% Wir alle</div>
            </div>
        </div>
    `,

    // 53. MEMBER SPOTLIGHT (Wer sind wir?)
    spotlight: `
        <div class="tpl-spot h-100 flex-col" style="background:var(--gj-dark); align-items:center; padding-top:100px;">
            <div style="width:500px; height:500px; border-radius:50%; border:10px solid var(--gj-neon); overflow:hidden; margin-bottom:60px; position:relative;">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb" class="g-img-tag user-image-target" style="width:100%; height:100%; object-fit:cover;">
            </div>
            <h1 style="font-family:var(--font-headline); font-size:80px; color:white; margin:0;" contenteditable>HALLO, ICH BIN KEVIN!</h1>
            <div style="background:var(--gj-neon); color:black; padding:20px 60px; font-family:var(--font-body); font-size:40px; margin-top:-30px; position:relative; z-index:2;" contenteditable>Schatzmeister</div>
        </div>
    `,

    // 54. DEFINITION (Erklärt)
    definition: `
        <div class="tpl-def h-100" style="background:var(--gj-lilac); padding:60px; color:black;">
            <div style="background:white; padding:60px; height:100%; border-radius:30px;">
                <div style="font-family:var(--font-body); font-size:30px; color:#666;" contenteditable>Wort des Tages:</div>
                <h1 style="font-family:var(--font-headline); font-size:90px; margin:20px 0;" contenteditable>KLIMAKLEBER</h1>
                <p style="font-family:var(--font-body); font-size:45px; line-height:1.4;" contenteditable>
                    <i>(Substantiv, spöttisch)</i><br><br>
                    Bezeichnung für Menschen, die verzweifelt versuchen, den Planeten zu retten, weil die Politik versagt.
                </p>
            </div>
        </div>
    `,

    // 55. Q&A BOX (Fragen sammeln)
    qa: `
        <div class="tpl-qa h-100 flex-col" style="background:linear-gradient(135deg, var(--gj-neon), var(--gj-dark)); justify-content:center; align-items:center;">
             <div style="background:white; padding:60px; border-radius:40px; text-align:center; width:80%; box-shadow:0 20px 40px rgba(0,0,0,0.3);">
                 <h2 style="font-family:var(--font-headline); font-size:60px; margin-bottom:40px;" contenteditable>FRAG UNS ALLES!</h2>
                 <div style="border:4px solid #ddd; height:200px; border-radius:20px; display:flex; align-items:center; justify-content:center; color:#aaa; font-size:40px; margin-bottom:40px;">
                     Hier tippen...
                 </div>
                 <div style="background:black; color:white; padding:20px; border-radius:10px; font-size:30px;">Senden</div>
             </div>
        </div>
    `,

    // 56. TIER LIST (Ranking)
    tier: `
        <div class="tpl-tier h-100" style="background:#222; padding:40px; display:flex; flex-direction:column; gap:20px;">
            <h1 style="color:white; font-family:var(--font-headline); font-size:60px; text-align:center;">POLITIK TIER LIST</h1>
            
            <div style="display:flex; height:150px;">
                <div style="background:#ff7f7f; width:150px; display:flex; align-items:center; justify-content:center; font-size:50px; font-weight:bold;">S</div>
                <div style="background:#333; flex:1; display:flex; align-items:center; padding:20px; color:white; font-size:30px;" contenteditable>Kostenlose Öffis</div>
            </div>
            
            <div style="display:flex; height:150px;">
                <div style="background:#ffbf7f; width:150px; display:flex; align-items:center; justify-content:center; font-size:50px; font-weight:bold;">A</div>
                <div style="background:#333; flex:1; display:flex; align-items:center; padding:20px; color:white; font-size:30px;" contenteditable>Mehr Radwege</div>
            </div>
            
            <div style="display:flex; height:150px;">
                <div style="background:#7fff7f; width:150px; display:flex; align-items:center; justify-content:center; font-size:50px; font-weight:bold;">F</div>
                <div style="background:#333; flex:1; display:flex; align-items:center; padding:20px; color:white; font-size:30px;" contenteditable>Autobahnbau</div>
            </div>
        </div>
    `,

    // 57. STARTER PACK (Meme)
    starter: `
        <div class="tpl-starter h-100" style="background:white; padding:40px;">
            <h1 style="font-family:var(--font-headline); font-size:60px; text-align:center; margin-bottom:40px;" contenteditable>ACTIVIST STARTER PACK</h1>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:40px; height:700px;">
                <div style="border:2px solid black; display:flex; align-items:center; justify-content:center;">
                    <img src="https://images.unsplash.com/photo-1544211075-842245e05d2b" class="g-img-tag user-image-target" style="max-height:80%;">
                </div>
                <div style="border:2px solid black; display:flex; align-items:center; justify-content:center;">
                    <img src="https://images.unsplash.com/photo-1516961642265-531546e84af2" class="g-img-tag user-image-target" style="max-height:80%;">
                </div>
                <div style="border:2px solid black; display:flex; align-items:center; justify-content:center;">
                    <div style="font-size:100px;">☕</div>
                </div>
                <div style="border:2px solid black; display:flex; align-items:center; justify-content:center;">
                    <div style="font-family:var(--font-headline); font-size:40px;">HOFFNUNG</div>
                </div>
            </div>
        </div>
    `,

    // 58. POV HAND (Ich zeige auf was)
    povHand: `
        <div class="tpl-pov-hand h-100" style="background:url('https://images.unsplash.com/photo-1596791227091-689974201385'); background-size:cover; position:relative;">
            <div style="position:absolute; bottom:0; right:0; width:500px;">
                <div style="font-size:300px; transform:rotate(-45deg); cursor:default;">👈</div>
            </div>
            <div style="background:white; padding:30px; border-radius:20px; position:absolute; top:200px; left:100px; width:500px;">
                <p style="font-family:var(--font-body); font-size:40px; margin:0;" contenteditable>Das da hinten? Das ist unsere letzte Chance, das Klima zu retten.</p>
            </div>
        </div>
    `,

    // 59. NOTIFICATION SPAM (Dringlichkeit)
    notifSpam: `
        <div class="tpl-notif-spam h-100 flex-col" style="background:url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b'); background-size:cover; backdrop-filter:blur(5px); justify-content:center; align-items:center; gap:20px;">
            <div style="background:rgba(255,255,255,0.9); width:90%; padding:20px; border-radius:15px; box-shadow:0 5px 15px rgba(0,0,0,0.2);">
                <div style="font-weight:bold; font-size:25px;">ZUKUNFT</div>
                <div style="font-size:35px;" contenteditable>Du hast 1 verpassten Anruf.</div>
            </div>
            <div style="background:rgba(255,255,255,0.9); width:90%; padding:20px; border-radius:15px; box-shadow:0 5px 15px rgba(0,0,0,0.2);">
                <div style="font-weight:bold; font-size:25px;">KLIMA</div>
                <div style="font-size:35px;" contenteditable>Es wird heiß hier...</div>
            </div>
            <div style="background:rgba(255,255,255,0.9); width:90%; padding:20px; border-radius:15px; box-shadow:0 5px 15px rgba(0,0,0,0.2);">
                <div style="font-weight:bold; font-size:25px;">SYSTEM</div>
                <div style="font-size:35px;" contenteditable>⚠️ Critical Error: Justice not found.</div>
            </div>
        </div>
    `,

    // 60. MAP MINIMAL (Wo ist die Demo?)
    mapMin: `
        <div class="tpl-map-min h-100" style="background:#e5e5e5; position:relative;">
             <div style="position:absolute; inset:20px; border:4px solid white; background:url('https://images.unsplash.com/photo-1524661135-423995f22d0b'); background-size:cover; filter:grayscale(100%);"></div>
             
             <div style="position:absolute; top:50%; left:50%; transform:translate(-50%,-100%); text-align:center;">
                 <div style="font-size:120px; color:var(--gj-dark); text-shadow:0 5px 10px rgba(0,0,0,0.3);">📍</div>
                 <div style="background:var(--gj-dark); color:white; padding:20px 40px; font-family:var(--font-headline); font-size:50px; border-radius:10px;" contenteditable>HAUPTPLATZ</div>
                 <div style="background:white; color:black; padding:10px; font-family:var(--font-body); font-size:30px; margin-top:10px; border-radius:5px;" contenteditable>Freitag, 14:00</div>
             </div>
        </div>
    `,

    // 61. SEARCH BAR (Frage an Google)
    searchBar: `
        <div class="tpl-search-bar h-100 flex-col" style="background:white; justify-content:center; padding:60px;">
             <h1 style="text-align:center; font-family:var(--font-headline); font-size:80px; margin-bottom:40px;"><span style="color:#4285f4;">G</span><span style="color:#ea4335;">o</span><span style="color:#fbbc05;">o</span><span style="color:#4285f4;">g</span><span style="color:#34a853;">l</span><span style="color:#ea4335;">e</span></h1>
             <div style="border:2px solid #ddd; border-radius:50px; padding:30px 50px; display:flex; align-items:center; box-shadow:0 5px 10px rgba(0,0,0,0.1);">
                 <span style="font-size:40px; margin-right:20px;">🔍</span>
                 <span style="font-family:var(--font-body); font-size:40px; color:black; width:100%;" contenteditable>Wie rette ich meine Zukunft?</span>
             </div>
             <div style="margin-top:60px; text-align:center;">
                 <div style="font-family:var(--font-body); font-size:40px; color:#666;" contenteditable>Meintest du:</div>
                 <div style="font-family:var(--font-headline); font-size:60px; color:var(--gj-dark); text-decoration:underline; cursor:pointer;" contenteditable>Grüne Jugend beitreten</div>
             </div>
        </div>
    `,

    // 62. LOADING BAR (System Change)
    loadBar: `
        <div class="tpl-load-bar h-100 flex-col" style="background:black; justify-content:center; padding:60px; color:var(--gj-neon);">
            <h1 style="font-family:var(--font-headline); font-size:70px; margin-bottom:20px;" contenteditable>SYSTEM CHANGE</h1>
            <div style="border:4px solid var(--gj-neon); height:80px; padding:5px; margin-bottom:20px;">
                <div style="background:var(--gj-neon); height:100%; width:20%;"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-family:monospace; font-size:40px;">
                <span contenteditable>Installing Justice...</span>
                <span>20%</span>
            </div>
        </div>
    `,

    // 63. ERROR MESSAGE (Windows XP)
    xpError: `
        <div class="tpl-xp h-100 flex-col" style="background:url('https://images.unsplash.com/photo-1620641788421-7a1c342ea42e'); background-size:cover; justify-content:center; align-items:center;">
             <div style="background:#ece9d8; border:3px solid #0054e3; padding:5px; width:80%; box-shadow:10px 10px 30px rgba(0,0,0,0.5);">
                 <div style="background:linear-gradient(to right, #0054e3, #226ce6); color:white; padding:10px 15px; font-family:sans-serif; font-weight:bold; font-size:30px; display:flex; justify-content:space-between;">
                     <span>Critical Error</span>
                     <span style="background:#d84a38; padding:0 10px; border-radius:3px;">X</span>
                 </div>
                 <div style="padding:30px; display:flex; gap:30px; align-items:center;">
                     <div style="font-size:80px;">❌</div>
                     <div style="font-family:sans-serif; font-size:35px; color:black;" contenteditable>
                         Politics.exe has stopped working.<br>
                         Reason: Ignorance.
                     </div>
                 </div>
                 <div style="text-align:center; padding-bottom:20px;">
                     <button style="font-size:30px; padding:5px 20px;">Reboot Now</button>
                 </div>
             </div>
        </div>
    `,

    // 64. ALBUM COVER (Mixtape)
    // KORRIGIERT: Album Cover (Cover Image Fix)
    album: `
        <div class="tpl-album h-100 flex-col" style="background:#111; justify-content:center; align-items:center;">
            <div style="width:800px; height:800px; position:relative;">
                <img src="https://images.unsplash.com/photo-1493225255756-d9584f8606e9" class="g-img-tag user-image-target" style="width:100%; height:100%; object-fit:cover;">
                <div style="position:absolute; bottom:20px; right:20px; border:2px solid white; padding:5px 10px; color:white; font-family:sans-serif; font-size:20px; font-weight:bold;">PARENTAL ADVISORY<br>EXPLICIT CONTENT</div>
            </div>
            <h1 style="color:white; font-family:var(--font-headline); font-size:60px; margin-top:40px;" contenteditable>STRAIGHT OUTTA LINZ</h1>
        </div>
    `,

    // 65. CHAT GROUP (Mehrere Leute)
    groupChat: `
        <div class="tpl-gchat h-100" style="background:#fff; padding:40px;">
            <div style="border-bottom:2px solid #eee; padding-bottom:20px; margin-bottom:40px;">
                <h2 style="font-family:var(--font-body); font-size:40px; margin:0;">Gruppe: <span style="font-weight:bold;">Aktivisten Linz 🌻</span></h2>
            </div>
            
            <div style="margin-bottom:30px;">
                <div style="font-size:25px; color:#999; margin-bottom:5px;">Lili</div>
                <div style="background:#eee; padding:20px; border-radius:0 20px 20px 20px; font-size:35px; display:inline-block;" contenteditable>Wer kommt heute zum Plenum?</div>
            </div>
            
            <div style="margin-bottom:30px; text-align:right;">
                 <div style="background:var(--gj-neon); padding:20px; border-radius:20px 0 20px 20px; font-size:35px; display:inline-block;" contenteditable>Fix dabei! Ich bring Kekse. 🍪</div>
            </div>
            
            <div style="margin-bottom:30px;">
                 <div style="font-size:25px; color:#999; margin-bottom:5px;">Johannes</div>
                 <div style="background:#eee; padding:20px; border-radius:0 20px 20px 20px; font-size:35px; display:inline-block;" contenteditable>Muss vorher noch was coden, aber dann yes! 💻</div>
            </div>
        </div>
    `,

    // 66. DONATION (Spendenaufruf)
    donate: `
        <div class="tpl-donate h-100 flex-col" style="background:var(--gj-dark); color:white; justify-content:center; align-items:center; text-align:center; padding:60px;">
            <div style="font-size:120px; margin-bottom:40px;">💸</div>
            <h1 style="font-family:var(--font-headline); font-size:80px; margin:0;" contenteditable>UNABHÄNGIG.</h1>
            <p style="font-family:var(--font-body); font-size:40px; max-width:800px; margin:40px 0;" contenteditable>Wir nehmen kein Geld von Konzernen. Deshalb brauchen wir dich.</p>
            <div style="background:var(--gj-neon); color:black; padding:20px 60px; font-family:var(--font-headline); font-size:50px; border-radius:50px;" contenteditable>SPENDEN</div>
        </div>
    `,

    // 67. VOTE REMINDER (Wahlaufruf)
    vote: `
        <div class="tpl-vote h-100 flex-col" style="background:white; padding:60px;">
            <div style="border:10px solid black; height:100%; display:flex; flex-direction:column; justify-content:center; align-items:center; position:relative;">
                <div style="position:absolute; top:-40px; background:white; padding:0 40px; font-family:var(--font-headline); font-size:60px;">DEINE STIMME</div>
                
                <div style="width:150px; height:150px; border:6px solid black; border-radius:50%; margin-bottom:40px;"></div>
                <div style="width:150px; height:150px; border:6px solid black; border-radius:50%; margin-bottom:40px; background:black; color:white; display:flex; justify-content:center; align-items:center; font-size:80px;">✖</div>
                <div style="width:150px; height:150px; border:6px solid black; border-radius:50%; margin-bottom:40px;"></div>
                
                <h2 style="font-family:var(--font-headline); font-size:60px; margin-top:40px;" contenteditable>GEGEN RECHTS.</h2>
            </div>
        </div>
    `,

    // 68. RECIPE (Rezept für...)
    recipe: `
        <div class="tpl-recipe h-100" style="background:#fffaf0; padding:60px; color:#333;">
            <h1 style="font-family:'Courier New', monospace; font-size:60px; border-bottom:2px dashed #999; padding-bottom:20px;" contenteditable>Rezept: Revolution</h1>
            <ul style="font-size:40px; margin-top:40px; line-height:1.6; font-family:'Courier New', monospace;">
                <li contenteditable>500g Mut</li>
                <li contenteditable>2 Tassen Solidarität</li>
                <li contenteditable>1 Prise ziviler Ungehorsam</li>
                <li contenteditable>Keine Nazis</li>
            </ul>
            <div style="margin-top:60px; font-family:'Courier New', monospace; font-size:35px; background:white; padding:20px; border:1px solid #ddd;">
                Zubereitung: Alles mischen und laut sein.
            </div>
        </div>
    `,

    // 69. GLOSSARY (Wörterbuch Seite)
    glossary: `
        <div class="tpl-gloss h-100" style="background:white; padding:60px;">
            <div style="font-family:'Times New Roman', serif; font-size:150px; color:#eee; position:absolute; top:20px; right:20px;">Aa</div>
            <h1 style="font-family:var(--font-headline); font-size:80px; margin-top:100px;" contenteditable>ALMAN</h1>
            <div style="font-family:var(--font-body); font-size:40px; color:#666; margin-bottom:40px;">[Substantiv, maskulin]</div>
            <p style="font-family:var(--font-body); font-size:45px; line-height:1.4;" contenteditable>
                Jemand, der die Polizei ruft, weil die Musik auf der Demo 1 Dezibel zu laut ist.
            </p>
        </div>
    `,

    // 70. THANKS (Danke sagen)
    thanks: `
        <div class="tpl-thx h-100 flex-col" style="background:var(--gj-neon); justify-content:center; align-items:center; text-align:center; padding:60px;">
             <h1 style="font-family:var(--font-headline); font-size:120px; color:var(--gj-dark); margin:0;" contenteditable>DANKE!</h1>
             <p style="font-family:var(--font-body); font-size:50px; color:black; margin:40px 0;" contenteditable>
                 An alle 5.000 Menschen, die heute mit uns auf der Straße waren.
             </p>
             <div style="font-size:100px;">💚🌻🔥</div>
        </div>
    `,

    // --- V7 EVENT & ACTION PACK ---

    // 71. RAVE TICKET (Für Partys oder coole Events)
    evtRave: `
        <div class="tpl-rave h-100 flex-col" style="background:#111; justify-content:center; align-items:center; padding:40px;">
            <div style="background:var(--gj-neon); width:90%; border-radius:20px; overflow:hidden; box-shadow:0 0 50px rgba(146, 206, 37, 0.4); position:relative;">
                <div style="background:black; padding:40px; text-align:center;">
                    <h1 style="font-family:var(--font-headline); font-size:70px; color:white; margin:0;" contenteditable>SEASON OPENING</h1>
                </div>
                <div style="padding:40px; color:black;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:20px;">
                        <span style="font-size:30px; font-weight:bold;">DATUM</span>
                        <span style="font-size:30px; font-weight:bold;" contenteditable>FR, 24.10.</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:20px;">
                        <span style="font-size:30px; font-weight:bold;">ORT</span>
                        <span style="font-size:30px; font-weight:bold;" contenteditable>GRAND CAFÉ</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; border-top:4px dashed black; padding-top:20px; margin-top:20px;">
                        <span style="font-size:30px; font-weight:bold;">EINTRITT</span>
                        <span style="font-size:30px; font-weight:bold;" contenteditable>FREI & FÜR ALLE</span>
                    </div>
                </div>
                <div style="position:absolute; bottom:120px; left:-20px; width:40px; height:40px; background:#111; border-radius:50%;"></div>
                <div style="position:absolute; bottom:120px; right:-20px; width:40px; height:40px; background:#111; border-radius:50%;"></div>
                
                <div style="background:black; padding:20px; text-align:center; color:white; font-family:'Courier New', monospace; font-size:25px;">
                    ||| ||||| |||| || ||||| |||| || |||
                </div>
            </div>
        </div>
    `,

    // 72. MINIMALIST SWISS (Seriöser Talk/Workshop)
    evtSwiss: `
        <div class="tpl-swiss h-100" style="background:#f4f4f4; padding:60px; display:flex; flex-direction:column;">
            <div style="flex:1; border-bottom:4px solid black; display:flex; flex-direction:column; justify-content:flex-end; padding-bottom:40px;">
                <h1 style="font-family:var(--font-headline); font-size:110px; line-height:0.9; color:black; margin:0;" contenteditable>
                    WIE WIR<br>LINZ<br>VERÄNDERN.
                </h1>
            </div>
            <div style="height:300px; display:grid; grid-template-columns:1fr 1fr; gap:40px; padding-top:40px;">
                <div>
                    <div style="font-size:30px; font-weight:bold; margin-bottom:10px;">WER?</div>
                    <p style="font-size:40px; margin:0; line-height:1.2;" contenteditable>Diskussion mit<br>Sara & Kevin</p>
                </div>
                <div>
                     <div style="font-size:30px; font-weight:bold; margin-bottom:10px;">WANN?</div>
                    <p style="font-size:40px; margin:0; line-height:1.2;" contenteditable>Mittwoch<br>19:00 Uhr</p>
                </div>
            </div>
        </div>
    `,

    // 73. DEMO ALERT (Laut & Dreckig)
    evtDemo: `
        <div class="tpl-demo h-100 flex-col" style="background:var(--gj-yellow); padding:40px; text-align:center; justify-content:center;">
            <div style="border:10px solid black; padding:40px; height:100%; display:flex; flex-direction:column; justify-content:center; align-items:center;">
                <div style="background:black; color:white; font-size:120px; padding:10px 40px; transform:rotate(-5deg); font-family:var(--font-headline);" contenteditable>DEMO!</div>
                <h2 style="font-family:var(--font-headline); font-size:60px; margin-top:40px;" contenteditable>GEGEN RECHTSRUCK</h2>
                <div style="width:100%; height:10px; background:black; margin:40px 0;"></div>
                <p style="font-family:var(--font-body); font-size:50px; font-weight:bold;" contenteditable>Samstag, 14:00<br>Hauptplatz Linz</p>
                <div style="margin-top:40px; font-size:40px; border:4px solid black; padding:10px 30px; border-radius:50px;" contenteditable>KOMMT ALLE!</div>
            </div>
        </div>
    `,

    // 74. COFFEE & TALK (Gemütlich)
    evtCoffee: `
        <div class="tpl-coffee h-100 flex-col" style="background:#dcbba0; position:relative;">
             <div class="g-img-bg user-image-target" style="position:absolute; inset:0; opacity:0.4; background-image:url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085');"></div>
             <div style="position:relative; z-index:2; padding:60px; height:100%; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
                 <div style="background:white; padding:60px; border-radius:50%; width:500px; height:500px; display:flex; flex-direction:column; justify-content:center; align-items:center; box-shadow:0 20px 40px rgba(0,0,0,0.2);">
                     <div style="font-size:80px;">☕️</div>
                     <h1 style="font-family:var(--font-headline); font-size:50px; margin:20px 0;" contenteditable>POLITIK &<br>KAFFEE</h1>
                     <p style="font-family:var(--font-body); font-size:30px; color:#666;" contenteditable>Sonntag, 10:00<br>Café Central</p>
                 </div>
             </div>
        </div>
    `,

    // 75. NEON NIGHT (Abendveranstaltung)
    evtNeon: `
        <div class="tpl-neon h-100 flex-col" style="background:black; justify-content:center; align-items:center; text-align:center;">
            <h1 style="font-family:var(--font-headline); font-size:130px; color:transparent; -webkit-text-stroke:4px var(--gj-neon); text-shadow:0 0 30px var(--gj-neon); margin:0;" contenteditable>AFTER<br>WORK</h1>
            <div style="width:200px; height:2px; background:white; margin:40px 0; box-shadow:0 0 10px white;"></div>
            <p style="font-family:var(--font-body); font-size:40px; color:white;" contenteditable>Das Bier danach.<br>Für alle Aktivist*innen.</p>
            <div style="margin-top:60px; background:var(--gj-neon); color:black; padding:10px 40px; font-weight:bold; font-size:30px; box-shadow:0 0 20px var(--gj-neon);" contenteditable>HEUTE 20:00</div>
        </div>
    `,

    // 76. CALENDAR SHEET (Klassisch)
    evtSheet: `
        <div class="tpl-sheet h-100 flex-col" style="background:var(--gj-lilac); padding:60px; align-items:center; justify-content:center;">
            <div style="background:white; width:100%; border-radius:20px; overflow:hidden; box-shadow:0 20px 40px rgba(0,0,0,0.2);">
                <div style="background:#d00; padding:20px; text-align:center;">
                    <h2 style="font-family:var(--font-headline); font-size:60px; color:white; margin:0;" contenteditable>NOVEMBER</h2>
                </div>
                <div style="padding:60px; text-align:center;">
                    <div style="font-family:var(--font-headline); font-size:220px; line-height:1; color:black;" contenteditable>12</div>
                    <div style="font-family:var(--font-body); font-size:50px; color:#666; margin-top:20px;" contenteditable>MITTWOCH</div>
                </div>
                <div style="background:#eee; padding:30px; text-align:center;">
                    <p style="font-family:var(--font-body); font-size:40px; margin:0; font-weight:bold;" contenteditable>Plenum & Pizza 🍕</p>
                </div>
            </div>
        </div>
    `,

    // 77. MAP PIN (Wo genau?)
    evtPin: `
        <div class="tpl-pin h-100" style="position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83'); filter:grayscale(100%);"></div>
            
            <div style="position:absolute; top:30%; left:50%; transform:translate(-50%, -100%); display:flex; flex-direction:column; align-items:center;">
                <div style="font-size:150px; color:var(--gj-neon); filter:drop-shadow(0 10px 10px rgba(0,0,0,0.5));">📍</div>
            </div>
            
            <div style="position:absolute; bottom:40px; left:40px; right:40px; background:white; padding:40px; border-radius:20px; box-shadow:0 10px 30px rgba(0,0,0,0.3);">
                <div style="font-family:var(--font-body); font-size:30px; color:#888;">TREFFPUNKT</div>
                <h1 style="font-family:var(--font-headline); font-size:60px; margin:10px 0;" contenteditable>VOLKSGARTEN</h1>
                <p style="font-family:var(--font-body); font-size:35px; margin:0;" contenteditable>Beim Musiktheater Eingang. Pünktlich sein!</p>
            </div>
        </div>
    `,

    // 78. SAVE THE DATE (Modern)
    evtSave: `
        <div class="tpl-save h-100 flex-col" style="background:white; justify-content:center; align-items:center; border:20px solid black;">
            <div style="font-family:var(--font-headline); font-size:150px; line-height:0.8; text-align:center;" contenteditable>
                SAVE<br>THE<br><span style="color:var(--gj-neon);">DATE</span>
            </div>
            <div style="margin-top:60px; border-top:4px solid black; padding-top:40px; text-align:center;">
                <h2 style="font-size:50px; margin:0;" contenteditable>24. OKTOBER</h2>
                <p style="font-size:35px; margin-top:20px;" contenteditable>Das wird groß.</p>
            </div>
        </div>
    `,

    // 79. WORKSHOP (Lernen)
    evtLearn: `
        <div class="tpl-learn h-100 flex-col" style="background:#00491e; padding:60px; color:white;">
            <div style="display:flex; justify-content:space-between; border-bottom:2px solid #5c8a6b; padding-bottom:20px;">
                <span style="font-size:30px;">WORKSHOP</span>
                <span style="font-size:30px;">FREE</span>
            </div>
            <div style="flex:1; display:flex; align-items:center;">
                <h1 style="font-family:var(--font-headline); font-size:80px; line-height:1.1;" contenteditable>ARGUMENTIEREN<br>GEGEN<br>RECHTS</h1>
            </div>
            <div style="background:white; color:black; padding:40px; border-radius:10px;">
                <div style="font-weight:bold; font-size:40px; margin-bottom:10px;" contenteditable>Lerne Kontern!</div>
                <div style="font-size:30px;" contenteditable>Samstag, 10:00 - 16:00<br>Büro Grüne Jugend</div>
            </div>
        </div>
    `,

    // 80. CINEMA (Filmabend)
    evtCinema: `
        <div class="tpl-cinema h-100 flex-col" style="background:black; color:white; justify-content:center; align-items:center;">
            <div class="g-img-bg user-image-target" style="position:absolute; inset:0; opacity:0.3; background-image:url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba');"></div>
            <div style="border:6px double white; padding:40px; width:80%; text-align:center; position:relative; z-index:2;">
                <div style="font-family:var(--font-headline); font-size:40px; margin-bottom:20px;">MOVIE NIGHT</div>
                <h1 style="font-family:'Courier New', monospace; font-size:60px; color:var(--gj-yellow); text-shadow:2px 2px 0 red;" contenteditable>"TOMORROW"</h1>
                <p style="font-size:30px; margin-top:30px;" contenteditable>Popcorn for free.<br>Bring deine Freunde!</p>
            </div>
        </div>
    `,

    // 81. HIKING (Ausflug)
    evtHike: `
        <div class="tpl-hike h-100" style="background:#aaddff; position:relative;">
             <div style="background:var(--gj-neon); width:200px; height:200px; border-radius:50%; position:absolute; top:40px; right:40px;"></div>
             <div style="position:absolute; bottom:0; left:0; width:100%; height:40%; background:#00491e; clip-path: polygon(0 20%, 30% 0, 60% 30%, 100% 10%, 100% 100%, 0 100%);"></div>
             
             <div style="position:absolute; top:100px; left:40px; width:80%;">
                <h1 style="font-family:var(--font-headline); font-size:80px; color:black; line-height:1;" contenteditable>RAUS<br>INS<br>GRÜNE</h1>
                <div style="background:white; display:inline-block; padding:20px; font-size:30px; margin-top:20px; border-radius:10px; box-shadow:0 10px 20px rgba(0,0,0,0.1);" contenteditable>
                    Wandertag zum Pöstlingberg<br>Sonntag, 11:00
                </div>
             </div>
        </div>
    `,

    // 82. LAST MINUTE (Dringend)
    evtAlert: `
        <div class="tpl-alert2 h-100 flex-col" style="background:red; justify-content:center; align-items:center; padding:40px;">
            <div style="background:white; width:100%; padding:60px; text-align:center; transform:rotate(2deg); box-shadow:20px 20px 0 black;">
                <h1 style="font-family:var(--font-headline); font-size:90px; color:red; margin:0;" contenteditable>SPONTAN<br>DEMO</h1>
                <p style="font-family:var(--font-body); font-size:40px; color:black; margin:30px 0;" contenteditable>Die Ereignisse überschlagen sich. Wir müssen reagieren.</p>
                <div style="font-size:50px; font-weight:bold; border-top:4px solid black; padding-top:20px;" contenteditable>HEUTE, 18:00</div>
            </div>
        </div>
    `,

    // 83. ONLINE (Zoom Call)
    evtZoom: `
        <div class="tpl-zoom h-100 flex-col" style="background:#2d8cff; padding:60px; color:white;">
            <div style="background:black; padding:20px; border-radius:10px 10px 0 0; display:flex; gap:10px;">
                <div style="width:20px; height:20px; background:red; border-radius:50%;"></div>
                <div style="width:20px; height:20px; background:yellow; border-radius:50%;"></div>
                <div style="width:20px; height:20px; background:green; border-radius:50%;"></div>
            </div>
            <div style="background:#222; flex:1; display:flex; justify-content:center; align-items:center; position:relative; overflow:hidden;">
                <img src="https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b" class="g-img-tag user-image-target" style="width:100%; opacity:0.5;">
                <div style="position:absolute; text-align:center;">
                    <h2 style="font-family:var(--font-headline); font-size:60px; margin:0;" contenteditable>ONLINE CALL</h2>
                    <p style="font-size:30px;" contenteditable>Link in Bio</p>
                </div>
            </div>
            <div style="background:black; padding:30px; display:flex; justify-content:space-around; font-size:40px;">
                <span>🎤</span><span>📷</span><span>📞</span>
            </div>
        </div>
    `,

    // 84. LINEUP TEXT (Nur Text Liste)
    evtList: `
        <div class="tpl-elist h-100" style="background:var(--gj-white); padding:60px;">
            <h1 style="font-family:var(--font-headline); font-size:70px; border-bottom:4px solid black; padding-bottom:20px;" contenteditable>AGENDA</h1>
            <ul style="font-family:var(--font-body); font-size:45px; list-style:none; padding:0; margin-top:40px;">
                <li style="margin-bottom:30px;" contenteditable>18:00 • Ankommen</li>
                <li style="margin-bottom:30px;" contenteditable>18:30 • Input: Mobilität</li>
                <li style="margin-bottom:30px;" contenteditable>19:30 • Diskussion</li>
                <li style="margin-bottom:30px; color:var(--gj-dark); font-weight:bold;" contenteditable>21:00 • Drinks</li>
            </ul>
        </div>
    `,

    // 85. VERSUS (Entscheidung)
    evtChoice: `
        <div class="tpl-choice h-100" style="display:flex; flex-direction:column;">
            <div style="flex:1; background:#ccc; display:flex; align-items:center; justify-content:center; position:relative;">
                <div class="g-img-bg user-image-target" style="position:absolute; inset:0; opacity:0.4; background-image:url('https://images.unsplash.com/photo-1585671962208-99d3d3d63e72');"></div>
                <h2 style="position:relative; font-size:60px; color:black; background:white; padding:10px;" contenteditable>NETFLIX?</h2>
            </div>
            <div style="height:100px; background:black; display:flex; align-items:center; justify-content:center; color:white; font-family:var(--font-headline); font-size:40px; z-index:2;">ODER</div>
            <div style="flex:1; background:var(--gj-neon); display:flex; align-items:center; justify-content:center;">
                <h2 style="font-family:var(--font-headline); font-size:80px; color:black; text-align:center;" contenteditable>ZUKUNFT<br>GESTALTEN!</h2>
            </div>
        </div>
    `,

    // 86. POLAROID (Erinnerung/Social)
    evtPolaroid: `
        <div class="tpl-pol h-100 flex-col" style="background:#333; justify-content:center; align-items:center;">
            <div style="background:white; padding:30px 30px 100px 30px; transform:rotate(-3deg); box-shadow:0 20px 50px rgba(0,0,0,0.5);">
                <div style="width:600px; height:600px; background:#ddd; overflow:hidden;">
                    <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac" class="g-img-tag user-image-target" style="width:100%; height:100%; object-fit:cover;">
                </div>
                <p style="font-family:'Permanent Marker', cursive; font-size:50px; color:black; text-align:center; margin-top:40px; transform:rotate(-2deg);" contenteditable>Unser Sommerfest '25 🌻</p>
            </div>
        </div>
    `,

    // 87. LOADING FUTURE (Workshop)
    evtLoad: `
        <div class="tpl-eload h-100 flex-col" style="background:white; padding:60px; justify-content:center;">
            <h1 style="font-family:var(--font-headline); font-size:70px; color:black;" contenteditable>STRATEGIE PLANUNG</h1>
            <div style="width:100%; height:60px; border:4px solid black; padding:5px; margin:40px 0;">
                <div style="width:65%; height:100%; background:var(--gj-neon); background-image:repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 20px);"></div>
            </div>
            <p style="font-family:var(--font-body); font-size:40px; color:#666;" contenteditable>Wir arbeiten an den nächsten 5 Jahren.<br>Hilf uns dabei.</p>
        </div>
    `,

    // 88. STICKER BOMB (Street style)
    evtSticker: `
        <div class="tpl-esticker h-100" style="background:url('https://www.transparenttextures.com/patterns/concrete-wall.png'), #444; position:relative; overflow:hidden;">
            <div style="position:absolute; top:100px; left:50px; background:red; color:white; padding:20px; font-size:40px; font-weight:bold; transform:rotate(-10deg);">WICHTIG!</div>
            <div style="position:absolute; top:200px; right:50px; background:var(--gj-yellow); color:black; padding:30px; font-size:50px; border-radius:50%; font-weight:bold; transform:rotate(10deg);">DO!</div>
            
            <div style="position:absolute; bottom:150px; left:50%; transform:translateX(-50%) rotate(2deg); background:white; padding:40px; border:4px solid black; text-align:center; width:80%;">
                <h1 style="font-family:var(--font-headline); font-size:80px; margin:0;" contenteditable>PLENUM</h1>
                <p style="font-size:40px; margin:0;" contenteditable>Diese Woche draußen!</p>
            </div>
        </div>
    `,

    // 89. TYPEWRITER (Manifest)
    evtTypo: `
        <div class="tpl-type h-100" style="background:#f4f1ea; padding:60px; font-family:'Courier New', monospace;">
            <div style="font-size:30px; color:#666; margin-bottom:40px;">AKTE: ZUKUNFT // 2025</div>
            <p style="font-size:50px; line-height:1.4; color:black;" contenteditable>
                Wir laden ein zur<br>
                <span style="background:black; color:white;">MITGLIEDERVERSAMMLUNG</span><br><br>
                Es geht um alles. Wir wählen einen neuen Vorstand und beschließen unser Programm.
            </p>
            <div style="margin-top:60px; border:4px solid black; display:inline-block; padding:10px 30px; font-weight:bold; font-size:40px;">ANWESENHEIT PFLICHT</div>
        </div>
    `,

    // 90. MUSIC PLAYER (Kultur/Fest)
    evtVinyl: `
        <div class="tpl-vinyl h-100 flex-col" style="background:#ff9999; align-items:center; justify-content:center;">
             <div style="width:600px; height:600px; background:black; border-radius:50%; display:flex; align-items:center; justify-content:center; animation:spin 20s linear infinite; box-shadow:0 20px 50px rgba(0,0,0,0.3);">
                 <div style="width:250px; height:250px; background:var(--gj-yellow); border-radius:50%; display:flex; align-items:center; justify-content:center; text-align:center;">
                     <div style="font-family:var(--font-headline); font-size:40px; transform:rotate(-20deg);" contenteditable>SOLI<br>PARTY</div>
                 </div>
             </div>
             <h2 style="font-family:var(--font-headline); font-size:80px; margin-top:60px; color:black;" contenteditable>DANCING FOR<br>FUTURE</h2>
        </div>
    `,

    // --- NEWS 2.0 SERIE (COHESIVE DESIGN) ---

    // 91. NEWS COVER (Slide 1)
    news2Cover: `
        <div class="tpl-n2-cover h-100 flex-col" style="background:#f0f0f0; padding:40px; justify-content:center; align-items:center;">
            <div style="background:white; width:100%; border-radius:30px; overflow:hidden; box-shadow:0 20px 40px rgba(0,0,0,0.1); position:relative;">
                <div style="height:550px; position:relative;">
                    <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1555848960-8c3fd4eff5f4');"></div>
                    <div style="position:absolute; top:30px; left:30px; background:var(--gj-neon); color:black; padding:10px 30px; font-family:var(--font-headline); font-size:30px; border-radius:50px;" contenteditable>
                        NEWS UPDATE
                    </div>
                </div>
                <div style="padding:50px;">
                    <div style="font-family:var(--font-body); font-weight:bold; color:#888; font-size:30px; margin-bottom:10px; text-transform:uppercase;" contenteditable>THEMA: KLIMA</div>
                    <h1 style="font-family:var(--font-headline); font-size:75px; line-height:1; color:black; margin:0;" contenteditable>DIE REGIERUNG SCHLÄFT WEITER.</h1>
                    <div style="width:100px; height:6px; background:var(--gj-neon); margin:30px 0;"></div>
                    <p style="font-family:var(--font-body); font-size:30px; color:#333;" contenteditable>Datum: Heute</p>
                </div>
            </div>
        </div>
    `,

    // 92. NEWS FACTS (Slide 2)
    news2Facts: `
        <div class="tpl-n2-facts h-100 flex-col" style="background:#f0f0f0; padding:40px; justify-content:center; align-items:center;">
            <div style="background:white; width:100%; height:100%; border-radius:30px; padding:60px; box-shadow:0 20px 40px rgba(0,0,0,0.1); display:flex; flex-direction:column;">
                <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #eee; padding-bottom:30px; margin-bottom:40px;">
                    <h2 style="font-family:var(--font-headline); font-size:50px; margin:0; color:black;">WAS PASSIERT IST:</h2>
                    <div style="background:#eee; width:60px; height:60px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:30px;">2</div>
                </div>
                
                <div style="flex:1;">
                    <div style="display:flex; margin-bottom:40px;">
                        <div style="min-width:40px; height:40px; background:var(--gj-neon); border-radius:50%; margin-top:10px; margin-right:30px;"></div>
                        <p style="font-family:var(--font-body); font-size:40px; margin:0; line-height:1.4;" contenteditable>
                            Hier steht der erste wichtige Fakt, den die KI recherchiert hat. Kurz und knackig.
                        </p>
                    </div>
                    <div style="display:flex; margin-bottom:40px;">
                        <div style="min-width:40px; height:40px; background:var(--gj-neon); border-radius:50%; margin-top:10px; margin-right:30px;"></div>
                        <p style="font-family:var(--font-body); font-size:40px; margin:0; line-height:1.4;" contenteditable>
                            Zweiter Punkt mit Details zur Situation in Oberösterreich.
                        </p>
                    </div>
                    <div style="display:flex; margin-bottom:40px;">
                        <div style="min-width:40px; height:40px; background:var(--gj-neon); border-radius:50%; margin-top:10px; margin-right:30px;"></div>
                        <p style="font-family:var(--font-body); font-size:40px; margin:0; line-height:1.4;" contenteditable>
                            Dritter Fakt oder eine Zahl, die schockiert.
                        </p>
                    </div>
                </div>

                <div style="background:#f9f9f9; padding:30px; border-left:10px solid var(--gj-dark); border-radius:0 10px 10px 0;">
                    <span style="font-weight:bold; color:var(--gj-dark); font-size:30px;">KONTEXT:</span>
                    <p style="font-family:var(--font-body); font-size:35px; margin:10px 0 0 0; color:#555;" contenteditable>
                        Das ist besonders brisant, weil erst letzte Woche das Gegenteil versprochen wurde.
                    </p>
                </div>
            </div>
        </div>
    `,

    // 93. NEWS OPINION (Slide 3)
    news2Opinion: `
        <div class="tpl-n2-op h-100 flex-col" style="background:#f0f0f0; padding:40px; justify-content:center; align-items:center;">
             <div style="background:var(--gj-dark); width:100%; height:100%; border-radius:30px; padding:60px; box-shadow:0 20px 40px rgba(0,0,0,0.1); display:flex; flex-direction:column; color:white; position:relative; overflow:hidden;">
                
                <div style="position:absolute; top:-50px; right:-50px; width:300px; height:300px; background:var(--gj-neon); border-radius:50%; opacity:0.1;"></div>
                <div style="position:absolute; bottom:-50px; left:-50px; width:200px; height:200px; background:var(--gj-neon); border-radius:50%; opacity:0.1;"></div>

                <div style="position:relative; z-index:2; flex:1; display:flex; flex-direction:column; justify-content:center;">
                    <div style="background:var(--gj-neon); color:black; display:inline-block; align-self:flex-start; padding:10px 30px; font-family:var(--font-headline); font-size:30px; border-radius:50px; margin-bottom:40px;" contenteditable>
                        UNSERE HALTUNG
                    </div>
                    
                    <h1 style="font-family:var(--font-headline); font-size:70px; line-height:1.1; margin:0 0 40px 0;" contenteditable>
                        "ES KANN NICHT SEIN, DASS WIR SCHON WIEDER IGNORIERT WERDEN."
                    </h1>
                    
                    <p style="font-family:var(--font-body); font-size:40px; color:#ddd; margin:0;" contenteditable>
                        Wir fordern sofortige Maßnahmen und Transparenz statt leerer Worte.
                    </p>
                </div>

                <div style="margin-top:auto; border-top:2px solid rgba(255,255,255,0.2); padding-top:30px; display:flex; justify-content:space-between; align-items:center;">
                    <div style="font-family:var(--font-body); font-weight:bold; font-size:35px;">GRÜNE JUGEND</div>
                    <div style="background:white; color:black; padding:15px 40px; font-family:var(--font-headline); font-size:30px; border-radius:10px; cursor:pointer;" contenteditable>MITMACHEN</div>
                </div>
             </div>
        </div>
    `,

    // --- 3-SLIDE SERIES EXPANSION ---

    // === SET 1: THE DEEP DIVE (Analytisch) ===
    dive1: `
        <div class="tpl-dive1 h-100 flex-col" style="background:var(--gj-dark); color:white; padding:40px; justify-content:center;">
            <div style="border-top:2px solid var(--gj-neon); padding-top:20px; font-family:var(--font-headline); font-size:30px; color:var(--gj-neon);">ANALYSE</div>
            <h1 style="font-family:var(--font-headline); font-size:90px; line-height:1; margin:20px 0;" contenteditable>WARUM MIETEN<br>EXPLODIEREN.</h1>
            <div style="flex:1; position:relative; margin-top:40px;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; opacity:0.6; background-image:url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab');"></div>
                <div style="position:absolute; bottom:20px; right:20px; background:white; color:black; padding:5px 15px; font-weight:bold;">TEIL 1/3</div>
            </div>
        </div>
    `,
    dive2: `
        <div class="tpl-dive2 h-100 flex-col" style="background:var(--gj-white); padding:50px;">
            <h2 style="font-family:var(--font-headline); font-size:50px; color:var(--gj-dark); margin-bottom:40px;">DIE FAKTENLAGE</h2>
            <div style="display:flex; gap:30px; margin-bottom:30px; align-items:center;">
                <div style="font-size:60px; font-weight:bold; color:var(--gj-neon); background:var(--gj-dark); width:80px; height:80px; display:flex; justify-content:center; align-items:center; border-radius:10px;">1</div>
                <p style="font-family:var(--font-body); font-size:35px; margin:0;" contenteditable>Investoren kaufen Wohnungen als Spekulationsobjekte.</p>
            </div>
            <div style="display:flex; gap:30px; margin-bottom:30px; align-items:center;">
                <div style="font-size:60px; font-weight:bold; color:var(--gj-neon); background:var(--gj-dark); width:80px; height:80px; display:flex; justify-content:center; align-items:center; border-radius:10px;">2</div>
                <p style="font-family:var(--font-body); font-size:35px; margin:0;" contenteditable>Der soziale Wohnbau wurde jahrelang vernachlässigt.</p>
            </div>
            <div style="background:#ddd; height:200px; margin-top:auto; display:flex; align-items:end; padding:20px; gap:20px;">
                <div style="background:black; width:20%; height:40%;"></div>
                <div style="background:black; width:20%; height:60%;"></div>
                <div style="background:var(--gj-neon); width:20%; height:90%;"></div>
                <div style="font-family:var(--font-body); font-size:30px; align-self:center; margin-left:20px;">Preisentwicklung ↗</div>
            </div>
        </div>
    `,
    dive3: `
        <div class="tpl-dive3 h-100 flex-col" style="background:var(--gj-dark); color:white; padding:50px; justify-content:center; text-align:center;">
            <div style="font-size:100px; margin-bottom:20px;">💡</div>
            <h2 style="font-family:var(--font-headline); font-size:60px; color:var(--gj-neon);" contenteditable>DIE LÖSUNG</h2>
            <p style="font-family:var(--font-body); font-size:40px; margin:40px 0;" contenteditable>Wir fordern einen bundesweiten Mietendeckel und das Verbot von Leerstand.</p>
            <div style="border:4px solid white; padding:20px; font-family:var(--font-headline); font-size:40px; display:inline-block; margin-top:40px;">TEILE DIESE FAKTEN</div>
        </div>
    `,

    // === SET 2: THE STORY (Emotional) ===
    story1: `
        <div class="tpl-story1 h-100" style="position:relative;">
             <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1534528741775-53994a69daeb'); filter:grayscale(30%);"></div>
             <div style="position:absolute; inset:0; background:linear-gradient(to top, rgba(0,0,0,0.9), transparent);"></div>
             <div style="position:absolute; bottom:60px; left:40px; right:40px;">
                 <div style="font-family:var(--font-headline); font-size:150px; color:var(--gj-neon); line-height:0.5; margin-bottom:20px;">“</div>
                 <h1 style="font-family:var(--font-headline); font-size:60px; color:white; line-height:1.1;" contenteditable>"ICH HABE ANGST UM MEINE ZUKUNFT."</h1>
                 <p style="font-family:var(--font-body); font-size:30px; color:#ccc; margin-top:20px;" contenteditable>Lena, 19, über die Klimakrise.</p>
             </div>
        </div>
    `,
    story2: `
        <div class="tpl-story2 h-100 flex-col" style="background:#f9f9f9; padding:40px;">
            <div style="height:45%; overflow:hidden; border-radius:20px; margin-bottom:40px;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1534528741775-53994a69daeb'); background-position:top;"></div>
            </div>
            <p style="font-family:var(--font-body); font-size:38px; line-height:1.4; color:#333;" contenteditable>
                "Jeden Tag sehe ich die Nachrichten und frage mich: Warum tut niemand etwas? Die Politiker reden, aber das Wasser steigt. Ich will nicht mehr nur zusehen."
            </p>
        </div>
    `,
    story3: `
        <div class="tpl-story3 h-100 flex-col" style="background:var(--gj-lilac); justify-content:center; align-items:center; padding:40px; text-align:center;">
            <div style="width:200px; height:200px; border-radius:50%; overflow:hidden; border:6px solid white; margin-bottom:40px;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1534528741775-53994a69daeb');"></div>
            </div>
            <h2 style="font-family:var(--font-headline); font-size:60px; color:white;" contenteditable>DU BIST NICHT ALLEIN.</h2>
            <p style="font-family:var(--font-body); font-size:35px; color:black; margin:20px 0 40px 0;" contenteditable>Kämpfe mit uns für eine Welt, die bleibt.</p>
            <div style="background:black; color:white; padding:15px 50px; border-radius:50px; font-size:35px; font-weight:bold;">MITMACHEN</div>
        </div>
    `,

    // === SET 3: THE MYTHBUSTER (Faktencheck) ===
    myth1: `
        <div class="tpl-myth1 h-100 flex-col" style="background:#e0e0e0; justify-content:center; align-items:center; padding:40px; text-align:center;">
             <div style="font-family:var(--font-headline); font-size:40px; background:black; color:white; padding:5px 20px; transform:rotate(-2deg); margin-bottom:40px;">MYTHOS DES TAGES</div>
             <div style="background:white; padding:60px; box-shadow:0 10px 30px rgba(0,0,0,0.1); position:relative;">
                 <h1 style="font-family:var(--font-headline); font-size:70px; color:#555; text-decoration:line-through; text-decoration-color:red; text-decoration-thickness:5px;" contenteditable>
                     "KLIMASCHUTZ ZERSTÖRT ARBEITSPLÄTZE."
                 </h1>
                 <div style="position:absolute; top:-30px; right:-30px; width:150px; height:150px; background:red; color:white; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:30px; transform:rotate(15deg); border:4px solid white;">FALSCH</div>
             </div>
        </div>
    `,
    myth2: `
        <div class="tpl-myth2 h-100 flex-col" style="background:var(--gj-dark); color:white; padding:50px; justify-content:center;">
             <div style="font-family:var(--font-headline); font-size:150px; color:var(--gj-neon); line-height:1;">DIE<br>WAHRHEIT:</div>
             <div style="width:100px; height:10px; background:white; margin:40px 0;"></div>
             <p style="font-family:var(--font-body); font-size:45px; line-height:1.3;" contenteditable>
                 Erneuerbare Energien schaffen 3x mehr Jobs als fossile Brennstoffe. Wir modernisieren die Wirtschaft, statt sie veralten zu lassen.
             </p>
        </div>
    `,
    myth3: `
        <div class="tpl-myth3 h-100 flex-col" style="background:var(--gj-neon); color:black; justify-content:center; align-items:center; padding:50px; text-align:center;">
             <div style="border:6px solid black; padding:40px; width:100%;">
                 <h2 style="font-family:var(--font-headline); font-size:60px; margin-bottom:20px;" contenteditable>FAZIT</h2>
                 <p style="font-family:var(--font-body); font-size:40px;" contenteditable>Lass dich nicht von gestern verarschen.</p>
                 <div style="margin-top:40px; background:black; color:white; display:inline-block; padding:10px 30px; font-size:30px;">TEILE DIE WAHRHEIT</div>
             </div>
        </div>
    `,

    // === SET 4: THE MANIFESTO (Laut & Typo) ===
    mani1: `
        <div class="tpl-mani1 h-100" style="background:var(--gj-yellow); overflow:hidden; position:relative;">
             <h1 style="font-family:var(--font-headline); font-size:280px; line-height:0.8; color:black; position:absolute; top:-20px; left:-20px;" contenteditable>WIR<br>FOR<br>DERN</h1>
             <div style="position:absolute; bottom:40px; right:40px; background:black; color:white; padding:20px; font-size:40px; transform:rotate(-5deg);">JETZT!</div>
        </div>
    `,
    mani2: `
        <div class="tpl-mani2 h-100 flex-col" style="background:white; padding:0;">
            <div style="flex:1; background:black; color:white; display:flex; align-items:center; padding:0 40px; border-bottom:4px solid white;">
                <span style="font-size:60px; margin-right:30px;">01</span>
                <span style="font-family:var(--font-headline); font-size:50px;" contenteditable>FAIRE LÖHNE</span>
            </div>
            <div style="flex:1; background:black; color:white; display:flex; align-items:center; padding:0 40px; border-bottom:4px solid white;">
                <span style="font-size:60px; margin-right:30px;">02</span>
                <span style="font-family:var(--font-headline); font-size:50px;" contenteditable>GUTES KLIMA</span>
            </div>
            <div style="flex:1; background:black; color:white; display:flex; align-items:center; padding:0 40px;">
                <span style="font-size:60px; margin-right:30px;">03</span>
                <span style="font-family:var(--font-headline); font-size:50px;" contenteditable>FREIHEIT</span>
            </div>
        </div>
    `,
    mani3: `
        <div class="tpl-mani3 h-100 flex-col" style="background:black; color:var(--gj-yellow); justify-content:center; align-items:center; padding:40px; text-align:center;">
             <div style="font-size:200px; line-height:1;">✊</div>
             <h1 style="font-family:var(--font-headline); font-size:70px; margin:40px 0;" contenteditable>SCHLIESS DICH<br>AN.</h1>
             <div style="border:2px solid var(--gj-yellow); padding:10px 40px; font-size:30px; font-family:'Courier New', monospace;">www.gruene-jugend.at</div>
        </div>
    `,

    // --- V9 CAMPAIGN & DATA PACK ---

    // 96. COMP TABLE (Vergleichstabelle - Parteien Check)
    compTable: `
        <div class="tpl-comp-table h-100 flex-col" style="background:white; padding:50px;">
            <h1 style="font-family:var(--font-headline); font-size:60px; text-align:center; margin-bottom:40px;" contenteditable>PARTEIEN CHECK</h1>
            <div style="flex:1; display:flex; flex-direction:column; gap:20px;">
                <div style="display:flex; gap:10px;">
                    <div style="flex:2;"></div>
                    <div style="flex:1; background:#ccc; padding:10px; text-align:center; font-weight:bold;">ÖVP</div>
                    <div style="flex:1; background:#ccc; padding:10px; text-align:center; font-weight:bold;">FPÖ</div>
                    <div style="flex:1; background:var(--gj-neon); padding:10px; text-align:center; font-weight:bold;">WIR</div>
                </div>
                <div style="display:flex; gap:10px; align-items:center; border-bottom:2px solid #eee; padding-bottom:10px;">
                    <div style="flex:2; font-size:30px; font-weight:bold;" contenteditable>Klimaschutz</div>
                    <div style="flex:1; text-align:center; font-size:40px;">❌</div>
                    <div style="flex:1; text-align:center; font-size:40px;">❌</div>
                    <div style="flex:1; text-align:center; font-size:40px;">✅</div>
                </div>
                <div style="display:flex; gap:10px; align-items:center; border-bottom:2px solid #eee; padding-bottom:10px;">
                    <div style="flex:2; font-size:30px; font-weight:bold;" contenteditable>Kinderrechte</div>
                    <div style="flex:1; text-align:center; font-size:40px;">❌</div>
                    <div style="flex:1; text-align:center; font-size:40px;">❌</div>
                    <div style="flex:1; text-align:center; font-size:40px;">✅</div>
                </div>
                <div style="display:flex; gap:10px; align-items:center; border-bottom:2px solid #eee; padding-bottom:10px;">
                    <div style="flex:2; font-size:30px; font-weight:bold;" contenteditable>Transparenz</div>
                    <div style="flex:1; text-align:center; font-size:40px;">❌</div>
                    <div style="flex:1; text-align:center; font-size:40px;">❌</div>
                    <div style="flex:1; text-align:center; font-size:40px;">✅</div>
                </div>
            </div>
            <p style="text-align:center; color:#666; font-size:30px; margin-top:20px;" contenteditable>Wähl deine Zukunft, nicht deine Vergangenheit.</p>
        </div>
    `,

    // 97. TIMELINE VERTICAL (Ablauf eines Skandals/Plans)
    timelineVert: `
        <div class="tpl-time-v h-100 flex-col" style="background:var(--gj-dark); color:white; padding:50px;">
            <h1 style="font-family:var(--font-headline); font-size:60px; margin-bottom:40px; color:var(--gj-neon);" contenteditable>DER SKANDAL</h1>
            <div style="flex:1; position:relative; padding-left:50px;">
                <div style="position:absolute; left:15px; top:10px; bottom:10px; width:4px; background:white;"></div>
                
                <div style="position:relative; margin-bottom:50px;">
                    <div style="position:absolute; left:-58px; width:20px; height:20px; background:var(--gj-neon); border-radius:50%; border:4px solid var(--gj-dark);"></div>
                    <div style="font-weight:bold; font-size:30px; color:var(--gj-neon);" contenteditable>2020</div>
                    <div style="font-size:35px;" contenteditable>Das Gesetz wird versprochen.</div>
                </div>
                
                <div style="position:relative; margin-bottom:50px;">
                    <div style="position:absolute; left:-58px; width:20px; height:20px; background:white; border-radius:50%; border:4px solid var(--gj-dark);"></div>
                    <div style="font-weight:bold; font-size:30px; color:var(--gj-neon);" contenteditable>2022</div>
                    <div style="font-size:35px;" contenteditable>Budget wird plötzlich gekürzt.</div>
                </div>
                
                <div style="position:relative;">
                    <div style="position:absolute; left:-58px; width:20px; height:20px; background:red; border-radius:50%; border:4px solid var(--gj-dark);"></div>
                    <div style="font-weight:bold; font-size:30px; color:red;" contenteditable>HEUTE</div>
                    <div style="font-size:35px;" contenteditable>Das Projekt wird komplett abgesagt.</div>
                </div>
            </div>
        </div>
    `,

    // 98. VENN DIAGRAM (Schnittmenge)
    venn: `
        <div class="tpl-venn h-100 flex-col" style="background:white; justify-content:center; align-items:center;">
            <h1 style="font-family:var(--font-headline); font-size:60px; margin-bottom:60px;" contenteditable>WARUM WIR?</h1>
            <div style="position:relative; width:600px; height:500px;">
                <div style="position:absolute; top:0; left:50px; width:350px; height:350px; background:var(--gj-lilac); border-radius:50%; opacity:0.7; display:flex; justify-content:center; align-items:center; text-align:center; padding:40px;">
                    <span style="font-size:40px; font-weight:bold; color:black;" contenteditable>RADIKAL</span>
                </div>
                <div style="position:absolute; top:0; right:50px; width:350px; height:350px; background:var(--gj-yellow); border-radius:50%; opacity:0.7; display:flex; justify-content:center; align-items:center; text-align:center; padding:40px;">
                    <span style="font-size:40px; font-weight:bold; color:black;" contenteditable>REALISTISCH</span>
                </div>
                <div style="position:absolute; bottom:0; left:50%; transform:translateX(-50%); width:350px; height:350px; background:var(--gj-neon); border-radius:50%; opacity:0.8; display:flex; justify-content:center; align-items:center; text-align:center; padding:40px;">
                    <span style="font-size:50px; font-weight:bold; color:black; margin-top:100px;">GJ</span>
                </div>
            </div>
        </div>
    `,

    // 99. MAP OÖ (Bezirk hervorheben)
    mapOoe: `
        <div class="tpl-map-ooe h-100 flex-col" style="background:#f0f0f0; padding:40px; justify-content:center; align-items:center;">
             <h1 style="font-family:var(--font-headline); font-size:70px; text-align:center;" contenteditable>WIR KOMMEN<br>ZU DIR.</h1>
             <div style="width:600px; height:400px; margin:40px 0; position:relative;">
                 <svg viewBox="0 0 100 100" style="width:100%; height:100%; filter:drop-shadow(0 10px 0 rgba(0,0,0,0.2));">
                    <path d="M20,30 L50,10 L90,30 L80,80 L30,90 Z" fill="white" stroke="black" stroke-width="2" />
                 </svg>
                 <div class="draggable" style="position:absolute; top:40%; left:40%; font-size:60px; color:red; text-shadow:2px 2px 0 white;">📍</div>
             </div>
             <div style="background:var(--gj-dark); color:white; padding:20px 50px; border-radius:10px; text-align:center;">
                 <div style="font-size:30px;">TOURSTOPP:</div>
                 <div style="font-size:50px; font-weight:bold;" contenteditable>VÖCKLABRUCK</div>
             </div>
        </div>
    `,

    // 100. TEAM GRID (Vorstand Vorstellung)
    teamGrid: `
        <div class="tpl-team h-100 flex-col" style="background:white; padding:40px;">
            <h1 style="font-family:var(--font-headline); font-size:60px; text-align:center; margin-bottom:40px;" contenteditable>DEIN NEUES TEAM</h1>
            <div style="display:grid; grid-template-columns:1fr 1fr; grid-template-rows:1fr 1fr; gap:20px; flex:1;">
                <div style="background:#eee; position:relative; overflow:hidden;">
                    <div class="g-img-bg user-image-target" style="position:absolute; inset:0; background-image:url('https://images.unsplash.com/photo-1534528741775-53994a69daeb');"></div>
                    <div style="position:absolute; bottom:10px; left:10px; background:var(--gj-neon); color:black; padding:5px 10px; font-weight:bold;">SARA</div>
                </div>
                <div style="background:#eee; position:relative; overflow:hidden;">
                     <div class="g-img-bg user-image-target" style="position:absolute; inset:0; background-image:url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d');"></div>
                     <div style="position:absolute; bottom:10px; left:10px; background:var(--gj-neon); color:black; padding:5px 10px; font-weight:bold;">TOM</div>
                </div>
                <div style="background:#eee; position:relative; overflow:hidden;">
                     <div class="g-img-bg user-image-target" style="position:absolute; inset:0; background-image:url('https://images.unsplash.com/photo-1438761681033-6461ffad8d80');"></div>
                     <div style="position:absolute; bottom:10px; left:10px; background:var(--gj-neon); color:black; padding:5px 10px; font-weight:bold;">LISA</div>
                </div>
                <div style="background:var(--gj-dark); display:flex; justify-content:center; align-items:center; color:white; text-align:center; padding:20px;">
                    <div style="font-family:var(--font-headline); font-size:40px;" contenteditable>DU?</div>
                </div>
            </div>
        </div>
    `,

    // 101. DONUT CHART (Statistik Modern)
    donut: `
        <div class="tpl-donut h-100 flex-col" style="background:var(--gj-white); justify-content:center; align-items:center; padding:60px;">
            <h2 style="font-family:var(--font-headline); font-size:50px; text-align:center; margin-bottom:40px;" contenteditable>VERMÖGEN IN ÖSTERREICH</h2>
            <div style="width:500px; height:500px; border-radius:50%; background:conic-gradient(var(--gj-dark) 0% 90%, var(--gj-neon) 90% 100%); position:relative; display:flex; justify-content:center; align-items:center;">
                <div style="width:300px; height:300px; background:var(--gj-white); border-radius:50%;"></div>
            </div>
            <div style="margin-top:40px; width:100%;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
                    <div style="display:flex; align-items:center;"><div style="width:20px; height:20px; background:var(--gj-dark); margin-right:10px;"></div><span contenteditable>Die Reichsten 10%</span></div>
                    <div style="font-weight:bold; font-size:30px;" contenteditable>90%</div>
                </div>
                 <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div style="display:flex; align-items:center;"><div style="width:20px; height:20px; background:var(--gj-neon); margin-right:10px;"></div><span contenteditable>Der Rest</span></div>
                    <div style="font-weight:bold; font-size:30px;" contenteditable>10%</div>
                </div>
            </div>
        </div>
    `,

    // 102. BOOK RECOMMENDATION (Kultur)
    bookRec: `
        <div class="tpl-book h-100" style="background:#eaddcf; padding:60px; display:flex; flex-direction:column; align-items:center;">
            <h1 style="font-family:'Times New Roman', serif; font-size:60px; font-style:italic; margin-bottom:40px;">What we read</h1>
            <div style="width:350px; height:550px; background:#8b4513; box-shadow:10px 10px 30px rgba(0,0,0,0.3); position:relative; overflow:hidden;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1544947950-fa07a98d237f');"></div>
            </div>
            <div style="margin-top:40px; text-align:center;">
                <h2 style="font-family:var(--font-headline); font-size:40px; margin:0;" contenteditable>THEORIE & PRAXIS</h2>
                <p style="font-family:var(--font-body); font-size:30px; margin-top:10px;" contenteditable>Warum wir System Change brauchen.</p>
                <div style="font-size:25px; color:#666; margin-top:20px;">⭐⭐⭐⭐⭐</div>
            </div>
        </div>
    `,

    // 103. JOIN US (Recruiting / Job Ad)
    joinUs: `
        <div class="tpl-join h-100 flex-col" style="background:var(--gj-neon); padding:40px; justify-content:center; align-items:center; text-align:center;">
            <div style="border:6px solid black; padding:40px; background:white; transform:rotate(-2deg); box-shadow:20px 20px 0 black;">
                <div style="font-family:var(--font-headline); font-size:40px; background:black; color:white; display:inline-block; padding:5px 20px;">WIR SUCHEN DICH</div>
                <h1 style="font-family:var(--font-headline); font-size:80px; margin:20px 0;" contenteditable>SOCIAL MEDIA<br>MANAGER*IN</h1>
                <ul style="text-align:left; font-size:35px; line-height:1.5; margin:30px 0;">
                    <li contenteditable>Du hast Bock auf Politik?</li>
                    <li contenteditable>Du bist kreativ?</li>
                    <li contenteditable>Du willst was ändern?</li>
                </ul>
                <div style="font-weight:bold; font-size:35px; border-top:2px solid black; padding-top:20px;" contenteditable>Melde dich bei uns!</div>
            </div>
        </div>
    `,

    // 104. FAQ ACCORDION (Wissensvermittlung)
    faq: `
        <div class="tpl-faq h-100 flex-col" style="background:white; padding:50px;">
            <h1 style="font-family:var(--font-headline); font-size:60px; margin-bottom:40px; color:var(--gj-dark);" contenteditable>HÄUFIGE FRAGEN</h1>
            
            <div style="border:2px solid black; border-radius:10px; margin-bottom:20px; overflow:hidden;">
                <div style="background:black; color:white; padding:20px; font-size:30px; font-weight:bold;" contenteditable>Warum seid ihr so radikal?</div>
                <div style="padding:20px; font-size:30px; color:#333;" contenteditable>Weil die Klimakrise radikal ist. Wir passen unsere Antworten nur der Realität an.</div>
            </div>
            
            <div style="border:2px solid black; border-radius:10px; margin-bottom:20px; overflow:hidden;">
                <div style="background:black; color:white; padding:20px; font-size:30px; font-weight:bold;" contenteditable>Kann ich mitmachen?</div>
                <div style="padding:20px; font-size:30px; color:#333;" contenteditable>Ja! Schreib uns einfach eine DM oder komm zum nächsten Plenum.</div>
            </div>
        </div>
    `,

    // 105. WARNING SIGN (Achtung Baustelle)
    warning: `
        <div class="tpl-warn h-100 flex-col" style="background:repeating-linear-gradient(45deg, #FFD700, #FFD700 20px, black 20px, black 40px); justify-content:center; align-items:center; padding:40px;">
            <div style="background:white; padding:50px; text-align:center; border:10px solid black; box-shadow:0 0 50px rgba(0,0,0,0.5);">
                <div style="font-size:100px; margin-bottom:20px;">🚧</div>
                <h1 style="font-family:var(--font-headline); font-size:70px; margin:0;" contenteditable>HIER ENTSTEHT<br>ZUKUNFT</h1>
                <p style="font-family:var(--font-body); font-size:40px; margin-top:30px;" contenteditable>Entschuldigen Sie den Lärm.<br>Wir bauen das System um.</p>
            </div>
        </div>
    `,

    // 106. PETITION PAPER (Unterschriften)
    petition: `
        <div class="tpl-pet h-100 flex-col" style="background:#e0e0e0; align-items:center; padding-top:60px;">
            <div style="background:white; width:80%; height:100%; box-shadow:0 0 20px rgba(0,0,0,0.1); padding:60px; position:relative;">
                <h1 style="font-family:'Times New Roman', serif; font-size:60px; text-align:center; text-decoration:underline;" contenteditable>PETITION</h1>
                <p style="font-size:35px; margin:40px 0; line-height:1.4;" contenteditable>Hiermit fordern wir den sofortigen Stopp der Bodenversiegelung in unserer Gemeinde.</p>
                
                <div style="border-bottom:2px solid black; margin-top:60px; padding-bottom:10px; font-family:'Permanent Marker', cursive; font-size:50px; color:blue;" contenteditable>Max Mustermann</div>
                <div style="border-bottom:2px solid black; margin-top:40px; padding-bottom:10px; font-family:'Permanent Marker', cursive; font-size:50px; color:black;" contenteditable>Lisa Müller</div>
                <div style="border-bottom:2px solid black; margin-top:40px; padding-bottom:10px; font-family:'Permanent Marker', cursive; font-size:50px; color:blue;" contenteditable>Dein Name hier!</div>
                
                <div style="position:absolute; top:20px; right:20px; border:4px solid red; color:red; padding:10px; font-weight:bold; transform:rotate(-15deg); font-size:30px;" contenteditable>WICHTIG</div>
            </div>
        </div>
    `,

    // 107. SMARTPHONE CHAT LIST (Übersicht)
    chatList: `
        <div class="tpl-clist h-100 flex-col" style="background:white; padding:0;">
            <div style="background:#eee; padding:30px; font-size:40px; font-weight:bold; border-bottom:1px solid #ccc;">Nachrichten</div>
            
            <div style="display:flex; padding:30px; border-bottom:1px solid #eee; align-items:center;">
                <div style="width:100px; height:100px; background:var(--gj-neon); border-radius:50%; margin-right:30px;"></div>
                <div style="flex:1;">
                    <div style="font-weight:bold; font-size:35px;">GJ Linz 🌻</div>
                    <div style="color:#666; font-size:30px;" contenteditable>Plenum heute 18 Uhr?</div>
                </div>
                <div style="font-size:25px; color:#aaa;">18:00</div>
            </div>
            
            <div style="display:flex; padding:30px; border-bottom:1px solid #eee; align-items:center; background:#f0faff;">
                <div style="width:100px; height:100px; background:red; border-radius:50%; margin-right:30px;"></div>
                <div style="flex:1;">
                    <div style="font-weight:bold; font-size:35px;">Regierung 🏛️</div>
                    <div style="color:#666; font-size:30px; font-weight:bold;" contenteditable>Wir müssen reden...</div>
                </div>
                <div style="background:var(--gj-neon); color:black; width:40px; height:40px; border-radius:50%; display:flex; justify-content:center; align-items:center; font-weight:bold;">1</div>
            </div>
            
            <div style="display:flex; padding:30px; border-bottom:1px solid #eee; align-items:center;">
                <div style="width:100px; height:100px; background:#ddd; border-radius:50%; margin-right:30px;"></div>
                <div style="flex:1;">
                    <div style="font-weight:bold; font-size:35px;">Zukunft ✨</div>
                    <div style="color:#666; font-size:30px;" contenteditable>Danke, dass du kämpfst!</div>
                </div>
                <div style="font-size:25px; color:#aaa;">Gestern</div>
            </div>
        </div>
    `,

    // 108. FLASHCARD (Definition Clean)
    flashcard: `
        <div class="tpl-flash h-100 flex-col" style="background:white; justify-content:center; align-items:center; padding:60px;">
            <div style="border:10px solid black; border-radius:40px; padding:60px; text-align:center; width:100%;">
                <div style="font-size:30px; color:#666; text-transform:uppercase; letter-spacing:2px; margin-bottom:40px;">Begriffserklärung</div>
                <h1 style="font-family:var(--font-headline); font-size:90px; margin:0;" contenteditable>LOBBYISMUS</h1>
                <div style="width:100%; height:4px; background:black; margin:40px 0;"></div>
                <p style="font-family:var(--font-body); font-size:45px; line-height:1.4;" contenteditable>
                    Wenn Konzerne der Politik Geld geben, damit Gesetze in ihrem Sinne gemacht werden. (Siehe: Autolobby)
                </p>
            </div>
        </div>
    `,
    
    // 109. CHECKLIST HANDWRITTEN (Notizblock)
    noteCheck: `
        <div class="tpl-note h-100 flex-col" style="background:#fdfd96; padding:60px; font-family:'Permanent Marker', cursive;">
            <div style="border-bottom:2px dashed #999; padding-bottom:20px; margin-bottom:40px;">
                <h1 style="font-size:70px; margin:0; color:#333;" contenteditable>To Do's 2025:</h1>
            </div>
            <div style="font-size:50px; line-height:2; color:#333;">
                <div>[x] <span contenteditable>Laut sein</span></div>
                <div>[x] <span contenteditable>Nerven</span></div>
                <div>[ ] <span contenteditable>Welt retten</span></div>
                <div>[ ] <span contenteditable>Pizza essen</span></div>
            </div>
            <div style="margin-top:auto; transform:rotate(-5deg); color:red; font-size:60px; border:4px solid red; padding:10px; display:inline-block;">WICHTIG!</div>
        </div>
    `,

    // 110. CHEQUE (Riesenscheck)
    cheque: `
        <div class="tpl-cheque h-100 flex-col" style="background:var(--gj-dark); justify-content:center; padding:20px;">
            <div style="background:#fcfcfc; border:2px solid #ccc; padding:40px; position:relative; background-image:radial-gradient(#eee 10%, transparent 10%); background-size:20px 20px;">
                <div style="position:absolute; top:20px; right:20px; font-weight:bold; font-size:30px; color:#aaa;">SCHECK</div>
                <div style="font-family:'Times New Roman', serif; font-size:40px; margin-bottom:20px;">Zahlen Sie an: <span style="border-bottom:1px solid black; padding:0 20px;" contenteditable>Die Reichen</span></div>
                <div style="font-family:'Times New Roman', serif; font-size:40px; margin-bottom:40px;">Den Betrag von: <span style="border-bottom:1px solid black; padding:0 20px;" contenteditable>Unsere Zukunft</span></div>
                
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div style="font-family:'Courier New', monospace; font-size:80px; background:#eef; padding:10px; border:1px solid black;" contenteditable>€ 0,00</div>
                    <div style="font-family:'Brush Script MT', cursive; font-size:60px; transform:rotate(-10deg);" contenteditable>Deine Regierung</div>
                </div>
            </div>
        </div>
    `,

    // --- V10 CREATIVE EVENT PACK (EXPERIMENTAL CI) ---

    // 111. THE GLITCH REVEAL (Digitaler Aktivismus/Party)
    evtGlitch: `
        <div class="tpl-glitch h-100 flex-col" style="background:black; position:relative; overflow:hidden; justify-content:center; align-items:center;">
            <div style="position:absolute; top:10%; left:-10%; width:120%; height:20px; background:var(--gj-neon); opacity:0.5; transform:skewX(-20deg);"></div>
            <div style="position:absolute; bottom:20%; left:-10%; width:120%; height:10px; background:white; opacity:0.3; transform:skewX(20deg);"></div>
            <div style="position:absolute; top:0; left:0; width:100%; height:100%; background:repeating-linear-gradient(transparent, transparent 2px, rgba(0,255,0,0.1) 3px); pointer-events:none;"></div>
            
            <h1 style="font-family:var(--font-headline); font-size:110px; color:white; text-shadow: -5px 0 var(--gj-neon), 5px 0 red; position:relative; z-index:2; margin:0; letter-spacing:-2px;" contenteditable>SYSTEM<br>CRASH<br>PARTY</h1>
            
            <div style="border:4px solid var(--gj-neon); background:black; color:var(--gj-neon); padding:20px 40px; font-family:'Courier New', monospace; font-size:35px; margin-top:60px; position:relative; z-index:2; box-shadow:10px 10px 0 white;">
                <span contenteditable>FR, 13.12. || 22:00 || CLUB</span>
            </div>
        </div>
    `,

    // 112. TORN STREET POSTER (Aktion/Demo - Rough Look)
    evtTorn: `
        <div class="tpl-torn h-100" style="background:var(--gj-dark); position:relative; overflow:hidden;">
            <div class="g-img-bg user-image-target" style="position:absolute; inset:0; opacity:0.4; background-image:url('https://images.unsplash.com/photo-1580196969807-cc6de06c05be'); filter:grayscale(100%) contrast(150%);"></div>
            
            <div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%) rotate(-2deg); width:85%; background:white; padding:60px; box-shadow:0 20px 50px rgba(0,0,0,0.5);">
                <div style="position:absolute; top:-20px; left:0; width:100%; height:20px; background:white; clip-path: polygon(0 100%, 5% 0, 10% 100%, 15% 10%, 20% 100%, 25% 5%, 30% 100%, 35% 15%, 40% 100%, 45% 0, 50% 100%, 55% 5%, 60% 100%, 65% 10%, 70% 100%, 75% 5%, 80% 100%, 85% 15%, 90% 100%, 95% 0, 100% 100%);"></div>
                
                <h2 style="font-family:var(--font-headline); font-size:50px; color:var(--gj-dark); margin-bottom:20px; background:var(--gj-neon); display:inline-block; padding:5px 15px;" contenteditable>MOBILISIERUNG</h2>
                <h1 style="font-family:var(--font-headline); font-size:90px; color:black; line-height:0.9; margin:20px 0;" contenteditable>STRASSE<br>STATT<br>STILLSTAND</h1>
                <p style="font-family:var(--font-body); font-size:35px; color:black; border-top:4px solid black; padding-top:30px; margin-top:30px; font-weight:bold;" contenteditable>Samstag, 14:00, Hauptplatz</p>
            </div>
        </div>
    `,

    // 113. THE INTERFACE HUD (Workshop/Strategie - Sci-Fi Vibe)
    evtHud: `
        <div class="tpl-hud h-100 flex-col" style="background:#0a0a0a; color:var(--gj-neon); padding:40px; font-family:'Courier New', monospace; position:relative;">
            <div style="position:absolute; inset:40px; border:2px solid rgba(146, 206, 37, 0.3); pointer-events:none;"></div>
            <div style="position:absolute; top:50%; left:40px; right:40px; height:2px; background:rgba(146, 206, 37, 0.3); pointer-events:none;"></div>
            <div style="position:absolute; left:50%; top:40px; bottom:40px; width:2px; background:rgba(146, 206, 37, 0.3); pointer-events:none;"></div>

            <div style="flex:1; display:flex; flex-direction:column; justify-content:center; z-index:2;">
                <div style="display:flex; align-items:center; margin-bottom:20px;">
                    <span style="font-size:40px; margin-right:20px;">[STATUS: PLANNING]</span>
                    <div style="width:20px; height:20px; background:var(--gj-neon); border-radius:50%; box-shadow:0 0 20px var(--gj-neon); animation:blink 1s infinite;"></div>
                </div>
                <h1 style="font-family:var(--font-headline); font-size:100px; margin:0; text-shadow:0 0 15px rgba(146, 206, 37, 0.7);" contenteditable>ZUKUNFTS<br>MISSION:<br>2025</h1>
            </div>
            
            <div style="display:flex; justify-content:space-between; z-index:2; background:rgba(146, 206, 37, 0.1); padding:20px; border:2px solid var(--gj-neon);">
                <div>
                    <div style="font-size:25px; opacity:0.7;">DATA_POINT_1 (ZEIT)</div>
                    <div style="font-size:40px; font-weight:bold;" contenteditable>18. OKT // 1900 HRS</div>
                </div>
                <div style="text-align:right;">
                    <div style="font-size:25px; opacity:0.7;">DATA_POINT_2 (ORT)</div>
                    <div style="font-size:40px; font-weight:bold;" contenteditable>BASECAMP LINZ</div>
                </div>
            </div>
        </div>
    `,

    // 114. THE RECEIPT (Abrechnung/Forderungen - Stark & Simpel)
    evtReceipt: `
        <div class="tpl-receipt2 h-100 flex-col" style="background:#ccc; padding:60px; align-items:center; justify-content:center;">
            <div style="background:white; width:650px; padding:40px; font-family:'Courier New', monospace; box-shadow:0 20px 40px rgba(0,0,0,0.1); position:relative;">
                <div style="text-align:center; border-bottom:2px dashed black; padding-bottom:20px; margin-bottom:30px;">
                    <h2 style="font-family:var(--font-headline); font-size:50px; margin:0;">DIE ABRECHNUNG</h2>
                    <p style="font-size:30px; margin:10px 0 0 0;">Grüne Jugend OÖ</p>
                </div>
                
                <div style="font-size:35px; line-height:1.6; margin-bottom:40px;">
                    <div style="display:flex; justify-content:space-between;"><span contenteditable>Klimaschutz:</span><span>NICHT GELIEFERT</span></div>
                    <div style="display:flex; justify-content:space-between;"><span contenteditable>Gerechte Löhne:</span><span>AUSSTEHEND</span></div>
                    <div style="display:flex; justify-content:space-between;"><span contenteditable>Zukunft:</span><span>UNBEZAHLBAR</span></div>
                </div>
                
                <div style="border-top:4px solid black; padding-top:30px; text-align:center;">
                    <div style="font-size:30px; font-weight:bold;">VERANSTALTUNG ZUR EINTREIBUNG:</div>
                    <h1 style="font-family:var(--font-headline); font-size:60px; margin:20px 0; color:var(--gj-dark);" contenteditable>MITTWOCH, 18:00<br>HAUPTPLATZ</h1>
                </div>

                <div style="position:absolute; bottom:-20px; left:0; width:100%; height:20px; background:white; clip-path: polygon(0 0, 5% 100%, 10% 0, 15% 100%, 20% 0, 25% 100%, 30% 0, 35% 100%, 40% 0, 45% 100%, 50% 0, 55% 100%, 60% 0, 65% 100%, 70% 0, 75% 100%, 80% 0, 85% 100%, 90% 0, 95% 100%, 100% 0);"></div>
            </div>
        </div>
    `,

    // 115. THE MEGAPHONE WAVE (Lauter Aufruf/Demo)
    evtMega: `
        <div class="tpl-mega h-100 flex-col" style="background:var(--gj-yellow); justify-content:center; align-items:center; position:relative; overflow:hidden;">
            <div style="position:absolute; top:50%; left:30%; width:800px; height:800px; border:20px solid black; border-radius:50%; transform:translate(-50%, -50%); opacity:0.1;"></div>
            <div style="position:absolute; top:50%; left:30%; width:1200px; height:1200px; border:20px solid black; border-radius:50%; transform:translate(-50%, -50%); opacity:0.1;"></div>
            
            <div style="font-size:200px; transform:rotate(-20deg); margin-bottom:-50px; position:relative; z-index:2;">📣</div>
            
            <div style="background:black; color:white; padding:50px; transform:rotate(-5deg); text-align:center; position:relative; z-index:2; border:10px solid white; box-shadow:20px 20px 0 var(--gj-dark);">
                <h1 style="font-family:var(--font-headline); font-size:100px; margin:0; line-height:0.9;" contenteditable>LAUT<br>WERDEN!</h1>
                <p style="font-family:var(--font-body); font-size:40px; margin-top:30px; background:var(--gj-neon); color:black; display:inline-block; padding:5px 20px;" contenteditable>Die Großdemo am Samstag.</p>
            </div>
        </div>
    `,

    // 116. PIXEL RETRO GAMING (Lockeres Event/Kennenlernen)
    evtPixel: `
        <div class="tpl-pixel h-100 flex-col" style="background:black; color:var(--gj-neon); padding:40px; font-family:'VT323', monospace; justify-content:center; align-items:center; border:10px solid var(--gj-neon);">
             <div style="font-size:50px; margin-bottom:20px;">*** NEW QUEST AVAILABLE ***</div>
             
             <div style="border:8px solid white; padding:40px; background:#222; text-align:center; width:90%; box-shadow:15px 15px 0 var(--gj-dark);">
                 <div style="font-size:150px; color:white;">👾</div>
                 <h1 style="font-size:100px; color:white; margin:20px 0; text-shadow:4px 4px 0 var(--gj-neon);" contenteditable>GAME NIGHT<br>& POLITIK</h1>
                 <div style="font-size:50px; color:var(--gj-yellow);">PRESS START TO JOIN</div>
             </div>
             
             <div style="display:flex; gap:40px; margin-top:40px; font-size:45px; color:white;">
                 <div style="border:4px solid var(--gj-neon); padding:10px 30px;" contenteditable>FR, 20:00</div>
                 <div style="border:4px solid var(--gj-neon); padding:10px 30px;" contenteditable>BÜRO LINZ</div>
             </div>
        </div>
    `,

    // 117. THE BLUEPRINT PLAN (Workshop/Inhaltlich)
    evtPrint: `
        <div class="tpl-print h-100 flex-col" style="background:var(--gj-dark); color:white; padding:60px; font-family:'Courier New', monospace; position:relative;">
            <div style="position:absolute; inset:0; background-image:linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px); background-size:50px 50px; opacity:0.1; pointer-events:none;"></div>
            
            <div style="border:4px dashed white; height:100%; padding:40px; display:flex; flex-direction:column;">
                <div style="display:flex; justify-content:space-between; border-bottom:4px solid white; padding-bottom:20px; align-items:center;">
                    <h2 style="font-family:var(--font-headline); font-size:50px; margin:0; color:var(--gj-neon);">PROJEKT: ZUKUNFT</h2>
                    <div style="border:2px solid white; padding:10px 20px; font-size:30px; transform:rotate(10deg);">GENEHMIGT ✅</div>
                </div>
                
                <div style="flex:1; display:flex; align-items:center; justify-content:center; text-align:center;">
                    <div>
                        <div style="font-size:40px; text-decoration:underline;">BAUPHASE 1:</div>
                        <h1 style="font-family:var(--font-headline); font-size:100px; margin:20px 0; line-height:1;" contenteditable>STRATEGIE<br>WORKSHOP</h1>
                         <p style="font-size:40px;" contenteditable>Wir schmieden den Plan für 2025.</p>
                    </div>
                </div>

                <div style="display:flex; gap:40px; border-top:4px solid white; padding-top:30px;">
                     <div style="flex:1;">
                        <div style="font-size:30px; opacity:0.7;">DATUM:</div>
                        <div style="font-size:45px; font-weight:bold; color:var(--gj-neon);" contenteditable>SA, 10. OKT</div>
                     </div>
                     <div style="flex:1;">
                        <div style="font-size:30px; opacity:0.7;">ORT:</div>
                        <div style="font-size:45px; font-weight:bold; color:var(--gj-neon);" contenteditable>WISSENSTURM</div>
                     </div>
                </div>
            </div>
        </div>
    `,

    // 118. WARNING TAPE STRIPES (Sehr Dringend/Aktion)
    evtWarnStripe: `
        <div class="tpl-warn-s h-100 flex-col" style="background:white; position:relative; overflow:hidden; justify-content:center;">
            <div style="position:absolute; inset:0; background:repeating-linear-gradient(-45deg, var(--gj-neon), var(--gj-neon) 50px, black 50px, black 100px); opacity:0.2;"></div>
            
            <div style="position:absolute; top:50px; left:-10%; width:120%; height:80px; background:repeating-linear-gradient(-45deg, var(--gj-yellow), var(--gj-yellow) 30px, black 30px, black 60px); transform:rotate(5deg); box-shadow:0 10px 20px rgba(0,0,0,0.3);"></div>
            <div style="position:absolute; bottom:50px; left:-10%; width:120%; height:80px; background:repeating-linear-gradient(-45deg, var(--gj-yellow), var(--gj-yellow) 30px, black 30px, black 60px); transform:rotate(-5deg); box-shadow:0 -10px 20px rgba(0,0,0,0.3);"></div>

            <div style="background:black; color:white; padding:60px; text-align:center; position:relative; z-index:2; transform:rotate(-2deg);">
                <h1 style="font-family:var(--font-headline); font-size:100px; color:var(--gj-yellow); margin:0; line-height:0.9; -webkit-text-stroke: 3px black;" contenteditable>ALARM<br>STUFE<br>GRÜN</h1>
                <p style="font-family:var(--font-body); font-size:45px; margin-top:30px; font-weight:bold;" contenteditable>Spontane Aktion gegen die Abholzung.</p>
                <div style="background:var(--gj-neon); color:black; font-family:var(--font-headline); font-size:50px; display:inline-block; padding:10px 40px; margin-top:40px;" contenteditable>HEUTE 17:00!</div>
            </div>
        </div>
    `,

    // 119. THE SPLIT CONFRONTATION (Gegenüberstellung/Wahlkampf)
    evtSplit2: `
        <div class="tpl-split2 h-100" style="display:flex;">
            <div style="flex:1; background:#555; position:relative; overflow:hidden;">
                <div class="g-img-bg user-image-target" style="position:absolute; inset:0; opacity:0.3; background-image:url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df'); filter:grayscale(100%);"></div>
                <div style="position:absolute; inset:0; display:flex; flex-direction:column; justify-content:center; padding:40px;">
                    <h2 style="font-family:var(--font-headline); font-size:60px; color:#aaa; margin:0;" contenteditable>GESTERN:</h2>
                    <h1 style="font-family:var(--font-headline); font-size:100px; color:white; margin:0; line-height:0.9;" contenteditable>BETON<br>& GRAU.</h1>
                </div>
            </div>
            <div style="flex:1; background:var(--gj-neon); color:black; display:flex; flex-direction:column; justify-content:center; padding:40px; position:relative;">
                <div style="position:absolute; top:0; left:-50px; width:100px; height:100%; background:var(--gj-neon); transform:skewX(-10deg);"></div>
                
                <div style="position:relative; z-index:2;">
                    <h2 style="font-family:var(--font-headline); font-size:60px; color:var(--gj-dark); margin:0;" contenteditable>MORGEN:</h2>
                    <h1 style="font-family:var(--font-headline); font-size:100px; color:black; margin:0; line-height:0.9;" contenteditable>LEBEN<br>& GRÜN.</h1>
                    
                    <div style="margin-top:60px; border:4px solid black; padding:20px; font-size:35px; font-weight:bold;">
                        <div contenteditable>Wahlauftakt Veranstaltung</div>
                        <div contenteditable>Fr, 19:00, OK Platz</div>
                    </div>
                </div>
            </div>
        </div>
    `,

    // 120. SHIPPING CRATE STENCIL (Logistik/Vorbereitung)
    evtCrate: `
        <div class="tpl-crate h-100 flex-col" style="background:#dcbba0; /* Karton Farbe */ position:relative;">
            <div style="position:absolute; inset:0; background-image:url('https://www.transparenttextures.com/patterns/cardboard-flat.png'); opacity:0.5; pointer-events:none;"></div>
            
            <div style="padding:60px; height:100%; display:flex; flex-direction:column; justify-content:center; align-items:center; position:relative; z-index:2;">
                <div style="border:10px solid rgba(0,0,0,0.7); padding:50px; transform:rotate(2deg); background:rgba(255,255,255,0.1); -webkit-mask-image: url('https://www.transparenttextures.com/patterns/grunge-wall.png'); /* Sprüh-Effekt Maske */">
                    <h2 style="font-family:'Permanent Marker', cursive; font-size:50px; color:rgba(0,0,0,0.7); margin:0;">HANDLE WITH CARE</h2>
                    
                    <h1 style="font-family:var(--font-headline); font-size:120px; color:var(--gj-dark); margin:20px 0; text-shadow: 3px 3px 0 var(--gj-neon);" contenteditable>MATERIAL<br>SCHLACHT</h1>
                    
                    <div style="display:flex; gap:30px; align-items:center; border-top:4px dashed rgba(0,0,0,0.7); padding-top:30px;">
                        <div style="font-size:80px;">📦</div>
                        <div>
                             <div style="font-family:var(--font-body); font-size:35px; font-weight:bold; color:black;" contenteditable>Wir packen Kisten für die Wahl.</div>
                             <div style="font-family:var(--font-body); font-size:40px; color:var(--gj-dark); margin-top:10px;" contenteditable>SA, 10:00 // LAGER</div>
                        </div>
                    </div>
                </div>
                 <div style="position:absolute; bottom:40px; right:40px; border:4px solid var(--gj-neon); color:var(--gj-neon); padding:10px; font-size:30px; font-weight:bold; transform:rotate(-15deg); background:var(--gj-dark);">PRIORITY: HIGH</div>
            </div>
        </div>
    `,

    // --- V11 CORPORATE EVENT PACK (CLASSIC CI) ---

    // 121. CLASSIC SPLIT (Bild Oben, Text Unten)
    evtClass1: `
        <div class="tpl-ev-c1 h-100 flex-col" style="background:white;">
            <div style="height:55%; position:relative;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1523580494863-6f3031224c94');"></div>
            </div>
            <div style="flex:1; padding:50px; display:flex; flex-direction:column; justify-content:center;">
                <div style="font-family:var(--font-body); font-size:35px; color:var(--gj-dark); font-weight:bold; margin-bottom:10px;" contenteditable>DISKUSSION</div>
                <h1 style="font-family:var(--font-headline); font-size:80px; line-height:0.95; color:black; margin:0 0 30px 0;" contenteditable>WIE WIR<br>WOHNEN WOLLEN</h1>
                <div style="border-left:6px solid var(--gj-neon); padding-left:30px;">
                    <div style="font-size:40px; font-weight:bold;" contenteditable>DO, 12.11. | 19:00</div>
                    <div style="font-size:35px; color:#666;" contenteditable>Wissensturm Linz</div>
                </div>
            </div>
        </div>
    `,

    // 122. CLASSIC INVERTED (Text Oben, Bild Unten)
    evtClass2: `
        <div class="tpl-ev-c2 h-100 flex-col" style="background:var(--gj-dark); color:white;">
            <div style="flex:1; padding:50px; display:flex; flex-direction:column; justify-content:center;">
                <h1 style="font-family:var(--font-headline); font-size:90px; line-height:0.9; margin:0 0 40px 0; color:var(--gj-neon);" contenteditable>SOMMER<br>FEST 2025</h1>
                <div style="display:flex; justify-content:space-between; align-items:center; border-top:2px solid white; padding-top:30px;">
                    <div style="font-size:40px; font-weight:bold;" contenteditable>15. JULI</div>
                    <div style="font-size:35px;" contenteditable>Donaupark</div>
                </div>
            </div>
            <div style="height:50%; position:relative;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9');"></div>
                <div style="position:absolute; top:-50px; left:0; width:100%; height:100px; background:var(--gj-dark); transform:skewY(-3deg);"></div>
            </div>
        </div>
    `,

    // 123. THE BOXED IMAGE (Rahmen Layout)
    evtBox: `
        <div class="tpl-ev-box h-100 flex-col" style="background:white; padding:40px; justify-content:center;">
            <div style="border:4px solid black; padding:10px; height:100%; display:flex; flex-direction:column;">
                <div style="height:60%; position:relative; margin-bottom:30px;">
                    <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1544531586-fde5298cdd40');"></div>
                    <div style="position:absolute; bottom:20px; left:20px; background:var(--gj-neon); color:black; padding:5px 20px; font-weight:bold; font-size:30px;" contenteditable>WORKSHOP</div>
                </div>
                <div style="padding:0 30px;">
                    <h1 style="font-family:var(--font-headline); font-size:70px; line-height:1; margin:0;" contenteditable>ACTIVISM<br>BOOTCAMP</h1>
                    <p style="font-family:var(--font-body); font-size:35px; margin-top:20px;" contenteditable>Lerne wie man Kampagnen plant.</p>
                </div>
                <div style="margin-top:auto; background:black; color:white; padding:20px; text-align:center; font-size:35px; font-weight:bold;" contenteditable>SAMSTAG • 10 UHR • BÜRO</div>
            </div>
        </div>
    `,

    // 124. FULL IMAGE OVERLAY (Text auf Bild)
    evtOverlay: `
        <div class="tpl-ev-ov h-100 flex-col" style="position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30');"></div>
            <div style="position:absolute; inset:0; background:linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 60%);"></div>
            
            <div style="position:absolute; bottom:0; left:0; width:100%; padding:50px;">
                <div style="background:var(--gj-neon); color:black; display:inline-block; padding:5px 20px; font-weight:bold; font-size:30px; margin-bottom:20px;" contenteditable>DEMO</div>
                <h1 style="font-family:var(--font-headline); font-size:90px; color:white; line-height:0.9; margin:0;" contenteditable>GEGEN<br>RECHTS</h1>
                <div style="margin-top:30px; border-top:2px solid white; padding-top:20px; color:white; font-size:40px; display:flex; justify-content:space-between;">
                    <span contenteditable>Hauptplatz</span>
                    <span contenteditable>Fr, 16:00</span>
                </div>
            </div>
        </div>
    `,

    // 125. SIDE BAR LEFT (Bild Rechts, Balken Links)
    evtSideL: `
        <div class="tpl-ev-sl h-100" style="display:flex;">
            <div style="width:30%; background:var(--gj-neon); color:black; padding:40px; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
                <div style="font-size:120px; font-weight:bold; line-height:0.8;" contenteditable>24</div>
                <div style="font-size:50px; font-weight:bold; margin-bottom:40px;" contenteditable>OKT</div>
                <div style="font-size:120px; font-weight:bold; line-height:0.8;" contenteditable>19</div>
                <div style="font-size:50px; font-weight:bold;" contenteditable>UHR</div>
                
                <div style="margin-top:auto; transform:rotate(-90deg); white-space:nowrap; font-size:40px; font-weight:bold;">GRÜNE JUGEND</div>
            </div>
            <div style="flex:1; position:relative;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1517048676732-d65bc937f952'); filter:grayscale(100%);"></div>
                <div style="position:absolute; bottom:40px; left:40px; background:white; padding:30px;">
                    <h1 style="font-family:var(--font-headline); font-size:60px; margin:0; color:black;" contenteditable>POLITIK &<br>PIZZA</h1>
                </div>
            </div>
        </div>
    `,

    // 126. SPEAKER CIRCLE (Für Gäste)
    evtSpeak: `
        <div class="tpl-ev-sp h-100 flex-col" style="background:#f0f0f0; padding:50px; align-items:center; text-align:center;">
            <div style="font-family:var(--font-body); font-size:35px; color:#666; margin-bottom:20px;" contenteditable>VERANSTALTUNG</div>
            <h1 style="font-family:var(--font-headline); font-size:70px; margin:0 0 50px 0; color:black;" contenteditable>FEMINISMUS<br>HEUTE</h1>
            
            <div style="width:500px; height:500px; border-radius:50%; border:10px solid var(--gj-neon); overflow:hidden; margin-bottom:40px;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2');"></div>
            </div>
            
            <div style="background:var(--gj-dark); color:white; padding:15px 40px; border-radius:50px;">
                <div style="font-size:40px; font-weight:bold;" contenteditable>MIT LENA SCHMIDT</div>
            </div>
            <div style="margin-top:30px; font-size:35px; font-weight:bold;" contenteditable>DO, 18.11. | Grand Café</div>
        </div>
    `,

    // 127. DIAGONAL SPLIT (Klassisch dynamisch)
    evtDiag2: `
        <div class="tpl-ev-d2 h-100" style="position:relative; background:white;">
            <div style="position:absolute; top:0; right:0; width:70%; height:100%; clip-path: polygon(40% 0, 100% 0, 100% 100%, 0% 100%);">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1523240795612-9a054b0db644');"></div>
            </div>
            
            <div style="position:absolute; top:0; left:0; width:60%; height:100%; padding:50px; display:flex; flex-direction:column; justify-content:center;">
                <div style="background:var(--gj-neon); display:inline-block; padding:10px 20px; font-weight:bold; font-size:30px; align-self:flex-start; margin-bottom:20px;" contenteditable>NEUMITGLIEDER</div>
                <h1 style="font-family:var(--font-headline); font-size:90px; line-height:0.9; margin:0;" contenteditable>KENNEN<br>LERN<br>TREFFEN</h1>
                <div style="margin-top:40px; font-size:40px;">
                    <div style="font-weight:bold;" contenteditable>MI, 20. OKT</div>
                    <div style="color:#666;" contenteditable>18:00 Uhr</div>
                </div>
            </div>
        </div>
    `,

    // 128. THE LIST (Mehrere Programmpunkte)
    evtProgr: `
        <div class="tpl-ev-list h-100 flex-col" style="background:var(--gj-white); padding:50px;">
            <div style="height:300px; margin-bottom:40px; overflow:hidden; border-radius:20px;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4');"></div>
            </div>
            
            <h1 style="font-family:var(--font-headline); font-size:60px; margin:0 0 30px 0;" contenteditable>PROGRAMM</h1>
            
            <div style="flex:1; display:flex; flex-direction:column; gap:20px;">
                <div style="display:flex; border-bottom:2px solid #ccc; padding-bottom:15px; align-items:center;">
                    <div style="font-weight:bold; font-size:40px; color:var(--gj-dark); width:140px;" contenteditable>14:00</div>
                    <div style="font-size:35px;" contenteditable>Start & Begrüßung</div>
                </div>
                <div style="display:flex; border-bottom:2px solid #ccc; padding-bottom:15px; align-items:center;">
                    <div style="font-weight:bold; font-size:40px; color:var(--gj-dark); width:140px;" contenteditable>15:30</div>
                    <div style="font-size:35px;" contenteditable>Workshop Phase 1</div>
                </div>
                <div style="display:flex; border-bottom:2px solid #ccc; padding-bottom:15px; align-items:center;">
                    <div style="font-weight:bold; font-size:40px; color:var(--gj-dark); width:140px;" contenteditable>18:00</div>
                    <div style="font-size:35px;" contenteditable>Ausklang & Drinks</div>
                </div>
            </div>
        </div>
    `,

    // 129. BOLD TYPO (Wenig Bild, Viel Text)
    evtBold: `
        <div class="tpl-ev-bold h-100 flex-col" style="background:var(--gj-neon); padding:40px; justify-content:center;">
            <div style="border:10px solid black; height:100%; padding:40px; display:flex; flex-direction:column; justify-content:center; position:relative; background:white;">
                <h1 style="font-family:var(--font-headline); font-size:110px; line-height:0.85; margin:0; text-transform:uppercase;" contenteditable>
                    KEIN<br>PLATZ<br>FÜR<br>NAZIS
                </h1>
                <div style="height:200px; margin-top:30px; background:black;">
                    <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1496307653780-42ee777d480d'); opacity:0.7;"></div>
                </div>
                <div style="margin-top:30px; display:flex; justify-content:space-between; align-items:center; font-size:40px; font-weight:bold;">
                    <span contenteditable>SA, 13.02.</span>
                    <span style="background:black; color:white; padding:5px 15px;" contenteditable>LINZ</span>
                </div>
            </div>
        </div>
    `,

    // 130. DARK CARD (Bild im Hintergrund, Karte vorne)
    evtCard: `
        <div class="tpl-ev-card h-100 flex-col" style="justify-content:center; align-items:center; position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085'); filter:blur(10px);"></div>
            
            <div style="position:absolute; width:80%; background:white; padding:60px; box-shadow:0 20px 50px rgba(0,0,0,0.5); text-align:center;">
                <div style="width:150px; height:150px; background:var(--gj-dark); margin:0 auto -75px auto; border-radius:50%; position:relative; top:-135px; display:flex; align-items:center; justify-content:center; border:10px solid white;">
                    <span style="font-size:60px;">☕</span>
                </div>
                
                <h1 style="font-family:var(--font-headline); font-size:70px; margin-top:-40px; margin-bottom:20px;" contenteditable>POLITISCHES<br>FRÜHSTÜCK</h1>
                <p style="font-family:var(--font-body); font-size:35px; color:#666;" contenteditable>
                    Diskutiere mit uns bei Kaffee und Croissants über die Zukunft.
                </p>
                <div style="margin-top:40px; font-weight:bold; font-size:40px; color:var(--gj-dark);" contenteditable>SO, 10:00 • CAFÉ CENTRAL</div>
            </div>
        </div>
    `,

    // --- V10 EXPERIMENTAL PACK (CREATIVE OVERLOAD) ---

    // 111. THE GLITCH PARTY (Digital & Laut)
    evtGlitch: `
        <div class="tpl-glitch h-100 flex-col" style="background:black; position:relative; overflow:hidden; justify-content:center; align-items:center;">
            <div style="position:absolute; inset:0; background:repeating-linear-gradient(transparent, transparent 2px, rgba(146, 206, 37, 0.1) 3px); pointer-events:none; z-index:0;"></div>
            <div style="position:absolute; top:20%; left:-20%; width:150%; height:50px; background:var(--gj-neon); transform:rotate(-5deg); opacity:0.5; mix-blend-mode:exclusion;"></div>
            <div style="position:absolute; bottom:30%; right:-20%; width:150%; height:20px; background:red; transform:rotate(5deg); opacity:0.5; mix-blend-mode:exclusion;"></div>
            
            <h1 style="font-family:var(--font-headline); font-size:130px; line-height:0.8; color:transparent; -webkit-text-stroke:3px white; position:relative; z-index:2; text-shadow:4px 4px 0 var(--gj-neon);" contenteditable>
                SYSTEM<br><span style="color:white; -webkit-text-stroke:0;">CRASH</span><br>PARTY
            </h1>
            
            <div style="margin-top:60px; border:4px solid var(--gj-neon); padding:20px; background:black; color:var(--gj-neon); font-family:'Courier New', monospace; font-size:35px; box-shadow:10px 10px 0 white; position:relative; z-index:2;">
                <span contenteditable>FR, 13.12. || 22:00 || CLUB</span>
            </div>
        </div>
    `,

    // 112. STREET ART TORN (Abriss-Optik)
    evtTorn: `
        <div class="tpl-torn h-100" style="background:var(--gj-dark); position:relative; display:flex; align-items:center; justify-content:center;">
            <div class="g-img-bg user-image-target" style="position:absolute; inset:0; opacity:0.6; filter:grayscale(100%) contrast(1.5); background-image:url('https://images.unsplash.com/photo-1555432384-2244907e5c1d');"></div>
            
            <div style="background:var(--gj-white); width:85%; padding:60px; transform:rotate(-2deg); position:relative; box-shadow:0 20px 50px rgba(0,0,0,0.5);">
                <div style="position:absolute; top:-20px; left:40%; width:150px; height:60px; background:rgba(255,255,255,0.4); transform:rotate(-5deg); border-left:2px solid rgba(255,255,255,0.6); box-shadow:0 2px 5px rgba(0,0,0,0.2);"></div>
                
                <h2 style="font-family:'Permanent Marker', cursive; font-size:50px; color:var(--gj-neon); background:black; display:inline-block; padding:5px 20px; transform:rotate(-3deg);" contenteditable>MOBILISIERUNG!</h2>
                
                <h1 style="font-family:var(--font-headline); font-size:90px; line-height:0.9; color:black; margin:30px 0;" contenteditable>STRASSE<br>STATT<br>STILLSTAND</h1>
                
                <div style="border-top:5px solid black; margin-top:30px; padding-top:20px; font-weight:bold; font-size:40px;" contenteditable>
                    SAMSTAG, 14:00<br>HAUPTPLATZ LINZ
                </div>
            </div>
        </div>
    `,

    // 113. CYBER HUD (Sci-Fi / Planung)
    evtHud: `
        <div class="tpl-hud h-100 flex-col" style="background:#050505; color:var(--gj-neon); padding:50px; font-family:'Courier New', monospace; justify-content:space-between; border:2px solid var(--gj-neon);">
            <div style="position:absolute; top:50%; left:0; width:100%; height:1px; background:var(--gj-neon); opacity:0.3;"></div>
            <div style="position:absolute; left:50%; top:0; height:100%; width:1px; background:var(--gj-neon); opacity:0.3;"></div>
            
            <div style="display:flex; justify-content:space-between; font-size:25px; opacity:0.8;">
                <span>// MISSION_PROTOCOL_V1</span>
                <span>[ONLINE]</span>
            </div>

            <div style="position:relative; z-index:2; text-align:center;">
                <div style="border:2px solid var(--gj-neon); display:inline-block; padding:10px 40px; border-radius:50px; margin-bottom:20px; font-weight:bold; font-size:30px; background:rgba(146, 206, 37, 0.1);">STATUS: PLANNING</div>
                <h1 style="font-family:var(--font-headline); font-size:100px; margin:0; text-shadow:0 0 20px var(--gj-neon);" contenteditable>ZUKUNFT<br>2025</h1>
            </div>

            <div style="display:flex; justify-content:space-between; background:var(--gj-dark); padding:20px; border:1px solid var(--gj-neon);">
                <div>
                    <div style="font-size:20px; color:#aaa;">TARGET_DATE</div>
                    <div style="font-size:40px; font-weight:bold; color:white;" contenteditable>18. OKT</div>
                </div>
                <div style="text-align:right;">
                    <div style="font-size:20px; color:#aaa;">LOCATION_ID</div>
                    <div style="font-size:40px; font-weight:bold; color:white;" contenteditable>BASECAMP</div>
                </div>
            </div>
        </div>
    `,

    // 114. THE RECEIPT (Brutal / Abrechnung)
    evtReceipt: `
        <div class="tpl-receipt-brut h-100 flex-col" style="background:var(--gj-lilac); padding:60px; align-items:center; justify-content:center;">
            <div style="background:white; width:100%; max-width:650px; padding:40px; font-family:'Space Grotesk', monospace; position:relative; filter:drop-shadow(10px 10px 0 black);">
                
                <div style="position:absolute; top:-10px; left:0; width:100%; height:10px; background:linear-gradient(45deg, transparent 33.333%, white 33.333%, white 66.667%, transparent 66.667%), linear-gradient(-45deg, transparent 33.333%, white 33.333%, white 66.667%, transparent 66.667%); background-size: 20px 40px;"></div>
                <div style="position:absolute; bottom:-10px; left:0; width:100%; height:10px; background:linear-gradient(45deg, transparent 33.333%, white 33.333%, white 66.667%, transparent 66.667%), linear-gradient(-45deg, transparent 33.333%, white 33.333%, white 66.667%, transparent 66.667%); background-size: 20px 40px;"></div>

                <div style="text-align:center; border-bottom:4px dashed black; padding-bottom:20px; margin-bottom:30px;">
                    <h2 style="font-family:var(--font-headline); font-size:50px; margin:0;">DIE ABRECHNUNG</h2>
                    <p style="font-size:25px; margin-top:5px;">Grüne Jugend OÖ</p>
                </div>

                <div style="font-size:32px; font-weight:bold; line-height:1.8;">
                    <div style="display:flex; justify-content:space-between;"><span contenteditable>Klimaschutz</span><span style="color:red;">FEHLT</span></div>
                    <div style="display:flex; justify-content:space-between;"><span contenteditable>Gerechte Löhne</span><span style="color:red;">FEHLT</span></div>
                    <div style="display:flex; justify-content:space-between;"><span contenteditable>Unsere Wut</span><span style="background:black; color:white; padding:0 5px;">100%</span></div>
                </div>

                <div style="margin-top:40px; text-align:center; border-top:4px solid black; padding-top:20px;">
                    <div style="font-size:30px;">WIR HOLEN ES UNS:</div>
                    <h1 style="font-family:var(--font-headline); font-size:60px; margin:10px 0; color:var(--gj-dark);" contenteditable>MITTWOCH<br>18:00</h1>
                    <div contenteditable>HAUPTPLATZ</div>
                </div>
            </div>
        </div>
    `,

    // 115. MEGAPHONE BLAST (Laut & Gelb)
    evtMega: `
        <div class="tpl-mega h-100 flex-col" style="background:var(--gj-yellow); overflow:hidden; position:relative; align-items:center; justify-content:center;">
            <div style="position:absolute; width:1000px; height:1000px; border:50px solid black; border-radius:50%; opacity:0.1; animation:pulse 2s infinite;"></div>
            <div style="position:absolute; width:700px; height:700px; border:50px solid black; border-radius:50%; opacity:0.1;"></div>
            
            <div style="font-size:250px; transform:rotate(-15deg); z-index:2; filter:drop-shadow(10px 10px 0 rgba(0,0,0,0.2));">📣</div>
            
            <div style="background:black; color:white; padding:50px; transform:rotate(-3deg); text-align:center; z-index:2; box-shadow:20px 20px 0 var(--gj-neon); border:5px solid white; max-width:90%;">
                <h1 style="font-family:var(--font-headline); font-size:100px; margin:0; line-height:0.9;" contenteditable>LAUT<br>WERDEN!</h1>
                <div style="background:var(--gj-neon); color:black; font-family:var(--font-body); font-size:35px; font-weight:bold; margin-top:20px; padding:10px;" contenteditable>GROSSDEMO AM SAMSTAG</div>
            </div>
        </div>
    `,

    // 116. PIXEL QUEST (Retro Game / Community)
    evtPixel: `
        <div class="tpl-pixel h-100 flex-col" style="background:#222; font-family:'VT323', monospace; color:white; padding:40px; align-items:center; border:20px solid var(--gj-neon);">
            <div style="width:100%; display:flex; justify-content:space-between; font-size:40px; color:var(--gj-neon);">
                <span>SCORE: 0</span>
                <span>LIVES: ❤️❤️❤️</span>
            </div>
            
            <div style="flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
                <div style="font-size:150px; text-shadow:5px 5px 0 blue;">👾</div>
                <h1 style="font-family:'VT323', monospace; font-size:110px; line-height:0.8; margin:20px 0; color:var(--gj-yellow);" contenteditable>GAME NIGHT<br>& POLITIK</h1>
                <div style="animation:blink 1s infinite; font-size:50px; color:var(--gj-neon); margin-top:20px;">PRESS START TO JOIN</div>
            </div>

            <div style="background:white; color:black; width:100%; padding:20px; font-size:40px; text-align:center; border:4px solid white;" contenteditable>
                FR, 20:00 || BÜRO LINZ
            </div>
        </div>
    `,

    // 117. THE BLUEPRINT (Plan / Workshop)
    evtPrint: `
        <div class="tpl-print h-100 flex-col" style="background:#003366; color:white; padding:50px; position:relative; font-family:'Courier New', monospace;">
            <div style="position:absolute; inset:0; background-image:linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px); background-size:50px 50px;"></div>
            
            <div style="border:6px solid white; height:100%; padding:30px; display:flex; flex-direction:column; position:relative; z-index:2;">
                <div style="border-bottom:4px solid white; padding-bottom:20px; display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-size:30px; font-weight:bold;">PROJEKT: ZUKUNFT</span>
                    <span style="border:2px solid var(--gj-neon); color:var(--gj-neon); padding:5px 15px; font-weight:bold; transform:rotate(-5deg);">GENEHMIGT</span>
                </div>
                
                <div style="flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
                    <div style="font-size:40px; text-decoration:underline;">BAUPHASE 1</div>
                    <h1 style="font-family:var(--font-headline); font-size:90px; margin:30px 0; line-height:1;" contenteditable>STRATEGIE<br>WORKSHOP</h1>
                    <p style="font-size:35px; max-width:80%;" contenteditable>Wir schmieden den Plan für 2025.</p>
                </div>
                
                <div style="display:flex; border-top:4px solid white; padding-top:20px;">
                    <div style="flex:1; border-right:4px solid white;">
                        <div style="font-size:25px; opacity:0.7;">DATUM</div>
                        <div style="font-size:40px; font-weight:bold;" contenteditable>10. OKT</div>
                    </div>
                    <div style="flex:1; padding-left:30px;">
                        <div style="font-size:25px; opacity:0.7;">ORT</div>
                        <div style="font-size:40px; font-weight:bold;" contenteditable>WISSENSTURM</div>
                    </div>
                </div>
            </div>
        </div>
    `,

    // 118. HAZARD STRIPES (Aktion / Warnung)
    evtWarn: `
        <div class="tpl-warn h-100 flex-col" style="background:white; justify-content:center; align-items:center; overflow:hidden;">
            <div style="position:absolute; top:-50%; left:-50%; width:200%; height:200%; background:repeating-linear-gradient(45deg, var(--gj-yellow), var(--gj-yellow) 50px, black 50px, black 100px); opacity:0.1; z-index:0;"></div>
            
            <div style="background:var(--gj-neon); width:120%; padding:20px; transform:rotate(5deg); box-shadow:0 10px 20px rgba(0,0,0,0.3); text-align:center; position:absolute; top:150px;">
                <span style="font-family:var(--font-headline); font-size:40px; color:black;">ACHTUNG +++ ACHTUNG +++ ACHTUNG</span>
            </div>

            <div style="background:black; color:white; padding:60px; transform:rotate(-2deg); position:relative; z-index:2; text-align:center; border:5px solid white; box-shadow:20px 20px 0 var(--gj-yellow);">
                <h1 style="font-family:var(--font-headline); font-size:100px; margin:0; color:var(--gj-yellow); -webkit-text-stroke:2px black;" contenteditable>ALARM<br>STUFE<br>ROT</h1>
                <p style="font-size:40px; margin-top:30px;" contenteditable>Spontane Aktion gegen Bodenfraß.</p>
                <div style="background:white; color:black; font-family:var(--font-headline); font-size:40px; display:inline-block; padding:10px 30px; margin-top:30px;" contenteditable>HEUTE 17:00!</div>
            </div>
        </div>
    `,

    // 119. SPLIT CLASH (Alt vs Neu)
    evtSplit2: `
        <div class="tpl-split2 h-100" style="display:flex;">
            <div style="flex:1; background:#444; position:relative; overflow:hidden; display:flex; align-items:center; justify-content:center;">
                <div class="g-img-bg user-image-target" style="position:absolute; inset:0; opacity:0.3; filter:grayscale(100%); background-image:url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab');"></div>
                <h1 style="font-family:var(--font-headline); font-size:100px; color:gray; opacity:0.5; transform:rotate(-90deg);">GESTERN</h1>
            </div>
            
            <div style="flex:1; background:var(--gj-neon); padding:40px; display:flex; flex-direction:column; justify-content:center; position:relative; z-index:2;">
                <div style="position:absolute; top:0; left:-100px; width:200px; height:100%; background:var(--gj-neon); transform:skewX(-10deg);"></div>
                
                <div style="position:relative; z-index:3;">
                    <div style="font-family:var(--font-headline); font-size:40px; color:var(--gj-dark); margin-bottom:10px;">VISION:</div>
                    <h1 style="font-family:var(--font-headline); font-size:100px; color:black; line-height:0.9; margin:0;" contenteditable>LEBEN<br>& GRÜN.</h1>
                    
                    <div style="margin-top:60px; border:4px solid black; padding:20px; font-size:35px; font-weight:bold; background:rgba(255,255,255,0.3);">
                        <div contenteditable>WAHLAUFTAKT</div>
                        <div contenteditable>FR, 19:00, OK PLATZ</div>
                    </div>
                </div>
            </div>
        </div>
    `,

    // 120. STENCIL BOX (Logistik / Machen)
    evtCrate: `
        <div class="tpl-crate h-100 flex-col" style="background:#dcbba0; position:relative; justify-content:center; align-items:center;">
            <div style="position:absolute; inset:0; opacity:0.1; background-image:repeating-linear-gradient(0deg, transparent, transparent 10px, #8b5a2b 10px, #8b5a2b 11px);"></div>
            
            <div style="border:10px solid rgba(0,0,0,0.6); padding:60px; transform:rotate(1deg); background:rgba(255,255,255,0.1);">
                <div style="font-family:'Permanent Marker', cursive; font-size:40px; color:rgba(0,0,0,0.6); margin-bottom:10px;">HANDLE WITH CARE</div>
                
                <h1 style="font-family:var(--font-headline); font-size:110px; color:var(--gj-dark); margin:0; text-shadow:4px 4px 0 var(--gj-neon);" contenteditable>MATERIAL<br>SCHLACHT</h1>
                
                <div style="display:flex; align-items:center; margin-top:40px; border-top:4px dashed rgba(0,0,0,0.6); padding-top:30px;">
                    <span style="font-size:80px; margin-right:30px;">📦</span>
                    <div>
                        <div style="font-size:35px; font-weight:bold;" contenteditable>WIR PACKEN AN.</div>
                        <div style="font-size:35px;" contenteditable>SA, 10:00 // LAGER</div>
                    </div>
                </div>
            </div>
            
            <div style="position:absolute; bottom:50px; right:50px; border:5px solid red; color:red; padding:10px 20px; font-size:40px; font-weight:bold; transform:rotate(-15deg); border-radius:10px; background:rgba(255,255,255,0.8);" contenteditable>PRIORITY</div>
        </div>
    `,

    // --- V12 SPECIAL: BAKING & COMMUNITY ---

    // 131. THE POLIT-BAKERY (Rezept-Optik)
    evtBake1: `
        <div class="tpl-bake1 h-100 flex-col" style="background:#fdf6e3; padding:50px; color:#333; font-family:'Courier New', monospace;">
            <div style="border:4px solid var(--gj-dark); height:100%; padding:40px; position:relative;">
                <div style="display:flex; justify-content:space-between; border-bottom:2px dashed var(--gj-dark); padding-bottom:20px; align-items:center;">
                    <div style="background:var(--gj-neon); color:black; padding:5px 15px; font-family:var(--font-headline); font-size:30px;">COMMUNITY</div>
                    <div style="font-size:30px; font-weight:bold;">RECIPE #01</div>
                </div>

                <h1 style="font-family:var(--font-headline); font-size:90px; color:var(--gj-dark); margin:30px 0; line-height:0.9;" contenteditable>POLITIK &<br>PLÄTZCHEN</h1>

                <div style="margin:40px 0; font-size:35px; line-height:1.6;">
                    <div style="font-weight:bold; text-decoration:underline; margin-bottom:10px;">ZUTATEN:</div>
                    <div style="display:flex; align-items:center;"><input type="checkbox" checked style="width:30px; height:30px; margin-right:20px;"> <span contenteditable>500g Gute Laune</span></div>
                    <div style="display:flex; align-items:center;"><input type="checkbox" checked style="width:30px; height:30px; margin-right:20px;"> <span contenteditable>1kg Diskussionen</span></div>
                    <div style="display:flex; align-items:center;"><input type="checkbox" checked style="width:30px; height:30px; margin-right:20px;"> <span contenteditable>1 Prise Zimt</span></div>
                    <div style="display:flex; align-items:center;"><input type="checkbox" checked style="width:30px; height:30px; margin-right:20px;"> <span contenteditable>Du & Deine Freunde</span></div>
                </div>

                <div style="margin-top:auto; background:var(--gj-dark); color:white; padding:20px; text-align:center;">
                    <div style="font-family:var(--font-headline); font-size:40px;" contenteditable>DO, 15. DEZ // 18:00</div>
                    <div style="font-size:30px; margin-top:5px;" contenteditable>In der Küche, Landstraße 12</div>
                </div>
            </div>
        </div>
    `,

    // 132. WARM & COZY (Bild Fokus, Gelb)
    evtBake2: `
        <div class="tpl-bake2 h-100 flex-col" style="background:var(--gj-yellow);">
            <div style="height:55%; position:relative; margin:30px 30px 0 30px; border:4px solid black; background:white;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1517433246473-b7b252b47561?q=80&w=1000&auto=format&fit=crop');"></div>
                
                <div style="position:absolute; bottom:-30px; right:-20px; background:white; border:4px solid black; padding:15px 30px; transform:rotate(-5deg); font-family:'Permanent Marker', cursive; font-size:40px; color:red;" contenteditable>
                    Yummy!
                </div>
            </div>
            
            <div style="flex:1; padding:40px; display:flex; flex-direction:column; justify-content:center; text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:80px; line-height:0.95; color:black; margin:0 0 20px 0;" contenteditable>GEMEINSAMES<br>BACKEN</h1>
                <p style="font-family:var(--font-body); font-size:35px; line-height:1.3;" contenteditable>
                    Komm vorbei, wir machen den Ofen an und reden über das Jahr.
                </p>
                <div style="margin-top:30px; font-weight:bold; font-size:40px; border-top:4px solid black; padding-top:20px;" contenteditable>
                    DIENSTAG, 17:00
                </div>
            </div>
        </div>
    `,

    // 133. WINTER VIBES (Lila/Cool)
    evtBake3: `
        <div class="tpl-bake3 h-100 flex-col" style="background:var(--gj-lilac); padding:50px; justify-content:center;">
            <div style="background:white; border-radius:300px 300px 20px 20px; overflow:hidden; padding:20px 20px 60px 20px; text-align:center; box-shadow:0 20px 0 rgba(0,0,0,0.2);">
                <div style="width:100%; height:500px; border-radius:300px 300px 20px 20px; overflow:hidden; margin-bottom:40px; position:relative;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1605292356183-a77d0a9c9d1d?q=80&w=1000');"></div>
                </div>
                
                <h2 style="font-family:var(--font-body); font-weight:bold; color:var(--gj-lilac); font-size:30px; margin-bottom:10px; text-transform:uppercase;" contenteditable>YEAR ENDING</h2>
                <h1 style="font-family:var(--font-headline); font-size:80px; line-height:0.9; color:black; margin:0;" contenteditable>KEKSE,<br>PUNSCH &<br>POLITIK</h1>
                
                <div style="margin-top:40px; display:inline-block; background:var(--gj-neon); color:var(--gj-dark); padding:10px 40px; border-radius:50px; font-size:35px; font-weight:bold;" contenteditable>
                    18.12. | 18:00 UHR
                </div>
            </div>
        </div>
    `,

    bakeEvent: `
        <div class="tpl-bake flex-col h-100" style="background:var(--gj-white);">
            <div style="padding: 30px 40px; border-bottom: 3px solid var(--gj-dark);">
                <h3 style="font-family:'Gotham', sans-serif; font-weight:900; font-size:35px; color:var(--gj-dark); margin:0; text-transform:uppercase;" contenteditable>
                    BACKEN & DISKUTIEREN
                </h3>
            </div>
            
            <div style="background:var(--gj-neon); padding: 40px; border-bottom: 3px solid var(--gj-dark);">
                <h1 style="font-family:'Cy Grotesk Wide', sans-serif; font-size:110px; line-height:0.85; color:var(--gj-dark); margin:0; text-transform:uppercase;" contenteditable>
                    KEKSE,<br>KREUZ UND<br>KOPFTUCH
                </h1>
            </div>
            
            <div style="flex:1; position:relative; overflow:hidden;">
                <img src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?q=80&w=1000&auto=format&fit=crop" class="g-img-tag user-image-target" style="width:100%; height:100%; object-fit:cover;">
            </div>
            
            <div style="padding: 40px; background:var(--gj-white); border-top: 3px solid var(--gj-dark);">
                <h2 style="font-family:'Cy Grotesk Wide', sans-serif; font-size:65px; margin:0 0 10px 0; color:var(--gj-dark);" contenteditable>
                    5. DEZEMBER, 17:00
                </h2>
                <p style="font-family:'Gotham', sans-serif; font-size:40px; margin:0; color:var(--gj-dark);" contenteditable>
                    Linz, Landgutstraße 17
                </p>
            </div>
        </div>
    `,

    // --- V14 WORLD NEWS RECAP PACK ---

    // 139. RECAP COVER (Bold & Clean)
    newsWCover: `
        <div class="tpl-nwc h-100 flex-col" style="background:var(--gj-dark); color:white; padding:50px; justify-content:center;">
            <div style="border-bottom:4px solid var(--gj-neon); padding-bottom:30px; margin-bottom:40px;">
                <span style="background:var(--gj-neon); color:black; padding:5px 15px; font-weight:bold; font-size:30px;">UPDATE</span>
                <span style="font-size:30px; margin-left:20px; color:#ccc;" contenteditable>KW 42 • 14.-20. OKT</span>
            </div>
            <h1 style="font-family:var(--font-headline); font-size:110px; line-height:0.9; margin:0;" contenteditable>WAS<br>DIESE WOCHE<br>WICHTIG WAR.</h1>
            <div style="margin-top:auto; display:flex; gap:20px;">
                <div style="width:100px; height:100px; background:#333; border-radius:50%; overflow:hidden;"><div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1526304640152-d4619684e484');"></div></div>
                <div style="width:100px; height:100px; background:#333; border-radius:50%; overflow:hidden;"><div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1541872703-74c5963631df');"></div></div>
                <div style="width:100px; height:100px; background:#333; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:40px;">→</div>
            </div>
        </div>
    `,

    // 140. THE BIG THREE (3 Top News Kacheln)
    newsWTop3: `
        <div class="tpl-nwt3 h-100 flex-col" style="background:#f4f4f4; padding:40px;">
            <h2 style="font-family:var(--font-headline); font-size:50px; margin:0 0 30px 0; color:black;">DIE THEMEN</h2>
            
            <div style="flex:1; display:grid; grid-template-rows:1fr 1fr 1fr; gap:20px;">
                <div style="background:white; padding:20px; border-radius:15px; display:flex; align-items:center; box-shadow:0 5px 10px rgba(0,0,0,0.05);">
                    <div style="width:120px; height:120px; background:#eee; border-radius:10px; margin-right:20px; overflow:hidden;">
                         <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1623861358913-c2898b3c9902');"></div>
                    </div>
                    <div style="flex:1;">
                        <div style="font-size:25px; color:var(--gj-dark); font-weight:bold; text-transform:uppercase;" contenteditable>KLIMA</div>
                        <div style="font-family:var(--font-headline); font-size:40px; line-height:1;" contenteditable>Hitzerekorde im Oktober</div>
                    </div>
                </div>
                <div style="background:white; padding:20px; border-radius:15px; display:flex; align-items:center; box-shadow:0 5px 10px rgba(0,0,0,0.05);">
                    <div style="width:120px; height:120px; background:#eee; border-radius:10px; margin-right:20px; overflow:hidden;">
                         <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1555848960-8c3fd4eff5f4');"></div>
                    </div>
                    <div style="flex:1;">
                        <div style="font-size:25px; color:var(--gj-dark); font-weight:bold; text-transform:uppercase;" contenteditable>POLITIK</div>
                        <div style="font-family:var(--font-headline); font-size:40px; line-height:1;" contenteditable>Neues Gesetz beschlossen</div>
                    </div>
                </div>
                <div style="background:white; padding:20px; border-radius:15px; display:flex; align-items:center; box-shadow:0 5px 10px rgba(0,0,0,0.05);">
                    <div style="width:120px; height:120px; background:#eee; border-radius:10px; margin-right:20px; overflow:hidden;">
                         <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7');"></div>
                    </div>
                    <div style="flex:1;">
                        <div style="font-size:25px; color:var(--gj-dark); font-weight:bold; text-transform:uppercase;" contenteditable>SOZIALES</div>
                        <div style="font-family:var(--font-headline); font-size:40px; line-height:1;" contenteditable>Mieten steigen weiter</div>
                    </div>
                </div>
            </div>
        </div>
    `,

    // 141. WORLD MAP (Wo ist was passiert?)
    newsWMap: `
        <div class="tpl-nwm h-100 flex-col" style="background:#001f3f; color:white; padding:40px; align-items:center;">
            <h2 style="font-family:var(--font-headline); font-size:50px; width:100%; border-bottom:1px solid #444; padding-bottom:20px;">GLOBAL VIEW</h2>
            
            <div style="flex:1; width:100%; position:relative; background-image:url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg'); background-size:contain; background-repeat:no-repeat; background-position:center; filter:invert(1) opacity(0.3);">
                <div class="draggable" style="position:absolute; top:30%; left:20%; display:flex; align-items:center;">
                    <div style="font-size:50px; color:var(--gj-neon);">📍</div>
                    <div style="background:white; color:black; padding:5px 10px; font-weight:bold; font-size:25px; border-radius:5px;" contenteditable>USA: Wahlen</div>
                </div>
                <div class="draggable" style="position:absolute; top:40%; left:55%; display:flex; align-items:center;">
                    <div style="font-size:50px; color:red;">📍</div>
                    <div style="background:white; color:black; padding:5px 10px; font-weight:bold; font-size:25px; border-radius:5px;" contenteditable>Krise im Nahen Osten</div>
                </div>
            </div>
            
            <div style="width:100%; background:rgba(255,255,255,0.1); padding:20px; border-radius:10px;">
                <p style="font-size:30px; margin:0;" contenteditable>Die Welt schaut aktuell besonders auf zwei Regionen...</p>
            </div>
        </div>
    `,

    // 142. GOOD NEWS ONLY (Positive Vibes)
    newsWGood: `
        <div class="tpl-nwg h-100 flex-col" style="background:var(--gj-white); padding:50px; justify-content:center; align-items:center; text-align:center;">
            <div style="width:180px; height:180px; background:var(--gj-neon); border-radius:50%; display:flex; justify-content:center; align-items:center; font-size:80px; margin-bottom:40px; border:6px solid black;">🌻</div>
            
            <div style="font-family:var(--font-headline); font-size:40px; background:black; color:white; padding:5px 20px; display:inline-block; transform:rotate(-3deg);">GOOD NEWS</div>
            
            <h1 style="font-family:var(--font-headline); font-size:70px; margin:30px 0; color:var(--gj-dark);" contenteditable>FRANKREICH VERBIETET<br>KURZSTRECKENFLÜGE</h1>
            
            <p style="font-family:var(--font-body); font-size:40px; line-height:1.4; color:#555;" contenteditable>
                Ein riesiger Schritt für den Klimaschutz. Züge statt Flugzeuge sind die Zukunft.
            </p>
        </div>
    `,

    // 143. THE NUMBER (Statistik der Woche)
    newsWStat: `
        <div class="tpl-nws h-100 flex-col" style="background:var(--gj-dark); color:white; justify-content:center; align-items:center; padding:40px; text-align:center;">
            <div style="font-family:var(--font-body); font-size:30px; text-transform:uppercase; letter-spacing:4px; margin-bottom:20px;">Zahl der Woche</div>
            
            <h1 style="font-family:var(--font-headline); font-size:280px; color:var(--gj-neon); line-height:1; margin:0;" contenteditable>42%</h1>
            
            <h2 style="font-family:var(--font-headline); font-size:60px; margin:20px 0;" contenteditable>WENIGER CO2</h2>
            
            <div style="width:100px; height:4px; background:white; margin:30px auto;"></div>
            
            <p style="font-family:var(--font-body); font-size:35px; max-width:80%;" contenteditable>
                So viel hat der Ausbau der Erneuerbaren in diesem Sektor bereits eingespart.
            </p>
        </div>
    `,

    // 144. QUOTE OF THE WEEK (Politiker Zitat)
    newsWQuote: `
        <div class="tpl-nwq h-100 flex-col" style="background:white; padding:0;">
            <div style="height:50%; position:relative;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2');"></div>
                <div style="position:absolute; inset:0; background:linear-gradient(to top, black, transparent);"></div>
                <div style="position:absolute; bottom:30px; left:30px; font-size:35px; font-weight:bold; color:white; border-bottom:4px solid var(--gj-neon); padding-bottom:5px;" contenteditable>GRETA THUNBERG</div>
            </div>
            <div style="flex:1; padding:50px; display:flex; flex-direction:column; justify-content:center;">
                <div style="font-size:100px; line-height:0.5; color:var(--gj-neon); font-family:var(--font-headline);">“</div>
                <p style="font-family:var(--font-headline); font-size:55px; line-height:1.1; margin:20px 0;" contenteditable>
                    WIR KÖNNEN DIE WELT NICHT MIT DEN METHODEN RETTEN, DIE SIE ZERSTÖRT HABEN.
                </p>
            </div>
        </div>
    `,

    // 145. THE FAIL / ABSURD (Kopfschütteln)
    newsWFail: `
        <div class="tpl-nwf h-100 flex-col" style="background:#ddd; padding:40px; justify-content:center; align-items:center; text-align:center;">
            <div style="background:white; padding:50px; border:2px solid #ccc; box-shadow:0 10px 30px rgba(0,0,0,0.1); width:100%;">
                <div style="font-size:100px; margin-bottom:20px;">🤡</div>
                <div style="font-family:var(--font-headline); font-size:40px; color:red; margin-bottom:20px; text-transform:uppercase;">Absurdität der Woche</div>
                
                <h2 style="font-family:var(--font-body); font-weight:bold; font-size:45px; margin-bottom:20px;" contenteditable>
                    Ölkonzern-Chef leitet Klimakonferenz
                </h2>
                
                <p style="font-size:35px; color:#555;" contenteditable>
                    Das ist kein Witz, sondern Realität. Wir fragen uns: Wie kann das sein?
                </p>
            </div>
        </div>
    `,

    // 146. LIST / OVERVIEW (Montag bis Sonntag)
    newsWList: `
        <div class="tpl-nwl h-100 flex-col" style="background:white; padding:50px;">
            <h1 style="font-family:var(--font-headline); font-size:60px; margin:0 0 40px 0;">CHRONIK</h1>
            
            <div style="flex:1; display:flex; flex-direction:column; gap:25px;">
                <div style="display:flex;">
                    <div style="width:120px; font-weight:bold; font-size:35px; color:var(--gj-dark);" contenteditable>MO</div>
                    <div style="flex:1; font-size:35px; border-bottom:1px solid #eee; padding-bottom:10px;" contenteditable>Regierung kündigt Sparpaket an.</div>
                </div>
                <div style="display:flex;">
                    <div style="width:120px; font-weight:bold; font-size:35px; color:var(--gj-dark);" contenteditable>MI</div>
                    <div style="flex:1; font-size:35px; border-bottom:1px solid #eee; padding-bottom:10px;" contenteditable>Großdemo in Berlin.</div>
                </div>
                <div style="display:flex;">
                    <div style="width:120px; font-weight:bold; font-size:35px; color:var(--gj-dark);" contenteditable>DO</div>
                    <div style="flex:1; font-size:35px; border-bottom:1px solid #eee; padding-bottom:10px;" contenteditable>Neues Jugendzentrum eröffnet.</div>
                </div>
                <div style="display:flex;">
                    <div style="width:120px; font-weight:bold; font-size:35px; color:var(--gj-dark);" contenteditable>FR</div>
                    <div style="flex:1; font-size:35px; border-bottom:1px solid #eee; padding-bottom:10px;" contenteditable>Klimastreik weltweit.</div>
                </div>
            </div>
        </div>
    `,

    // 147. COMMUNITY QUESTION (Interaktion)
    newsWAsk: `
        <div class="tpl-nwa h-100 flex-col" style="background:var(--gj-neon); padding:50px; justify-content:center; align-items:center; text-align:center;">
            <div style="background:black; color:white; padding:60px; border-radius:30px; width:100%; box-shadow:20px 20px 0 rgba(0,0,0,0.1);">
                <div style="font-family:var(--font-headline); font-size:40px; color:var(--gj-neon); margin-bottom:30px;">DEINE MEINUNG?</div>
                
                <h1 style="font-family:var(--font-headline); font-size:60px; line-height:1.2; margin-bottom:40px;" contenteditable>
                    FINDET IHR DIESE ENTSCHEIDUNG GERECHT?
                </h1>
                
                <div style="display:flex; justify-content:center; gap:40px; margin-top:40px;">
                    <div style="background:white; color:black; padding:15px 40px; border-radius:50px; font-size:35px; font-weight:bold;">JA 👍</div>
                    <div style="background:white; color:black; padding:15px 40px; border-radius:50px; font-size:35px; font-weight:bold;">NEIN 👎</div>
                </div>
                
                <div style="margin-top:40px; font-size:30px; color:#aaa;">Schreib es in die Kommentare 👇</div>
            </div>
        </div>
    `,
    
    // 148. UNDER THE RADAR (Was niemand beachtet hat)
    newsWRadar: `
        <div class="tpl-rad h-100 flex-col" style="background:#222; color:white; padding:50px;">
            <div style="display:flex; align-items:center; margin-bottom:40px;">
                <div style="font-size:50px; margin-right:20px;">📡</div>
                <h2 style="font-family:var(--font-headline); font-size:50px; margin:0;">UNTER DEM RADAR</h2>
            </div>
            
            <div style="border-left:4px solid var(--gj-neon); padding-left:40px; flex:1; display:flex; flex-direction:column; justify-content:center;">
                <h1 style="font-family:var(--font-headline); font-size:60px; margin:0 0 30px 0;" contenteditable>WÄHREND ALLE ÜBER TRUMP REDEN...</h1>
                <p style="font-family:var(--font-body); font-size:40px; line-height:1.4; color:#ccc;" contenteditable>
                    ...hat das EU-Parlament heimlich ein Gesetz zur Chatkontrolle verschärft. Das betrifft uns alle.
                </p>
            </div>
        </div>
    `,

    // --- V15 NEWS REPORTING PACK (MIT QUELLE) ---

    // 149. STANDARD NEWS (Bild Oben, Text Unten)
    repStd: `
        <div class="tpl-rep-std h-100 flex-col" style="background:white;">
            <div style="height:50%; position:relative;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1504711434969-e33886168f5c');"></div>
                <div style="position:absolute; bottom:0; left:0; background:var(--gj-neon); color:black; padding:5px 20px; font-family:var(--font-headline); font-size:30px;">POLITIK</div>
            </div>
            <div style="flex:1; padding:40px; display:flex; flex-direction:column;">
                <h1 style="font-family:var(--font-headline); font-size:60px; line-height:1; margin:0 0 20px 0; color:var(--gj-dark);" contenteditable>
                    REGIERUNG BESCHLIESST<br>NEUES KLIMAGELD
                </h1>
                <p style="font-family:var(--font-body); font-size:35px; color:#333; line-height:1.4;" contenteditable>
                    Lange wurde diskutiert, jetzt ist es fix: Der Bonus kommt doch früher als gedacht. Wer davon profitiert, liest du hier.
                </p>
                <div style="margin-top:auto; font-size:25px; color:#999; border-top:1px solid #eee; padding-top:15px;" contenteditable>
                    Quelle: Der Standard, 24.10.2025
                </div>
            </div>
        </div>
    `,

    // 150. DARK MODE NEWS (Für wichtige/ernste Themen)
    repDark: `
        <div class="tpl-rep-dark h-100 flex-col" style="background:#1a1a1a; color:white; padding:50px;">
            <div style="display:flex; justify-content:space-between; border-bottom:2px solid #444; padding-bottom:20px; margin-bottom:40px;">
                <span style="color:var(--gj-neon); font-weight:bold; font-size:30px;">UPDATE</span>
                <span style="color:#666; font-size:30px;" contenteditable>HEUTE, 14:00</span>
            </div>
            
            <h1 style="font-family:var(--font-headline); font-size:80px; line-height:1;" contenteditable>
                ARBEITSLOSIGKEIT BEI<br>JUGENDLICHEN STEIGT
            </h1>
            
            <div style="height:400px; margin:40px 0; background:#333; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40'); opacity:0.7;"></div>
            </div>
            
            <p style="font-size:35px; color:#ccc;" contenteditable>
                Die neuen Zahlen des AMS sind alarmierend. Besonders betroffen sind Lehrlinge in der Industrie.
            </p>
            
            <div style="margin-top:auto; font-size:25px; color:#555;" contenteditable>
                Quelle: AMS Statistik Austria
            </div>
        </div>
    `,

    // 151. THE SCREENSHOT (Tweet / Schlagzeile)
    repScreen: `
        <div class="tpl-rep-scr h-100 flex-col" style="background:#f0f2f5; justify-content:center; align-items:center; padding:40px;">
            <h2 style="font-family:var(--font-headline); font-size:50px; color:black; margin-bottom:40px; text-align:center;" contenteditable>DAS NETZ DISKUTIERT</h2>
            
            <div style="background:white; width:100%; padding:40px; border-radius:20px; box-shadow:0 10px 30px rgba(0,0,0,0.1);">
                <div style="display:flex; align-items:center; margin-bottom:30px;">
                    <div style="width:80px; height:80px; background:#ddd; border-radius:50%; margin-right:20px;"></div>
                    <div>
                        <div style="font-weight:bold; font-size:35px;">Elon Musk 🔵</div>
                        <div style="color:#666; font-size:30px;">@elonmusk</div>
                    </div>
                </div>
                <div style="font-size:50px; line-height:1.3; margin-bottom:30px;" contenteditable>
                    "Climate change is solved. We are going to Mars anyway."
                </div>
                <div style="color:#666; font-size:30px;">10:24 AM · Oct 24, 2025</div>
            </div>
            
            <div style="margin-top:auto; font-size:30px; color:#666;" contenteditable>
                Quelle: X (ehem. Twitter)
            </div>
        </div>
    `,

    // 152. STATISTIK BAR CHART (Datenvisualisierung)
    repStat: `
        <div class="tpl-rep-stat h-100 flex-col" style="background:white; padding:50px;">
            <h1 style="font-family:var(--font-headline); font-size:60px; margin:0 0 60px 0; color:var(--gj-dark);" contenteditable>WER BESITZT DAS VERMÖGEN?</h1>
            
            <div style="flex:1; display:flex; flex-direction:column; justify-content:center; gap:40px;">
                <div>
                    <div style="display:flex; justify-content:space-between; font-size:35px; font-weight:bold; margin-bottom:10px;">
                        <span contenteditable>Die reichsten 1%</span>
                        <span contenteditable>50%</span>
                    </div>
                    <div style="width:100%; height:40px; background:#eee; border-radius:20px;">
                        <div style="width:50%; height:100%; background:var(--gj-dark); border-radius:20px;"></div>
                    </div>
                </div>
                <div>
                    <div style="display:flex; justify-content:space-between; font-size:35px; font-weight:bold; margin-bottom:10px;">
                        <span contenteditable>Die ärmsten 50%</span>
                        <span contenteditable>2%</span>
                    </div>
                    <div style="width:100%; height:40px; background:#eee; border-radius:20px;">
                        <div style="width:2%; height:100%; background:var(--gj-neon); border-radius:20px;"></div>
                    </div>
                </div>
            </div>
            
            <div style="margin-top:auto; font-size:25px; color:#666; border-top:1px solid #ccc; padding-top:20px;" contenteditable>
                Quelle: Arbeiterkammer OÖ, Vermögensreport 2024
            </div>
        </div>
    `,

    // 153. QUOTE CARD (Aussage)
    repQuote: `
        <div class="tpl-rep-quo h-100 flex-col" style="background:var(--gj-neon); padding:50px; justify-content:center;">
            <div style="background:white; padding:60px; position:relative; box-shadow:20px 20px 0 black;">
                <div style="font-size:150px; line-height:0.5; color:var(--gj-neon); position:absolute; top:-40px; left:40px; text-shadow:2px 2px 0 black;">“</div>
                
                <p style="font-family:var(--font-headline); font-size:60px; line-height:1.1; margin:40px 0;" contenteditable>
                    WIR KÖNNEN NICHT WARTEN, BIS DIE WELT UNTERGEHT. WIR MÜSSEN JETZT HANDELN.
                </p>
                
                <div style="display:flex; align-items:center; margin-top:40px;">
                    <div style="width:80px; height:80px; background:#ccc; border-radius:50%; margin-right:20px; overflow:hidden;">
                        <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1589571894960-20bbe2815d09');"></div>
                    </div>
                    <div>
                        <div style="font-weight:bold; font-size:30px;" contenteditable>Ministerin Gewessler</div>
                        <div style="font-size:25px; color:#666;" contenteditable>Im ZIB2 Interview</div>
                    </div>
                </div>
            </div>
            <div style="margin-top:40px; text-align:center; font-size:25px; font-weight:bold;" contenteditable>
                Quelle: ORF / ZIB2
            </div>
        </div>
    `,

    // 154. NEWSPAPER HEADER (Seriöser Look)
    repPaper: `
        <div class="tpl-rep-pap h-100 flex-col" style="background:#f9f9f9; padding:50px;">
            <div style="border-bottom:4px solid black; padding-bottom:20px; margin-bottom:40px; display:flex; justify-content:space-between; align-items:end;">
                <h1 style="font-family:'Times New Roman', serif; font-size:80px; margin:0; line-height:0.8;">GJ NEWS</h1>
                <div style="font-size:25px;" contenteditable>Ausgabe #42</div>
            </div>
            
            <div style="height:400px; background:#ddd; margin-bottom:30px;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-15036949786-50fa59e9c373'); filter:grayscale(100%);"></div>
            </div>
            
            <h2 style="font-family:var(--font-headline); font-size:70px; margin:0 0 20px 0; color:black;" contenteditable>LINZ SOLL AUTOFREI WERDEN.</h2>
            
            <div style="font-family:'Times New Roman', serif; font-size:35px; line-height:1.4; color:#333; column-count:2; column-gap:40px;" contenteditable>
                Ein neuer Vorschlag sorgt für Aufregung im Gemeinderat. Die Idee: Der Hauptplatz wird zur reinen Fußgängerzone. Händler befürchten Umsatzeinbußen, Anrainer atmen auf. Die Grüne Jugend unterstützt den Vorstoß.
            </div>
            
            <div style="margin-top:auto; font-size:20px; color:#666; border-top:1px solid #ccc; padding-top:10px;" contenteditable>
                Quelle: OÖ Nachrichten
            </div>
        </div>
    `,

    // 155. THREE BULLETS (Zusammenfassung)
    repList: `
        <div class="tpl-rep-lst h-100 flex-col" style="background:var(--gj-dark); color:white; padding:50px;">
            <div style="background:var(--gj-neon); color:black; padding:5px 15px; display:inline-block; align-self:flex-start; font-weight:bold; font-size:30px; margin-bottom:30px;">ZUSAMMENFASSUNG</div>
            
            <h1 style="font-family:var(--font-headline); font-size:70px; margin:0 0 50px 0;" contenteditable>DAS WICHTIGSTE ZUR<br>NEUEN STEUER.</h1>
            
            <div style="flex:1; display:flex; flex-direction:column; gap:40px;">
                <div style="display:flex;">
                    <div style="font-size:60px; color:var(--gj-neon); margin-right:30px; line-height:0.8;">1.</div>
                    <div style="font-size:35px; border-bottom:1px solid #555; padding-bottom:20px; width:100%;" contenteditable>CO2 wird teurer, Klimabonus steigt.</div>
                </div>
                <div style="display:flex;">
                    <div style="font-size:60px; color:var(--gj-neon); margin-right:30px; line-height:0.8;">2.</div>
                    <div style="font-size:35px; border-bottom:1px solid #555; padding-bottom:20px; width:100%;" contenteditable>Pendlerpauschale wird reformiert.</div>
                </div>
                <div style="display:flex;">
                    <div style="font-size:60px; color:var(--gj-neon); margin-right:30px; line-height:0.8;">3.</div>
                    <div style="font-size:35px; border-bottom:1px solid #555; padding-bottom:20px; width:100%;" contenteditable>Superreiche zahlen weiterhin zu wenig.</div>
                </div>
            </div>
            
            <div style="margin-top:auto; font-size:25px; color:#999;" contenteditable>
                Quelle: Finanzministerium / Eigene Analyse
            </div>
        </div>
    `,

    // 156. FACT CHECK (Wahr oder Falsch)
    repCheck: `
        <div class="tpl-rep-chk h-100 flex-col" style="background:#e8f4f8; padding:50px;">
            <div style="text-align:center; margin-bottom:40px;">
                <h1 style="font-family:var(--font-headline); font-size:60px; color:var(--gj-dark); margin:0;">FAKTEN CHECK</h1>
            </div>
            
            <div style="background:white; padding:40px; border-radius:20px; box-shadow:0 5px 20px rgba(0,0,0,0.05); position:relative; overflow:hidden;">
                <div style="font-size:25px; color:#666; text-transform:uppercase; font-weight:bold; margin-bottom:10px;">BEHAUPTUNG:</div>
                <h2 style="font-size:40px; margin:0 0 30px 0; line-height:1.2;" contenteditable>"Klimaschutz kostet uns Arbeitsplätze."</h2>
                
                <div style="width:100%; height:2px; background:#eee; margin-bottom:30px;"></div>
                
                <div style="font-size:25px; color:#666; text-transform:uppercase; font-weight:bold; margin-bottom:10px;">FAKT:</div>
                <p style="font-size:35px; margin:0;" contenteditable>
                    Falsch. Erneuerbare Energien schaffen in Österreich 3x mehr Jobs als die fossile Industrie.
                </p>
                
                <div style="position:absolute; top:20px; right:20px; border:5px solid red; color:red; padding:10px 20px; font-size:40px; font-weight:bold; transform:rotate(-15deg); opacity:0.8;">FALSCH</div>
            </div>
            
            <div style="margin-top:auto; text-align:center; font-size:25px; color:#666;" contenteditable>
                Quelle: Studie WIFO 2024
            </div>
        </div>
    `,

    // 157. BREAKING NEWS (Alarm)
    repBreak: `
        <div class="tpl-rep-brk h-100 flex-col" style="background:red; color:white; padding:40px;">
            <div style="background:white; color:red; display:inline-block; padding:5px 20px; font-family:var(--font-headline); font-size:40px; align-self:flex-start;">EILMELDUNG</div>
            
            <div style="flex:1; display:flex; flex-direction:column; justify-content:center;">
                <h1 style="font-family:var(--font-headline); font-size:110px; line-height:0.9; margin:0 0 40px 0;" contenteditable>
                    LOBAU TUNNEL<br>GESTOPPT!
                </h1>
                <p style="font-size:45px; font-weight:bold;" contenteditable>
                    Klimaministerin zieht die Notbremse. Ein historischer Sieg für die Zivilgesellschaft.
                </p>
            </div>
            
            <div style="background:rgba(0,0,0,0.2); padding:20px; font-size:30px; border-radius:10px;">
                <span style="opacity:0.8;">Quelle:</span> <span style="font-weight:bold;" contenteditable>APA Eilmeldung, 13:42</span>
            </div>
        </div>
    `,
    
    // 158. IMAGE TEXT OVERLAY (Visueller Fokus)
    repImgTxt: `
        <div class="tpl-rep-it h-100 flex-col" style="position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1551836022-d5d88e9218df');"></div>
            
            <div style="position:absolute; inset:0; background:linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 50%, transparent 100%);"></div>
            
            <div style="position:absolute; bottom:0; left:0; width:100%; padding:50px;">
                <div style="border-left:6px solid var(--gj-neon); padding-left:20px; margin-bottom:20px;">
                    <h1 style="font-family:var(--font-headline); font-size:70px; color:white; margin:0; line-height:1;" contenteditable>
                        WASSERSTAND DER DONAU ERREICHT REKORDTIEF
                    </h1>
                </div>
                <p style="font-size:35px; color:#ddd; margin-bottom:30px;" contenteditable>
                    Die Dürre zeigt drastische Folgen für Schifffahrt und Ökosystem.
                </p>
                <div style="font-size:25px; color:#888;" contenteditable>
                    Quelle: Hydrologischer Dienst OÖ
                </div>
            </div>
        </div>
    `,

    // --- V16 VIRAL & INTERACTION PACK ---

    // 159. IOS NOTIFICATIONS (Der "Spam" Effekt)
    viralNotif: `
        <div class="tpl-vir-not h-100 flex-col" style="background:url('https://images.unsplash.com/photo-1616075258673-c603b5785a21?q=80&w=1000') center/cover; padding:40px; justify-content:center; align-items:center; position:relative;">
            <div style="position:absolute; inset:0; background:rgba(0,0,0,0.3); backdrop-filter:blur(10px);"></div>
            
            <div style="z-index:2; width:100%; max-width:700px; display:flex; flex-direction:column; gap:20px;">
                <div style="background:rgba(255,255,255,0.9); border-radius:20px; padding:25px; box-shadow:0 10px 30px rgba(0,0,0,0.2);">
                    <div style="display:flex; justify-content:space-between; margin-bottom:10px; font-size:25px; color:#555;">
                        <div style="display:flex; align-items:center;"><span style="font-weight:bold;">ZUKUNFT</span></div>
                        <span>jetzt</span>
                    </div>
                    <div style="font-weight:bold; font-size:35px; color:black;" contenteditable>Du verpasst deine Chance!</div>
                    <div style="font-size:35px; color:black;" contenteditable>Wir müssen jetzt handeln, nicht morgen.</div>
                </div>
                
                <div style="background:rgba(255,255,255,0.9); border-radius:20px; padding:25px; box-shadow:0 10px 30px rgba(0,0,0,0.2);">
                    <div style="display:flex; justify-content:space-between; margin-bottom:10px; font-size:25px; color:#555;">
                        <div style="display:flex; align-items:center;"><span style="font-weight:bold;">KLIMA</span></div>
                        <span>vor 2m</span>
                    </div>
                    <div style="font-weight:bold; font-size:35px; color:black;" contenteditable>⚠️ Temperatur steigt kritisch</div>
                    <div style="font-size:35px; color:black;" contenteditable>Es wird heiß. Mach was dagegen.</div>
                </div>

                <div style="background:rgba(255,255,255,0.9); border-radius:20px; padding:25px; box-shadow:0 10px 30px rgba(0,0,0,0.2);">
                    <div style="display:flex; justify-content:space-between; margin-bottom:10px; font-size:25px; color:#555;">
                        <div style="display:flex; align-items:center;"><span style="font-weight:bold;">REGIERUNG</span></div>
                        <span>vor 1h</span>
                    </div>
                    <div style="font-weight:bold; font-size:35px; color:black;" contenteditable>😴 (Schläft)</div>
                    <div style="font-size:35px; color:black;" contenteditable>Keine neuen Nachrichten.</div>
                </div>
            </div>
        </div>
    `,

    // 160. GOOGLE SEARCH (Satire Suche)
    viralSearch: `
        <div class="tpl-vir-src h-100 flex-col" style="background:white; padding:50px; align-items:center; justify-content:center;">
            <h1 style="font-family:'Arial', sans-serif; font-size:120px; margin-bottom:60px;"><span style="color:#4285F4">G</span><span style="color:#EA4335">o</span><span style="color:#FBBC05">o</span><span style="color:#4285F4">g</span><span style="color:#34A853">l</span><span style="color:#EA4335">e</span></h1>
            
            <div style="width:100%; border:2px solid #ddd; border-radius:50px; padding:30px 50px; font-size:40px; display:flex; justify-content:space-between; box-shadow:0 5px 15px rgba(0,0,0,0.1); margin-bottom:40px;">
                <span style="color:#aaa;" contenteditable>Wie kann man die FPÖ v...|</span>
                <span>🔍</span>
            </div>
            
            <div style="width:90%; background:white; border:1px solid #ddd; border-radius:20px; box-shadow:0 10px 30px rgba(0,0,0,0.1); overflow:hidden;">
                <div style="padding:20px 30px; font-size:35px; border-bottom:1px solid #eee; display:flex; align-items:center;">
                    <span style="margin-right:20px;">🔍</span> <span contenteditable><b>verhindern</b></span>
                </div>
                <div style="padding:20px 30px; font-size:35px; border-bottom:1px solid #eee; display:flex; align-items:center;">
                    <span style="margin-right:20px;">🔍</span> <span contenteditable>verklagen wegen Hetze</span>
                </div>
                <div style="padding:20px 30px; font-size:35px; border-bottom:1px solid #eee; display:flex; align-items:center;">
                    <span style="margin-right:20px;">🔍</span> <span contenteditable>verbieten (Verfassungsgerichtshof)</span>
                </div>
            </div>
        </div>
    `,

    // 161. WIKIPEDIA ENTRY (Definition ändern)
    viralWiki: `
        <div class="tpl-vir-wiki h-100 flex-col" style="background:white; padding:50px; font-family:'Times New Roman', serif;">
            <div style="border-bottom:2px solid #ccc; padding-bottom:20px; margin-bottom:40px; display:flex; align-items:center;">
                <div style="font-family:'Arial', sans-serif; font-size:50px; font-weight:bold; margin-right:10px;">W</div>
                <div style="font-family:'Arial', sans-serif; font-size:30px; color:#555;">Wikipedia<br><small>Die freie Enzyklopädie</small></div>
            </div>
            
            <h1 style="font-family:'Linux Libertine', 'Times New Roman', serif; font-size:80px; margin:0; border-bottom:2px solid black; padding-bottom:20px;" contenteditable>
                Leere Versprechen
            </h1>
            
            <div style="display:flex; margin-top:40px;">
                <div style="flex:2; font-size:40px; line-height:1.5;">
                    <p contenteditable>
                        <b>Leere Versprechen</b> (Substantiv, Plural) bezeichnet die politische Strategie der aktuellen Landesregierung.
                    </p>
                    <p contenteditable>
                        Häufig synonym verwendet mit: <i>"Klimaschutz kommt bald"</i> oder <i>"Wir kümmern uns um die Jugend"</i>. Siehe auch: <span style="color:blue; text-decoration:underline;">Stillstand</span>.
                    </p>
                </div>
                <div style="flex:1; margin-left:40px; border:1px solid #ccc; background:#f9f9f9; padding:20px; text-align:center;">
                    <div style="background:#ddd; height:200px; margin-bottom:20px; display:flex; align-items:center; justify-content:center; color:#888;">Bild fehlt</div>
                    <div style="font-size:25px;" contenteditable>Symbolbild: Eine Baustelle, auf der niemand arbeitet.</div>
                </div>
            </div>
        </div>
    `,

    // 162. POV (Point of View)
    viralPov: `
        <div class="tpl-vir-pov h-100 flex-col" style="background:black; position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4'); opacity:0.8;"></div>
            
            <div style="position:absolute; top:100px; width:100%; text-align:center; padding:0 40px;">
                <div style="background:white; color:black; display:inline-block; padding:15px 30px; font-family:var(--font-headline); font-size:50px; box-shadow:0 10px 20px rgba(0,0,0,0.5);" contenteditable>
                    POV: Du wählst Grün
                </div>
            </div>
            
            <div style="position:absolute; bottom:100px; width:100%; text-align:center; padding:0 40px;">
                <p style="color:white; font-size:40px; text-shadow:2px 2px 4px black; font-weight:bold; background:rgba(0,0,0,0.5); display:inline-block; padding:10px;" contenteditable>
                    Endlich tut sich was in dieser Stadt. 🌻
                </p>
            </div>
        </div>
    `,

    // 163. LOADING ERROR (Ladebalken)
    viralLoad: `
        <div class="tpl-vir-load h-100 flex-col" style="background:#eee; justify-content:center; align-items:center; padding:60px;">
            <div style="background:white; padding:60px; border-radius:20px; box-shadow:0 20px 60px rgba(0,0,0,0.1); width:100%; text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:60px; margin-bottom:40px;" contenteditable>LADE KLIMASCHUTZ...</h1>
                
                <div style="width:100%; height:60px; background:#ddd; border-radius:30px; overflow:hidden; margin-bottom:20px; position:relative;">
                    <div style="width:99%; height:100%; background:var(--gj-neon); display:flex; align-items:center; justify-content:end; padding-right:20px; font-weight:bold; font-size:30px;">99%</div>
                </div>
                
                <div style="font-size:35px; color:#666; margin-bottom:60px;" contenteditable>Bitte warten... (seit 20 Jahren)</div>
                
                <div style="border:4px solid red; background:#fff0f0; color:red; padding:30px; font-size:35px; font-weight:bold; transform:rotate(-2deg);" contenteditable>
                    ⚠️ ERROR: Politischer Wille nicht gefunden.
                </div>
            </div>
        </div>
    `,

    // 164. REMINDER (iOS Kalender/Erinnerung)
    viralRemind: `
        <div class="tpl-vir-rem h-100 flex-col" style="background:url('https://images.unsplash.com/photo-1557683316-973673baf926') center/cover; justify-content:center; align-items:center;">
            <div style="backdrop-filter:blur(20px); background:rgba(255,255,255,0.8); width:80%; border-radius:40px; padding:60px; box-shadow:0 20px 50px rgba(0,0,0,0.2);">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:40px;">
                    <div style="width:20px;"></div>
                    <div style="font-weight:bold; font-size:35px; color:#333;">Erinnerung</div>
                    <div style="color:#007AFF; font-size:35px;">Fertig</div>
                </div>
                
                <div style="text-align:center;">
                    <div style="font-size:100px; margin-bottom:20px;">🗳️</div>
                    <h1 style="font-family:var(--font-headline); font-size:70px; margin:0; line-height:1.1;" contenteditable>NICHT VERGESSEN:<br>WÄHLEN GEHEN!</h1>
                    <p style="font-size:40px; color:#555; margin-top:30px;" contenteditable>Sonntag, 29. September</p>
                    
                    <div style="margin-top:50px; background:white; border-radius:20px; padding:20px;">
                        <div style="border-bottom:1px solid #ddd; padding:20px; font-size:35px; display:flex; align-items:center;">
                            <span style="color:#ccc; margin-right:20px;">⚪</span> <span contenteditable>Oma erinnern</span>
                        </div>
                        <div style="padding:20px; font-size:35px; display:flex; align-items:center;">
                            <span style="color:#ccc; margin-right:20px;">⚪</span> <span contenteditable>Ausweis einpacken</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,

    // 165. TIER LIST (Ranking)
    viralTier: `
        <div class="tpl-vir-tier h-100 flex-col" style="background:#222; padding:40px;">
            <h1 style="font-family:var(--font-headline); font-size:60px; color:white; text-align:center; margin-bottom:40px;" contenteditable>POLITIK TIER LIST</h1>
            
            <div style="flex:1; display:flex; flex-direction:column; gap:10px;">
                <div style="display:flex; height:150px;">
                    <div style="width:150px; background:#ff7f7f; display:flex; justify-content:center; align-items:center; font-size:60px; font-weight:bold;">S</div>
                    <div style="flex:1; background:#333; display:flex; align-items:center; padding:20px; gap:20px;">
                        <div style="background:var(--gj-neon); padding:10px 20px; font-weight:bold; font-size:30px; border-radius:10px;">Klimaticket</div>
                        <div style="background:var(--gj-neon); padding:10px 20px; font-weight:bold; font-size:30px; border-radius:10px;">Jugend</div>
                    </div>
                </div>
                <div style="display:flex; height:150px;">
                    <div style="width:150px; background:#ffbf7f; display:flex; justify-content:center; align-items:center; font-size:60px; font-weight:bold;">A</div>
                    <div style="flex:1; background:#333; display:flex; align-items:center; padding:20px; gap:20px;">
                        <div style="background:white; padding:10px 20px; font-weight:bold; font-size:30px; border-radius:10px;">Radwege</div>
                    </div>
                </div>
                <div style="display:flex; height:150px; margin-top:auto;">
                    <div style="width:150px; background:#7f7fff; display:flex; justify-content:center; align-items:center; font-size:60px; font-weight:bold;">F</div>
                    <div style="flex:1; background:#333; display:flex; align-items:center; padding:20px; gap:20px;">
                        <div style="background:#555; color:white; padding:10px 20px; font-weight:bold; font-size:30px; border-radius:10px;">Nazis</div>
                        <div style="background:#555; color:white; padding:10px 20px; font-weight:bold; font-size:30px; border-radius:10px;">Beton</div>
                    </div>
                </div>
            </div>
        </div>
    `,

    // 166. SPOTIFY PLAYLIST (Stimmung)
    viralSpot: `
        <div class="tpl-vir-spot h-100 flex-col" style="background:linear-gradient(to bottom, #400000, #000000); color:white; padding:40px;">
            <div style="display:flex; align-items:end; gap:30px; margin-bottom:40px;">
                <div style="width:300px; height:300px; background:var(--gj-neon); box-shadow:0 10px 30px rgba(0,0,0,0.5); display:flex; justify-content:center; align-items:center; font-size:100px;">🤬</div>
                <div>
                    <div style="font-size:25px; text-transform:uppercase; font-weight:bold;">Öffentliche Playlist</div>
                    <h1 style="font-family:var(--font-headline); font-size:90px; line-height:1; margin:10px 0;" contenteditable>MOOD: REGIERUNG</h1>
                    <div style="font-size:30px; color:#aaa;">Erstellt von Grüne Jugend • 5 Songs</div>
                </div>
            </div>
            
            <div style="flex:1;">
                <div style="display:flex; align-items:center; padding:20px 0; border-bottom:1px solid #333;">
                    <div style="font-size:30px; color:#aaa; margin-right:20px;">1</div>
                    <div style="flex:1;">
                        <div style="font-size:35px; font-weight:bold;" contenteditable>Bla Bla Bla</div>
                        <div style="font-size:25px; color:#aaa;">Måneskin</div>
                    </div>
                    <div style="font-size:30px; color:#aaa;">3:45</div>
                </div>
                <div style="display:flex; align-items:center; padding:20px 0; border-bottom:1px solid #333;">
                    <div style="font-size:30px; color:#aaa; margin-right:20px;">2</div>
                    <div style="flex:1;">
                        <div style="font-size:35px; font-weight:bold;" contenteditable>Lies (Lügen)</div>
                        <div style="font-size:25px; color:#aaa;">Arcade Fire</div>
                    </div>
                    <div style="font-size:30px; color:#aaa;">4:12</div>
                </div>
                <div style="display:flex; align-items:center; padding:20px 0; border-bottom:1px solid #333;">
                    <div style="font-size:30px; color:#aaa; margin-right:20px;">3</div>
                    <div style="flex:1;">
                        <div style="font-size:35px; font-weight:bold;" contenteditable>Money, Money, Money</div>
                        <div style="font-size:25px; color:#aaa;">ABBA</div>
                    </div>
                    <div style="font-size:30px; color:#aaa;">2:55</div>
                </div>
            </div>
            
            <div style="background:#1db954; color:black; width:80px; height:80px; border-radius:50%; display:flex; justify-content:center; align-items:center; font-size:40px; position:absolute; bottom:40px; right:40px;">▶</div>
        </div>
    `,
    
    // 167. STREET STICKER MOCKUP (Urban)
    viralStick: `
        <div class="tpl-vir-stk h-100 flex-col" style="position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1542256844-64f260341772');"></div>
            
            <div class="draggable" style="position:absolute; top:30%; left:30%; width:500px; height:500px; background:white; transform:rotate(-5deg); box-shadow:0 10px 20px rgba(0,0,0,0.5); display:flex; flex-direction:column; justify-content:center; align-items:center; padding:40px; text-align:center; border:10px solid var(--gj-neon);">
                <div style="font-family:var(--font-headline); font-size:80px; line-height:0.9;" contenteditable>NAZIS<br>RAUS</div>
                <div style="width:100px; height:6px; background:black; margin:20px 0;"></div>
                <div style="font-family:var(--font-body); font-size:35px;" contenteditable>aus den Köpfen.<br>aus dem Parlament.</div>
                <div style="margin-top:auto; font-size:25px; color:#aaa;">gruene-jugend.at</div>
                
                <div style="position:absolute; bottom:0; right:0; width:50px; height:50px; background:linear-gradient(135deg, transparent 50%, rgba(0,0,0,0.3) 50%);"></div>
            </div>
        </div>
    `,

    // 168. DEFINITION CARD (Duden Style)
    viralDef: `
        <div class="tpl-vir-def h-100 flex-col" style="background:#fdfdfd; padding:60px; color:#333; font-family:'Georgia', serif;">
            <div style="border-bottom:4px solid var(--gj-neon); padding-bottom:20px; margin-bottom:40px;">
                <span style="font-family:var(--font-body); font-weight:bold; font-size:30px; color:var(--gj-dark);">WÖRTERBUCH DER ZUKUNFT</span>
            </div>
            
            <h1 style="font-family:var(--font-headline); font-size:100px; margin:0;" contenteditable>Sol·i·da·ri·tät</h1>
            <div style="font-style:italic; font-size:35px; color:#888; margin-bottom:40px;" contenteditable>/substantiv, feminin/</div>
            
            <div style="font-size:45px; line-height:1.6;">
                <p style="margin-bottom:30px;" contenteditable>
                    <span style="font-weight:bold; color:var(--gj-neon);">1.</span> Das Gefühl, dass wir alle im selben Boot sitzen.
                </p>
                <p style="margin-bottom:30px;" contenteditable>
                    <span style="font-weight:bold; color:var(--gj-neon);">2.</span> Wenn man nicht nur an sich selbst denkt (siehe Gegenteil: <span style="text-decoration:line-through;">FPÖ</span>).
                </p>
                <p contenteditable>
                    <span style="font-weight:bold; color:var(--gj-neon);">3.</span> Die stärkste Waffe gegen Hass.
                </p>
            </div>
        </div>
    `,

    // --- SPONTAN TREFFEN / LUNCH ---

    // 169. STICKY NOTE (Gemütlich & Gelb)
    evtLunch1: `
        <div class="tpl-lun1 h-100 flex-col" style="background:url('https://www.transparenttextures.com/patterns/cubes.png'), var(--gj-dark); justify-content:center; align-items:center; padding:40px;">
            <div style="background:var(--gj-yellow); width:90%; padding:50px; transform:rotate(-2deg); box-shadow:20px 20px 0 black; position:relative;">
                <div style="position:absolute; top:-20px; left:50%; transform:translateX(-50%); width:150px; height:60px; background:rgba(255,255,255,0.4); box-shadow:0 2px 5px rgba(0,0,0,0.1);"></div>
                
                <div style="font-family:'Permanent Marker', cursive; font-size:40px; color:var(--gj-dark); margin-bottom:20px;">Hey Leute! 👋</div>
                
                <h1 style="font-family:var(--font-headline); font-size:70px; line-height:0.95; margin:0 0 30px 0;" contenteditable>SPONTANES<br>KOCHEN & ESSEN</h1>
                
                <p style="font-family:var(--font-body); font-size:35px; line-height:1.4;" contenteditable>
                    Ich würd morgen ein entspanntes Treffen veranstalten. Einfach gemeinsam kochen und Mittagessen. Würd mich freuen, euch dieses Jahr nochmal zu sehen!
                </p>
                
                <div style="margin-top:40px; border-top:4px dashed black; padding-top:20px; font-weight:bold; font-size:40px; display:flex; justify-content:space-between;">
                    <span contenteditable>MORGEN, 11:00</span>
                    <span contenteditable>GRÜNES HAUS</span>
                </div>
            </div>
        </div>
    `,

    // 170. FOOD VIBE (Foto im Fokus)
    evtLunch2: `
        <div class="tpl-lun2 h-100 flex-col" style="position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1556910103-1c02745a30bf?q=80&w=1000');"></div>
            
            <div style="position:absolute; inset:0; background:linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 60%);"></div>
            
            <div style="position:absolute; bottom:0; left:0; width:100%; padding:50px;">
                <div style="background:var(--gj-neon); color:black; display:inline-block; padding:5px 20px; font-weight:bold; font-size:30px; margin-bottom:20px; border-radius:5px;">SPONTAN</div>
                
                <h1 style="font-family:var(--font-headline); font-size:80px; color:white; margin:0; line-height:1;" contenteditable>LETZTES MITTAGESSEN<br>DES JAHRES?</h1>
                
                <p style="font-size:35px; color:#ddd; margin:30px 0; max-width:90%;" contenteditable>
                    Morgen, 11 Uhr im Grünen Haus. <br>Kochen, Quatschen & feines Essen. Kommt vorbei!
                </p>
                
                <div style="border:2px solid white; color:white; display:inline-block; padding:15px 40px; font-size:30px; font-weight:bold; border-radius:50px;">
                    <span contenteditable>📍 Grünes Haus</span>
                </div>
            </div>
        </div>
    `,

    // --- V17 COMMUNITY & EDUCATION PACK ---

    // 171. ARGUMENTATION TRAINER (Fake Chat: Was antworte ich?)
    eduArgue: `
        <div class="tpl-edu-arg h-100 flex-col" style="background:#f0f2f5; padding:40px;">
            <h2 style="font-family:var(--font-headline); font-size:40px; color:#555; text-align:center; margin-bottom:40px;" contenteditable>ARGUMENTATIONS-HILFE</h2>
            
            <div style="flex:1; display:flex; flex-direction:column; gap:30px;">
                <div style="align-self:flex-start; max-width:80%;">
                    <div style="font-size:25px; color:#888; margin-bottom:5px; margin-left:10px;">Onkel Herbert</div>
                    <div style="background:white; padding:30px; border-radius:0 30px 30px 30px; font-size:35px; box-shadow:0 5px 10px rgba(0,0,0,0.1);" contenteditable>
                        "Die Klimakleber sind doch alle Kriminelle!"
                    </div>
                </div>

                <div style="align-self:flex-end; max-width:80%;">
                    <div style="font-size:25px; color:#888; margin-bottom:5px; text-align:right; margin-right:10px;">Du / Wir</div>
                    <div style="background:var(--gj-neon); color:black; padding:30px; border-radius:30px 0 30px 30px; font-size:35px; box-shadow:0 5px 10px rgba(0,0,0,0.1); font-weight:bold;" contenteditable>
                        "Ziviler Ungehorsam gehört zur Demokratie. Wer über die Form diskutiert, lenkt vom Inhalt ab: Unsere Erde brennt."
                    </div>
                </div>
                
                <div style="margin-top:auto; text-align:center; background:#ddd; padding:20px; border-radius:20px; font-size:30px; color:#555;">
                    💡 Tipp: Bleib sachlich, aber bestimmt.
                </div>
            </div>
        </div>
    `,

    // 172. THE CHEATSHEET (Spickzettel für Wissen)
    eduCheat: `
        <div class="tpl-edu-cheat h-100 flex-col" style="background:var(--gj-dark); padding:50px; color:white;">
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid var(--gj-neon); padding-bottom:20px; margin-bottom:40px;">
                <h1 style="font-family:var(--font-headline); font-size:50px; margin:0;">SPICKZETTEL</h1>
                <div style="font-family:'Courier New', monospace; font-size:30px; color:var(--gj-neon);">THEMA: MIETEN</div>
            </div>
            
            <div style="flex:1; display:grid; grid-template-rows:1fr 1fr 1fr; gap:30px;">
                <div style="background:rgba(255,255,255,0.1); padding:30px; border-left:6px solid var(--gj-neon);">
                    <div style="font-weight:bold; font-size:35px; color:var(--gj-neon); margin-bottom:10px;" contenteditable>Problem</div>
                    <div style="font-size:30px;" contenteditable>Mieten steigen schneller als Löhne. Wohnen wird Luxus.</div>
                </div>
                <div style="background:rgba(255,255,255,0.1); padding:30px; border-left:6px solid var(--gj-neon);">
                    <div style="font-weight:bold; font-size:35px; color:var(--gj-neon); margin-bottom:10px;" contenteditable>Ursache</div>
                    <div style="font-size:30px;" contenteditable>Spekulation mit Leerstand und fehlender Gemeinwohl-Wohnbau.</div>
                </div>
                <div style="background:rgba(255,255,255,0.1); padding:30px; border-left:6px solid var(--gj-neon);">
                    <div style="font-weight:bold; font-size:35px; color:var(--gj-neon); margin-bottom:10px;" contenteditable>Lösung</div>
                    <div style="font-size:30px;" contenteditable>Mietpreisbremse jetzt! Leerstandsabgabe erhöhen.</div>
                </div>
            </div>
            
            <div style="text-align:center; margin-top:30px; font-size:25px; color:#aaa;">Speicher dir das für die nächste Diskussion! 💾</div>
        </div>
    `,

    // 173. DEMO BACKPACK (Packliste Visual)
    eduPack: `
        <div class="tpl-edu-pack h-100 flex-col" style="background:white; padding:50px; align-items:center;">
            <h1 style="font-family:var(--font-headline); font-size:60px; text-align:center; margin:0 0 20px 0;">DEMO STARTER PACK</h1>
            <p style="font-size:35px; color:#666; margin-bottom:40px;">Was du morgen brauchst:</p>
            
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:30px; width:100%;">
                <div style="background:#f4f4f4; padding:30px; border-radius:20px; text-align:center;">
                    <div style="font-size:60px;">💧</div>
                    <div style="font-size:30px; font-weight:bold; margin-top:10px;" contenteditable>Wasser</div>
                </div>
                <div style="background:#f4f4f4; padding:30px; border-radius:20px; text-align:center;">
                    <div style="font-size:60px;">🪪</div>
                    <div style="font-size:30px; font-weight:bold; margin-top:10px;" contenteditable>Ausweis</div>
                </div>
                <div style="background:#f4f4f4; padding:30px; border-radius:20px; text-align:center;">
                    <div style="font-size:60px;">🔋</div>
                    <div style="font-size:30px; font-weight:bold; margin-top:10px;" contenteditable>Powerbank</div>
                </div>
                <div style="background:#f4f4f4; padding:30px; border-radius:20px; text-align:center;">
                    <div style="font-size:60px;">👯‍♀️</div>
                    <div style="font-size:30px; font-weight:bold; margin-top:10px;" contenteditable>Buddy</div>
                </div>
            </div>
            
            <div style="margin-top:auto; background:var(--gj-neon); width:100%; padding:20px; text-align:center; font-weight:bold; font-size:35px; border-radius:15px;">
                TREFFPUNKT: 14:00 HAUPTPLATZ
            </div>
        </div>
    `,

    // 174. STORY BINGO (Zum Screenshotten & Ausfüllen)
    eduBingo: `
        <div class="tpl-edu-bin h-100 flex-col" style="background:#fdfdfd; padding:40px; align-items:center;">
            <h1 style="font-family:var(--font-headline); font-size:60px; margin-bottom:10px; color:var(--gj-dark);">AKTIVIST*IN BINGO</h1>
            <p style="font-size:30px; color:#666; margin-bottom:30px;">Mach nen Screenshot & kreuze an!</p>
            
            <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:10px; width:100%; flex:1;">
                <div style="border:2px solid var(--gj-neon); display:flex; align-items:center; justify-content:center; text-align:center; padding:10px; font-size:25px;" contenteditable>War schon mal auf ner Demo</div>
                <div style="border:2px solid var(--gj-neon); display:flex; align-items:center; justify-content:center; text-align:center; padding:10px; font-size:25px;" contenteditable>Diskutiert beim Familienessen</div>
                <div style="border:2px solid var(--gj-neon); display:flex; align-items:center; justify-content:center; text-align:center; padding:10px; font-size:25px;" contenteditable>Hat Flyer verteilt</div>
                <div style="border:2px solid var(--gj-neon); display:flex; align-items:center; justify-content:center; text-align:center; padding:10px; font-size:25px;" contenteditable>Kennt das Grundsatz-Programm</div>
                <div style="background:var(--gj-neon); display:flex; align-items:center; justify-content:center; text-align:center; padding:10px; font-size:30px; font-weight:bold;">JOKER<br>(GJ <3)</div>
                <div style="border:2px solid var(--gj-neon); display:flex; align-items:center; justify-content:center; text-align:center; padding:10px; font-size:25px;" contenteditable>Hat schon mal ein Plakat gemalt</div>
                <div style="border:2px solid var(--gj-neon); display:flex; align-items:center; justify-content:center; text-align:center; padding:10px; font-size:25px;" contenteditable>Folgt uns auf Insta</div>
                <div style="border:2px solid var(--gj-neon); display:flex; align-items:center; justify-content:center; text-align:center; padding:10px; font-size:25px;" contenteditable>War im Plenum</div>
                <div style="border:2px solid var(--gj-neon); display:flex; align-items:center; justify-content:center; text-align:center; padding:10px; font-size:25px;" contenteditable>Trinkt Hafermilch</div>
            </div>
            
            <div style="margin-top:20px; font-size:25px; font-weight:bold;">@gruene_jugend_ooe</div>
        </div>
    `,

    // 175. LOCAL SPOTLIGHT (Orte in Linz)
    eduSpot: `
        <div class="tpl-edu-spot h-100 flex-col" style="position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4');"></div>
            
            <div style="position:absolute; top:50px; left:50px;">
                <div style="background:white; color:black; padding:10px 20px; font-weight:bold; font-size:30px; border-radius:20px; display:inline-block; box-shadow:0 10px 20px rgba(0,0,0,0.3);">
                    📍 HIDDEN GEM
                </div>
            </div>
            
            <div style="position:absolute; bottom:50px; left:50px; right:50px; background:rgba(0,0,0,0.8); color:white; padding:40px; border-radius:20px; backdrop-filter:blur(10px);">
                <h1 style="font-family:var(--font-headline); font-size:60px; margin:0 0 20px 0; color:var(--gj-neon);" contenteditable>DER DONAUPARK</h1>
                <p style="font-size:35px; line-height:1.4;" contenteditable>
                    Perfekt zum Chillen nach der Schule, aber leider oft vermüllt. Wir fordern mehr Mülleimer und legale Graffiti-Wände hier!
                </p>
                <div style="margin-top:20px; display:flex; gap:10px; font-size:30px;">
                    <span>Chill-Faktor:</span> <span style="color:var(--gj-neon);">⭐⭐⭐⭐⭐</span>
                </div>
            </div>
        </div>
    `,

    // 176. THIS OR THAT (Abstimmung)
    eduVote: `
        <div class="tpl-edu-vote h-100 flex-col" style="background:#222; color:white; padding:50px;">
            <h1 style="font-family:var(--font-headline); font-size:60px; text-align:center; margin-bottom:60px;">ENTSCHEIDE DICH!</h1>
            
            <div style="flex:1; display:flex; flex-direction:column; gap:40px;">
                <div style="display:flex; justify-content:space-between; align-items:center; font-size:40px; border-bottom:1px solid #444; padding-bottom:20px;">
                    <div style="color:var(--gj-neon);" contenteditable>Kaffee</div>
                    <div style="font-size:30px; color:#666;">ODER</div>
                    <div style="color:var(--gj-lilac);" contenteditable>Mate</div>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; font-size:40px; border-bottom:1px solid #444; padding-bottom:20px;">
                    <div style="color:var(--gj-neon);" contenteditable>Demo</div>
                    <div style="font-size:30px; color:#666;">ODER</div>
                    <div style="color:var(--gj-lilac);" contenteditable>Plenum</div>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; font-size:40px; border-bottom:1px solid #444; padding-bottom:20px;">
                    <div style="color:var(--gj-neon);" contenteditable>Sommer</div>
                    <div style="font-size:30px; color:#666;">ODER</div>
                    <div style="color:var(--gj-lilac);" contenteditable>Winter</div>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; font-size:40px; border-bottom:1px solid #444; padding-bottom:20px;">
                    <div style="color:var(--gj-neon);" contenteditable>Zug</div>
                    <div style="font-size:30px; color:#666;">ODER</div>
                    <div style="color:var(--gj-lilac);" contenteditable>Rad</div>
                </div>
            </div>
            
            <div style="text-align:center; margin-top:40px; font-size:30px;">Screenshote & circle deine Wahl! ⭕</div>
        </div>
    `,

    // --- V18 RADICAL THEORY & ACTION PACK ---

    // 177. SYSTEM ERROR (Kapitalismuskritik Visual)
    radSys: `
        <div class="tpl-rad-sys h-100 flex-col" style="background:#000080; display:flex; justify-content:center; align-items:center; font-family:'Courier New', monospace;">
            <div style="background:#c0c0c0; border:4px solid white; border-right-color:gray; border-bottom-color:gray; padding:5px; width:90%; box-shadow:20px 20px 0 black;">
                <div style="background:#000080; color:white; padding:10px 20px; font-weight:bold; display:flex; justify-content:space-between;">
                    <span>SYSTEM_CRITICAL_ERROR</span>
                    <span>X</span>
                </div>
                <div style="padding:40px; text-align:center; color:black;">
                    <div style="font-size:100px; margin-bottom:20px;">💣</div>
                    <h1 style="font-size:50px; margin:0 0 30px 0; font-family:var(--font-headline);" contenteditable>KAPITALISMUS<br>FUNKTIONIERT NICHT.</h1>
                    <p style="font-size:35px; margin-bottom:40px;" contenteditable>
                        Das System ist nicht "kaputt". Es funktioniert genau so, wie es soll: Für die Reichen, gegen uns.
                    </p>
                    <div style="border:4px solid black; padding:15px 40px; display:inline-block; background:white; font-weight:bold; font-size:35px; cursor:pointer; box-shadow:5px 5px 0 black;" contenteditable>
                        SYSTEM NEUSTARTEN
                    </div>
                </div>
            </div>
        </div>
    `,

    // 178. EAT THE RICH (Verteilung)
    radRich: `
        <div class="tpl-rad-rich h-100 flex-col" style="background:var(--gj-yellow); padding:50px; align-items:center; justify-content:center;">
            <h1 style="font-family:var(--font-headline); font-size:80px; text-align:center; color:black; margin-bottom:60px;" contenteditable>WER BESITZT<br>DEINE STADT?</h1>
            
            <div style="width:500px; height:500px; border-radius:50%; background:black; position:relative; overflow:hidden; border:10px solid white;">
                <div style="position:absolute; top:0; right:0; width:50%; height:50%; background:var(--gj-neon); clip-path: polygon(0 100%, 100% 0, 100% 100%);"></div>
                
                <div style="position:absolute; top:25%; right:25%; color:white; font-size:40px; font-weight:bold; z-index:2;" contenteditable>99%<br>WIR</div>
                <div style="position:absolute; bottom:15%; left:60%; color:black; font-size:30px; font-weight:bold; z-index:2; line-height:1;" contenteditable>1%<br>SIE</div>
            </div>
            
            <div style="background:black; color:white; padding:20px 40px; margin-top:60px; font-family:var(--font-headline); font-size:40px; transform:rotate(-2deg);" contenteditable>
                ENTEIGNUNG IST NOTWEHR.
            </div>
        </div>
    `,

    // 179. MARXIST DICTIONARY (Begriffs-Erklärung)
    radDict: `
        <div class="tpl-rad-dict h-100 flex-col" style="background:var(--gj-dark); color:white; padding:60px;">
            <div style="border-bottom:4px solid var(--gj-neon); padding-bottom:20px; margin-bottom:40px;">
                <span style="font-family:'Times New Roman', serif; font-style:italic; font-size:40px;">Kleines Lexikon der Revolution</span>
            </div>
            
            <h1 style="font-family:var(--font-headline); font-size:100px; color:var(--gj-neon); margin:0;" contenteditable>MEHRWERT</h1>
            <div style="font-family:'Times New Roman', serif; font-size:40px; margin-bottom:40px; opacity:0.7;" contenteditable>[Substantiv, maskulin]</div>
            
            <p style="font-family:var(--font-body); font-size:45px; line-height:1.4;" contenteditable>
                Der Teil deiner Arbeit, den du nicht bezahlt bekommst, sondern den sich dein Chef als Profit in die Tasche steckt.
            </p>
            
            <div style="margin-top:auto; font-size:30px; color:var(--gj-neon);">→ Swipe für Beispiel</div>
        </div>
    `,

    // 180. THEORY QUOTE (Klassiker modern)
    radQuote: `
        <div class="tpl-rad-quo h-100 flex-col" style="background:#b30000; color:white; padding:0;">
            <div style="height:50%; position:relative;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://upload.wikimedia.org/wikipedia/commons/e/e0/Rosa_Luxemburg.jpg'); filter:grayscale(100%) contrast(1.2);"></div>
                <div style="position:absolute; inset:0; background:linear-gradient(to top, #b30000 0%, transparent 80%);"></div>
            </div>
            <div style="flex:1; padding:50px; display:flex; flex-direction:column; justify-content:center;">
                <div style="font-size:120px; line-height:0.5; opacity:0.5; font-family:var(--font-headline);">“</div>
                <h1 style="font-family:var(--font-headline); font-size:60px; line-height:1.1; margin:20px 0;" contenteditable>
                    FREIHEIT IST IMMER DIE FREIHEIT DER ANDERSDENKENDEN.
                </h1>
                <div style="border-top:4px solid white; padding-top:20px; margin-top:20px; font-weight:bold; font-size:35px;" contenteditable>
                    ROSA LUXEMBURG
                </div>
            </div>
        </div>
    `,

    // 181. RADICAL VS LIBERAL (Abgrenzung Grüne)
    radComp: `
        <div class="tpl-rad-comp h-100 flex-col" style="background:white; padding:50px;">
            <h1 style="font-family:var(--font-headline); font-size:50px; text-align:center; margin-bottom:50px;">WIR VS. SYSTEM-GRÜNE</h1>
            
            <div style="flex:1; display:grid; grid-template-columns:1fr 1fr; gap:20px;">
                <div style="background:#eee; padding:30px; border-radius:20px; text-align:center;">
                    <div style="font-size:60px; margin-bottom:20px;">🌱</div>
                    <h2 style="font-size:30px; color:#666; margin-bottom:20px;">LIBERAL</h2>
                    <p style="font-size:35px; line-height:1.3;" contenteditable>
                        "Wir müssen nachhaltiger konsumieren und E-Autos fahren."
                    </p>
                </div>
                <div style="background:var(--gj-dark); color:white; padding:30px; border-radius:20px; text-align:center; border:4px solid var(--gj-neon);">
                    <div style="font-size:60px; margin-bottom:20px;">🔥</div>
                    <h2 style="font-size:30px; color:var(--gj-neon); margin-bottom:20px;">GJ OÖ</h2>
                    <p style="font-size:35px; line-height:1.3; font-weight:bold;" contenteditable>
                        "Wir müssen die Produktion vergesellschaften und den Wachstumszwang beenden."
                    </p>
                </div>
            </div>
        </div>
    `,

    // 182. CLASS STRUGGLE FLOWCHART (Einfach erklärt)
    radFlow: `
        <div class="tpl-rad-flow h-100 flex-col" style="background:var(--gj-white); padding:50px; align-items:center; justify-content:center;">
            <h1 style="font-family:var(--font-headline); font-size:50px; margin-bottom:40px;">WARUM DU ARM BIST:</h1>
            
            <div style="border:4px solid black; padding:20px; background:white; font-size:35px; border-radius:15px; width:80%; text-align:center;">
                Du arbeitest hart.
            </div>
            
            <div style="font-size:50px; font-weight:bold;">⬇️</div>
            
            <div style="border:4px solid black; padding:20px; background:white; font-size:35px; border-radius:15px; width:80%; text-align:center;">
                Dein Chef zahlt dir wenig.
            </div>
            
            <div style="font-size:50px; font-weight:bold;">⬇️</div>
            
            <div style="border:4px solid black; padding:20px; background:white; font-size:35px; border-radius:15px; width:80%; text-align:center;">
                Vermieter erhöhen Preise.
            </div>
            
            <div style="font-size:50px; font-weight:bold;">⬇️</div>
            
            <div style="background:var(--gj-neon); padding:30px; font-size:40px; font-weight:bold; border-radius:15px; width:100%; text-align:center; border:4px solid black; font-family:var(--font-headline);" contenteditable>
                LÖSUNG: KLASSENKAMPF
            </div>
        </div>
    `,

    // 183. STICKER BOMB "JOIN THE FIGHT" (Rekrutierung)
    radJoin: `
        <div class="tpl-rad-join h-100 flex-col" style="background:url('https://images.unsplash.com/photo-1594322436404-5a0526db4d13') center/cover; position:relative;">
            <div style="position:absolute; inset:0; background:rgba(0,0,0,0.6);"></div>
            
            <div style="flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center; z-index:2;">
                <div style="background:var(--gj-neon); color:black; font-family:var(--font-headline); font-size:90px; padding:10px 30px; transform:rotate(-5deg); box-shadow:10px 10px 0 black; margin-bottom:20px;" contenteditable>ORGANISIER</div>
                <div style="background:white; color:black; font-family:var(--font-headline); font-size:90px; padding:10px 30px; transform:rotate(3deg); box-shadow:10px 10px 0 black;" contenteditable>DICH!</div>
                
                <p style="color:white; font-size:40px; text-align:center; max-width:80%; margin-top:50px; text-shadow:2px 2px 0 black;" contenteditable>
                    Alleine bist du ohnmächtig. Zusammen sind wir eine Gefahr für ihr System.
                </p>
                
                <div style="margin-top:50px; border:4px solid white; color:white; padding:15px 40px; font-size:35px; font-weight:bold; border-radius:50px;">
                    Link in Bio ✊
                </div>
            </div>
        </div>
    `,

    // 184. THE ANTIFASCIST (Klare Kante)
    radAntifa: `
        <div class="tpl-rad-anti h-100 flex-col" style="background:black; color:white; padding:50px; justify-content:center; align-items:center; text-align:center;">
            <div style="border:10px solid var(--gj-neon); padding:40px; transform:rotate(-2deg);">
                <h1 style="font-family:var(--font-headline); font-size:120px; line-height:0.85; margin:0;" contenteditable>
                    KEIN<br>FUSS<br>BREIT
                </h1>
                <h2 style="font-family:var(--font-headline); font-size:50px; margin-top:20px; color:var(--gj-neon);" contenteditable>DEN FASCHISTEN</h2>
            </div>
            
            <p style="font-size:35px; margin-top:50px; max-width:80%;" contenteditable>
                Wenn Rechtsextreme marschieren, bleiben wir nicht zuhause. Wir stellen uns quer. Immer.
            </p>
        </div>
    `,

    // 185. FEMINIST STRIKE (Lila/Power)
    radFem: `
        <div class="tpl-rad-fem h-100 flex-col" style="background:var(--gj-lilac); padding:50px; color:white; position:relative; overflow:hidden;">
            <div style="position:absolute; top:-50px; right:-50px; font-size:300px; opacity:0.2;">♀</div>
            
            <div style="flex:1; display:flex; flex-direction:column; justify-content:center;">
                <h2 style="font-family:var(--font-body); font-weight:bold; font-size:40px; margin-bottom:20px; background:black; display:inline-block; padding:5px 15px;">FINTA* ONLY</h2>
                
                <h1 style="font-family:var(--font-headline); font-size:90px; line-height:1; margin:0 0 40px 0; text-shadow:5px 5px 0 black;" contenteditable>
                    DAS PATRIARCHAT<br>TÖTET.
                </h1>
                
                <p style="font-size:40px; font-weight:bold; color:black; margin-bottom:20px;" contenteditable>
                    Jeden 3. Tag ein Femizid. Wir haben keine Lust mehr auf eure "Einzelfälle".
                </p>
                
                <div style="margin-top:auto; font-size:30px; font-weight:bold;">
                    8. MÄRZ IST JEDEN TAG.
                </div>
            </div>
        </div>
    `,

    // 186. INTERSECTIONALITY (Verbindungen)
    radInter: `
        <div class="tpl-rad-int h-100 flex-col" style="background:white; padding:50px; justify-content:center;">
            <h1 style="font-family:var(--font-headline); font-size:60px; text-align:center; margin-bottom:50px; color:var(--gj-dark);">ALLES HÄNGT ZUSAMMEN</h1>
            
            <div style="position:relative; height:600px; width:100%;">
                <div class="draggable" style="position:absolute; top:50px; left:50px; background:var(--gj-lilac); padding:30px; border-radius:50%; font-weight:bold; font-size:30px; width:200px; height:200px; display:flex; align-items:center; justify-content:center; text-align:center;">Klima-<br>Krise</div>
                <div class="draggable" style="position:absolute; top:50px; right:50px; background:var(--gj-yellow); padding:30px; border-radius:50%; font-weight:bold; font-size:30px; width:200px; height:200px; display:flex; align-items:center; justify-content:center; text-align:center;">Rassismus</div>
                <div class="draggable" style="position:absolute; bottom:50px; left:30%; background:var(--gj-neon); padding:30px; border-radius:50%; font-weight:bold; font-size:30px; width:220px; height:220px; display:flex; align-items:center; justify-content:center; text-align:center;">Kapitalismus</div>
                
                <div style="position:absolute; top:150px; left:150px; width:300px; height:5px; background:black; transform:rotate(25deg); z-index:-1;"></div>
                <div style="position:absolute; top:150px; right:150px; width:300px; height:5px; background:black; transform:rotate(-25deg); z-index:-1;"></div>
            </div>
            
            <p style="text-align:center; font-size:35px; color:#666;" contenteditable>Wir kämpfen nicht für einzelne Themen. Wir kämpfen für das Ganze.</p>
        </div>
    `,

    // 187. WHO OWNS THE CITY (Enteignung)
    radOwn: `
        <div class="tpl-rad-own h-100 flex-col" style="position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b'); filter:grayscale(100%) contrast(1.5);"></div>
            <div style="position:absolute; inset:0; background:rgba(255,0,0,0.3);"></div>
            
            <div style="position:absolute; inset:0; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; padding:40px;">
                <h1 style="font-family:var(--font-headline); font-size:100px; color:white; text-shadow:4px 4px 0 black; line-height:0.9;" contenteditable>WOHNEN<br>STATT<br>PROFIT</h1>
                
                <div style="background:white; color:black; padding:20px; margin-top:40px; font-size:35px; font-weight:bold; transform:rotate(-3deg); box-shadow:10px 10px 0 black;">
                    <span contenteditable>LEERSTAND ENTEIGNEN!</span>
                </div>
            </div>
        </div>
    `,

    // 188. MENTAL HEALTH (Systemisch)
    radHealth: `
        <div class="tpl-rad-hea h-100 flex-col" style="background:#e0e0e0; padding:50px;">
            <h1 style="font-family:var(--font-headline); font-size:60px; margin-bottom:40px; line-height:1.1;">DU BIST NICHT KRANK,<br>DAS SYSTEM IST ES.</h1>
            
            <div style="flex:1; display:flex; flex-direction:column; gap:20px;">
                <div style="background:white; padding:25px; font-size:35px; border-radius:10px; border-left:10px solid #555;">
                    <span style="font-weight:bold;">Burnout?</span> <span contenteditable>Folge von Ausbeutung & Leistungsdruck.</span>
                </div>
                <div style="background:white; padding:25px; font-size:35px; border-radius:10px; border-left:10px solid #555;">
                    <span style="font-weight:bold;">Zukunftsangst?</span> <span contenteditable>Realisitsche Reaktion auf die Klimakrise.</span>
                </div>
                <div style="background:white; padding:25px; font-size:35px; border-radius:10px; border-left:10px solid #555;">
                    <span style="font-weight:bold;">Einsamkeit?</span> <span contenteditable>Resultat der Vereinzelung im Kapitalismus.</span>
                </div>
            </div>
            
            <div style="margin-top:40px; font-weight:bold; font-size:35px; color:var(--gj-dark);">
                Psychische Gesundheit ist politisch.
            </div>
        </div>
    `,

    // 189. HISTORY LESSON (Lernen aus Geschichte)
    radHist: `
        <div class="tpl-rad-his h-100 flex-col" style="background:#222; color:#eee; padding:50px; font-family:'Courier New', monospace;">
            <div style="border:2px solid #666; padding:10px; display:inline-block; margin-bottom:30px;">ARCHIV: WIDERSTAND</div>
            
            <div style="height:350px; background:#444; margin-bottom:30px; position:relative; overflow:hidden;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://upload.wikimedia.org/wikipedia/commons/2/26/Bundesarchiv_Bild_183-J0305-0600-003%2C_Berlin%2C_Generalstreik%2C_Spartakisten.jpg'); filter:sepia(50%);"></div>
            </div>
            
            <h1 style="font-family:var(--font-headline); font-size:50px; color:var(--gj-neon); margin:0;" contenteditable>1918: RÄTEREPUBLIK</h1>
            
            <p style="font-size:30px; line-height:1.4; margin-top:20px;" contenteditable>
                Schon einmal haben Arbeiter*innen gezeigt, dass es ohne Bosse geht. Wir müssen unsere Geschichte kennen, um die Zukunft zu gewinnen.
            </p>
        </div>
    `,

    // 190. SPRAY STENCIL (Aktivismus Aufruf)
    radSpray: `
        <div class="tpl-rad-spr h-100 flex-col" style="background:url('https://www.transparenttextures.com/patterns/concrete-wall.png'), #999; justify-content:center; align-items:center;">
            <div style="border:8px solid black; padding:40px; transform:rotate(2deg); -webkit-mask-image: url('https://www.transparenttextures.com/patterns/grunge-wall.png'); background:rgba(146, 206, 37, 0.9);">
                <h1 style="font-family:'Permanent Marker', cursive; font-size:100px; color:black; margin:0; line-height:0.9;" contenteditable>
                    SMASH<br>CAPITALISM
                </h1>
            </div>
            <p style="font-family:'Permanent Marker', cursive; font-size:40px; color:white; text-shadow:2px 2px 0 black; margin-top:40px;" contenteditable>
                Donnerstag, 18:00, Plenum.
            </p>
        </div>
    `,

    // 191. THE UTOPIA (Vision)
    radUtop: `
        <div class="tpl-rad-uto h-100 flex-col" style="background:linear-gradient(to bottom, #87CEEB, #e0f7fa); padding:50px;">
            <h1 style="font-family:var(--font-headline); font-size:60px; color:var(--gj-dark); text-align:center; margin-bottom:40px;">WIE WIR LEBEN KÖNNTEN</h1>
            
            <div style="background:rgba(255,255,255,0.6); padding:30px; border-radius:20px; backdrop-filter:blur(5px); flex:1; display:flex; flex-direction:column; justify-content:center; font-size:35px; gap:30px;">
                <div style="display:flex; align-items:center;">
                    <span style="font-size:50px; margin-right:20px;">🏡</span> <span contenteditable>Wohnen ist kostenlos.</span>
                </div>
                <div style="display:flex; align-items:center;">
                    <span style="font-size:50px; margin-right:20px;">⏱️</span> <span contenteditable>20-Stunden-Woche für alle.</span>
                </div>
                <div style="display:flex; align-items:center;">
                    <span style="font-size:50px; margin-right:20px;">🥕</span> <span contenteditable>Essen kommt aus der Region, nicht vom Konzern.</span>
                </div>
            </div>
            
            <div style="text-align:center; margin-top:40px; font-weight:bold; font-size:30px; color:var(--gj-dark);">
                Das ist keine Träumerei. Das ist machbar.
            </div>
        </div>
    `,

    // 192. WHY WE FIGHT (Emotional)
    radWhy: `
        <div class="tpl-rad-why h-100 flex-col" style="background:black; color:white; padding:0;">
            <div style="height:60%; position:relative;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1596791227091-689974201385'); filter:grayscale(100%);"></div>
                <div style="position:absolute; bottom:0; left:0; padding:40px;">
                    <h1 style="font-family:var(--font-headline); font-size:80px; margin:0; line-height:0.9;">WARUM WIR<br>KÄMPFEN.</h1>
                </div>
            </div>
            <div style="flex:1; padding:40px; background:var(--gj-dark);">
                <p style="font-size:38px; line-height:1.4;" contenteditable>
                    Nicht für Posten. Nicht für Likes. Sondern weil wir nicht zusehen können, wie Profitgier unsere Zukunft verbrennt.
                </p>
            </div>
        </div>
    `,

    // 193. RADICALIZE YOUR FRIENDS (How To)
    radHow: `
        <div class="tpl-rad-how h-100 flex-col" style="background:#fff; padding:50px;">
            <h1 style="font-family:var(--font-headline); font-size:50px; margin-bottom:40px; background:black; color:white; display:inline-block; padding:10px;">HOW TO: RADICALIZE</h1>
            
            <div style="flex:1; display:flex; flex-direction:column; gap:30px;">
                <div style="display:flex; align-items:center;">
                    <div style="font-size:60px; font-weight:bold; color:var(--gj-neon); margin-right:20px;">1</div>
                    <div style="font-size:35px;" contenteditable>Hör zu, wenn sie über Miete/Job klagen.</div>
                </div>
                <div style="display:flex; align-items:center;">
                    <div style="font-size:60px; font-weight:bold; color:var(--gj-neon); margin-right:20px;">2</div>
                    <div style="font-size:35px;" contenteditable>Erkläre: "Das ist kein Pech, das ist System."</div>
                </div>
                <div style="display:flex; align-items:center;">
                    <div style="font-size:60px; font-weight:bold; color:var(--gj-neon); margin-right:20px;">3</div>
                    <div style="font-size:35px;" contenteditable>Nimm sie mit zum nächsten Plenum.</div>
                </div>
            </div>
        </div>
    `,

    // 194. SOLIDARITY (Streik Support)
    radSoli: `
        <div class="tpl-rad-sol h-100 flex-col" style="background:red; color:white; padding:50px; justify-content:center; align-items:center; text-align:center;">
            <div style="border:4px solid white; padding:40px;">
                <h1 style="font-family:var(--font-headline); font-size:90px; margin:0;" contenteditable>VOLLE<br>SOLIDARITÄT</h1>
                <div style="width:100px; height:6px; background:white; margin:30px auto;"></div>
                <h2 style="font-size:40px;" contenteditable>MIT DEN STREIKENDEN<br>BEI [FIRMA]</h2>
            </div>
            <p style="font-size:35px; margin-top:40px;" contenteditable>
                Euer Kampf ist unser Kampf. Für faire Löhne und gegen Ausbeutung.
            </p>
        </div>
    `,

    // 195. QUEER LIBERATION (Anti-Norm)
    radQueer: `
        <div class="tpl-rad-que h-100 flex-col" style="background:linear-gradient(135deg, #ff0000, #ff8000, #ffff00, #008000, #0000ff, #a000c0); padding:20px;">
            <div style="background:white; height:100%; display:flex; flex-direction:column; justify-content:center; padding:50px; text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:70px; color:black; margin-bottom:30px;" contenteditable>QUEER SEIN HEISST<br>WIDERSTAND</h1>
                <p style="font-size:35px; color:#555;" contenteditable>
                    Wir wollen nicht nur die "Ehe für Alle". Wir wollen die Zerschlagung der bürgerlichen Zwansnormen.
                </p>
                <div style="margin-top:40px; font-weight:bold; font-size:30px; background:black; color:white; padding:10px; display:inline-block;">
                    STONEWALL WAS A RIOT.
                </div>
            </div>
        </div>
    `,

    // 196. MEME FORMAT (Klassisch Oben/Unten)
    radMeme: `
        <div class="tpl-rad-mem h-100 flex-col" style="background:black;">
            <div style="padding:30px; text-align:center; background:white;">
                <p style="font-family:'Arial', sans-serif; font-size:45px; font-weight:bold; margin:0;" contenteditable>WENN DIR JEMAND ERKLÄRT,<br>DASS DER MARKT DAS REGELT:</p>
            </div>
            <div style="flex:1; position:relative; overflow:hidden;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1531303862248-356d700331a6');"></div>
            </div>
        </div>
    `,

    // --- V19 VISUAL IMPACT PACK (TYPO & AESTHETIC) ---

    // 197. HYPNOTIC REPEAT (Wiederholung)
    visHypno: `
        <div class="tpl-vis-hyp h-100 flex-col" style="background:var(--gj-dark); overflow:hidden; justify-content:center; align-items:center;">
            <div style="display:flex; flex-direction:column; gap:-20px; text-align:center; transform:rotate(-5deg);">
                <div style="font-family:var(--font-headline); font-size:110px; color:transparent; -webkit-text-stroke:2px var(--gj-neon); line-height:0.8;" contenteditable>CHANGE THE SYSTEM</div>
                <div style="font-family:var(--font-headline); font-size:110px; color:transparent; -webkit-text-stroke:2px var(--gj-neon); line-height:0.8;" contenteditable>CHANGE THE SYSTEM</div>
                <div style="font-family:var(--font-headline); font-size:110px; color:var(--gj-neon); line-height:0.8;" contenteditable>CHANGE THE SYSTEM</div>
                <div style="font-family:var(--font-headline); font-size:110px; color:transparent; -webkit-text-stroke:2px var(--gj-neon); line-height:0.8;" contenteditable>CHANGE THE SYSTEM</div>
                <div style="font-family:var(--font-headline); font-size:110px; color:transparent; -webkit-text-stroke:2px var(--gj-neon); line-height:0.8;" contenteditable>CHANGE THE SYSTEM</div>
            </div>
        </div>
    `,

    // 198. THE BLOCK (Wie dein "Leben statt Hackeln" Beispiel)
    visBlock: `
        <div class="tpl-vis-blk h-100 flex-col" style="background:white; padding:50px;">
            <div style="border-bottom:4px solid black; margin-bottom:10px; padding-bottom:10px; display:flex; justify-content:space-between;">
                <span style="font-weight:bold; font-size:25px; color:var(--gj-lilac);">THEMA: ARBEIT</span>
                <span style="font-weight:bold; font-size:25px;">16.11.</span>
            </div>
            
            <div style="background:var(--gj-lilac); padding:40px; margin-bottom:20px;">
                <h1 style="font-family:var(--font-headline); font-size:90px; color:var(--gj-yellow); line-height:0.85; margin:0; text-shadow:4px 4px 0 black;" contenteditable>
                    LEBEN<br>STATT<br>HACKELN
                </h1>
                <p style="color:white; font-size:35px; margin-top:20px; font-weight:bold;" contenteditable>
                    Workshop zur Kritik der Arbeit.
                </p>
            </div>
            
            <div style="flex:1; background:black; position:relative;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac'); opacity:0.8;"></div>
            </div>
            
            <div style="background:var(--gj-yellow); padding:15px; margin-top:20px; display:flex; justify-content:space-between; font-weight:bold; font-size:30px;">
                <span contenteditable>Grünes Haus</span>
                <span contenteditable>17:00 Uhr</span>
            </div>
        </div>
    `,

    // 199. XEROX ZINE (Kopierer Look)
    visXerox: `
        <div class="tpl-vis-xer h-100 flex-col" style="background:white; filter:contrast(150%) brightness(110%);">
            <div style="position:absolute; inset:0; background-image:url('https://www.transparenttextures.com/patterns/black-felt.png'); opacity:0.1; pointer-events:none;"></div>
            
            <div style="flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center; padding:40px;">
                <div style="border:10px solid black; padding:20px; transform:rotate(2deg);">
                    <div class="g-img-bg user-image-target" style="width:500px; height:400px; background-image:url('https://images.unsplash.com/photo-1495539562728-662589e4726e'); filter:grayscale(100%) contrast(200%);"></div>
                </div>
                
                <h1 style="font-family:'Courier New', monospace; font-size:80px; text-align:center; background:black; color:white; padding:10px; margin-top:-40px; transform:rotate(-2deg); z-index:2;" contenteditable>
                    KEINE<br>ZUKUNFT?
                </h1>
                
                <p style="font-family:'Courier New', monospace; font-size:35px; text-align:center; margin-top:40px; max-width:80%;" contenteditable>
                    Wir nehmen das nicht hin. Wir organisieren den Widerstand.
                </p>
            </div>
        </div>
    `,

    // 200. SOFT FOCUS (Ästhetisch / Emotional)
    visSoft: `
        <div class="tpl-vis-sft h-100 flex-col" style="position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1504198266287-16594a975236'); filter:blur(3px);"></div>
            <div style="position:absolute; inset:0; background:rgba(0,0,0,0.4);"></div>
            
            <div style="position:absolute; inset:0; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; padding:50px;">
                <div style="border:2px solid white; padding:60px; backdrop-filter:blur(10px); background:rgba(255,255,255,0.1);">
                    <h1 style="font-family:var(--font-headline); font-size:80px; color:white; margin:0;" contenteditable>HOFFNUNG<br>IST ARBEIT.</h1>
                    <div style="width:50px; height:4px; background:var(--gj-neon); margin:30px auto;"></div>
                    <p style="font-size:35px; color:white;" contenteditable>
                        Verzweifeln kann jeder. Wir entscheiden uns fürs Handeln.
                    </p>
                </div>
            </div>
        </div>
    `,

    // 201. BRUTAL GRID (Streng & Informativ)
    visGrid: `
        <div class="tpl-vis-grd h-100 flex-col" style="background:var(--gj-white); display:grid; grid-template-columns:1fr 1fr; grid-template-rows:1fr 1fr; gap:4px; border:4px solid black; background:black;">
            <div style="background:var(--gj-neon); padding:30px; display:flex; align-items:center; justify-content:center;">
                <h1 style="font-family:var(--font-headline); font-size:60px; margin:0; text-align:center;" contenteditable>FAKTEN<br>LAGE</h1>
            </div>
            <div style="background:white; padding:30px; display:flex; align-items:center; justify-content:center; text-align:center;">
                <p style="font-size:30px;" contenteditable>2024 war das wärmste Jahr seit Beginn der Messungen.</p>
            </div>
            <div style="background:white; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1569163139599-0f4517e36f51'); filter:grayscale(100%);"></div>
            </div>
            <div style="background:black; color:white; padding:30px; display:flex; flex-direction:column; justify-content:center; text-align:center;">
                <div style="font-size:80px;">📉</div>
                <div style="font-weight:bold; font-size:30px; margin-top:10px;" contenteditable>HANDELN!</div>
            </div>
        </div>
    `,

    // 202. VERTICAL MARQUEE (Seitlicher Text)
    visMarq: `
        <div class="tpl-vis-mrq h-100" style="display:flex; background:white;">
            <div style="flex:1; position:relative;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1523580494863-6f3031224c94');"></div>
            </div>
            
            <div style="width:35%; background:var(--gj-dark); color:var(--gj-neon); display:flex; flex-direction:column; justify-content:space-between; padding:30px; text-align:center;">
                 <div style="font-size:40px; font-weight:bold;" contenteditable>12.11.</div>
                 
                 <div style="writing-mode:vertical-rl; text-orientation:mixed; font-family:var(--font-headline); font-size:90px; line-height:1; letter-spacing:5px; align-self:center;" contenteditable>
                     DEMO DAY
                 </div>
                 
                 <div style="font-size:40px; font-weight:bold;" contenteditable>LINZ</div>
            </div>
        </div>
    `,

    // 203. STICKER SLAP (Realistisch)
    visSlap: `
        <div class="tpl-vis-slp h-100 flex-col" style="position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1518099074172-2e47ee6cfdc0');"></div>
            
            <div class="draggable" style="position:absolute; top:40%; left:20%; width:600px; padding:40px; background:white; transform:rotate(-10deg); border-radius:10px; box-shadow:5px 10px 20px rgba(0,0,0,0.5); text-align:center; display:flex; flex-direction:column; align-items:center;">
                <div style="font-family:var(--font-headline); font-size:80px; line-height:0.9; color:black; margin-bottom:10px;" contenteditable>NAZIS<br>RAUS</div>
                <div style="background:black; color:white; font-size:30px; padding:5px 20px; font-weight:bold;">AUS DEN KÖPFEN</div>
                <div style="margin-top:20px; font-size:20px; color:#999; align-self:flex-end;">gj-ooe.at</div>
                
                <div style="position:absolute; bottom:0; right:0; width:60px; height:60px; background:linear-gradient(135deg, transparent 50%, rgba(0,0,0,0.1) 50%);"></div>
            </div>
        </div>
    `,

    // 204. DATA VOID (Minimalistisches Chart)
    visVoid: `
        <div class="tpl-vis-void h-100 flex-col" style="background:#f4f4f4; padding:50px; justify-content:center; align-items:center;">
            <h1 style="font-family:var(--font-headline); font-size:60px; margin-bottom:50px; text-align:center;">MEIN VERTRAUEN<br>IN DIE ÖVP</h1>
            
            <div style="width:500px; height:500px; border-radius:50%; background:var(--gj-dark); position:relative; display:flex; justify-content:center; align-items:center;">
                <div style="position:absolute; top:0; right:50%; width:50%; height:50%; background:var(--gj-neon); transform-origin:bottom right; transform:rotate(10deg); clip-path: polygon(0 100%, 100% 0, 100% 100%);"></div>
                
                <div style="position:absolute; font-size:100px;">🤡</div>
            </div>
            
            <div style="display:flex; gap:40px; margin-top:50px;">
                <div style="display:flex; align-items:center; font-size:30px;"><div style="width:30px; height:30px; background:var(--gj-dark); margin-right:10px;"></div> 0%</div>
                <div style="display:flex; align-items:center; font-size:30px;"><div style="width:30px; height:30px; background:var(--gj-neon); margin-right:10px;"></div> Auch 0%</div>
            </div>
        </div>
    `,
    
    // 205. GRADIENT FADE (Modern & Clean)
    visGrad: `
        <div class="tpl-vis-grd h-100 flex-col" style="background:linear-gradient(180deg, var(--gj-neon) 0%, white 100%); padding:60px; justify-content:space-between;">
            <div style="font-size:30px; font-weight:bold; letter-spacing:2px;">DAILY REMINDER</div>
            
            <div style="text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:100px; line-height:0.9; color:black; margin:0;" contenteditable>
                    TRINK<br>WASSER<br>&<br>SMASH<br>FASCISM
                </h1>
            </div>
            
            <div style="display:flex; justify-content:space-between; font-size:30px; font-weight:bold;">
                <span contenteditable>@gruene_jugend</span>
                <span>🌻</span>
            </div>
        </div>
    `,

    // 206. THE WINDOW (Bild im Text)
    visWin: `
        <div class="tpl-vis-win h-100 flex-col" style="background:black; justify-content:center; align-items:center; position:relative;">
            <div class="g-img-bg user-image-target" style="position:absolute; inset:0; background-image:url('https://images.unsplash.com/photo-1496307653780-42ee777d480d'); opacity:0.6;"></div>
            
            <div style="position:relative; z-index:2; text-align:center; mix-blend-mode: overlay;">
                 <h1 style="font-family:var(--font-headline); font-size:250px; color:white; line-height:0.8; margin:0; opacity:0.9;" contenteditable>WIR</h1>
                 <h1 style="font-family:var(--font-headline); font-size:250px; color:white; line-height:0.8; margin:0; opacity:0.9;" contenteditable>SIND</h1>
                 <h1 style="font-family:var(--font-headline); font-size:250px; color:white; line-height:0.8; margin:0; opacity:0.9;" contenteditable>LAUT</h1>
            </div>
            
            <div style="position:absolute; bottom:50px; background:var(--gj-neon); color:black; padding:10px 40px; font-weight:bold; font-size:40px; z-index:3;" contenteditable>
                KOMM ZUR DEMO
            </div>
        </div>
    `,

    // --- V23 PRINT & STREET PACK (Offline & Analog) ---
    // Optimiert für S/W-Drucker und billige Kopien

    // 207. A4 FLYER (Sparsam & Laut)
    printFlyer: `
        <div class="tpl-prt-fly h-100 flex-col" style="background:white; color:black; padding:40px; border:1px solid #ddd;">
            <div style="border:10px solid black; height:100%; padding:30px; display:flex; flex-direction:column; justify-content:center; text-align:center;">
                <h2 style="font-family:var(--font-body); font-size:40px; text-transform:uppercase; border-bottom:4px solid black; display:inline-block; margin:0 auto 30px auto;">GRÜNE JUGEND OÖ</h2>
                
                <h1 style="font-family:var(--font-headline); font-size:120px; line-height:0.9; margin:0 0 40px 0;" contenteditable>NAZIS<br>RAUS!</h1>
                
                <p style="font-size:40px; font-weight:bold; margin-bottom:40px;" contenteditable>
                    Kommt zur Gegendemo.<br>Wir lassen uns die Stadt nicht nehmen.
                </p>
                
                <div style="background:black; color:white; font-size:50px; padding:20px; font-weight:bold;" contenteditable>
                    SA, 14:00 • HAUPTPLATZ
                </div>
                
                <div style="margin-top:auto; display:flex; justify-content:center; align-items:center; gap:20px;">
                    <div style="width:150px; height:150px; background:black;"></div> <div style="text-align:left; font-size:25px;">
                        Scannen &<br>Gruppe beitreten.
                    </div>
                </div>
            </div>
        </div>
    `,

    // 208. SIGN-UP LISTE (Für Infostände)
    printList: `
        <div class="tpl-prt-lst h-100 flex-col" style="background:white; color:black; padding:50px;">
            <h1 style="font-family:var(--font-headline); font-size:60px; margin:0 0 10px 0;">WIR BRAUCHEN DICH.</h1>
            <p style="font-size:30px; margin-bottom:40px;">Trag dich ein für Updates & Aktivismus. (Kein Spam, versprochen)</p>
            
            <div style="border-top:4px solid black; width:100%;">
                <div style="display:flex; border-bottom:1px solid #999; padding:20px 0; font-weight:bold; font-size:25px;">
                    <div style="width:30%;">NAME</div>
                    <div style="width:40%;">NUMMER / MAIL</div>
                    <div style="width:30%;">INTERESSE</div>
                </div>
                <div style="height:80px; border-bottom:1px solid #ccc;"></div>
                <div style="height:80px; border-bottom:1px solid #ccc;"></div>
                <div style="height:80px; border-bottom:1px solid #ccc;"></div>
                <div style="height:80px; border-bottom:1px solid #ccc;"></div>
                <div style="height:80px; border-bottom:1px solid #ccc;"></div>
                <div style="height:80px; border-bottom:1px solid #ccc;"></div>
            </div>
        </div>
    `,

    // 209. SPRAY STENCIL (Schablone zum Ausschneiden)
    printStencil: `
        <div class="tpl-prt-stn h-100 flex-col" style="background:white; justify-content:center; align-items:center;">
            <div style="border:4px dashed #999; padding:20px; position:absolute; top:20px; left:20px; font-size:20px; color:#999;">✂️ An der Linie ausschneiden (Schwarz = Loch)</div>
            
            <div style="background:black; color:white; padding:50px; transform:scale(1.5);">
                <h1 style="font-family:'Archivo Black', sans-serif; font-size:100px; line-height:0.8; margin:0; letter-spacing:-5px;" contenteditable>
                    SMASH<br>THE<br>RICH
                </h1>
                <div style="margin-top:20px; border:10px solid white; width:100%; height:10px;"></div>
                <div style="font-family:'Archivo Black', sans-serif; font-size:30px; margin-top:10px; text-align:center;">GJ OÖ</div>
            </div>
        </div>
    `,

    // 210. NAMETAGS (Namensschilder für Workshops)
    printBadge: `
        <div class="tpl-prt-bdg h-100 flex-col" style="background:white; padding:50px; flex-wrap:wrap; align-content:center; justify-content:center; gap:20px;">
            <div style="width:100%; text-align:center; margin-bottom:20px; color:#999;">--- SCHNITTKANTEN ---</div>
            
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; width:100%;">
                <div style="border:2px solid black; height:300px; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
                    <div style="font-size:30px; color:var(--gj-neon); font-weight:bold; background:black; padding:5px 20px; margin-bottom:20px;">HELLO I AM</div>
                    <div style="font-family:'Permanent Marker'; font-size:60px; color:#ccc;">(Name)</div>
                </div>
                <div style="border:2px solid black; height:300px; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
                    <div style="font-size:30px; color:var(--gj-neon); font-weight:bold; background:black; padding:5px 20px; margin-bottom:20px;">HELLO I AM</div>
                    <div style="font-family:'Permanent Marker'; font-size:60px; color:#ccc;">(Name)</div>
                </div>
                <div style="border:2px solid black; height:300px; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
                    <div style="font-size:30px; color:var(--gj-neon); font-weight:bold; background:black; padding:5px 20px; margin-bottom:20px;">PRONOUNS</div>
                    <div style="font-family:'Permanent Marker'; font-size:60px; color:#ccc;">(sie/ihr)</div>
                </div>
                <div style="border:2px solid black; height:300px; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
                    <div style="font-size:30px; color:var(--gj-neon); font-weight:bold; background:black; padding:5px 20px; margin-bottom:20px;">AWARENESS</div>
                    <div style="font-family:'Permanent Marker'; font-size:60px; color:#ccc;">(Team)</div>
                </div>
            </div>
        </div>
    `,

    // --- V24 SAFETY & EMERGENCY PACK ---
    // Für Lockscreen-Hintergründe und Notfälle

    // 211. LOCKSCREEN: RECHTSHILFE (Notfallnummer)
    safeLock: `
        <div class="tpl-saf-lck h-100 flex-col" style="background:#cc0000; color:white; padding:60px; text-align:center; justify-content:center;">
            <h1 style="font-family:var(--font-headline); font-size:60px; margin-bottom:40px;">⚠️ BEI FESTNAHME</h1>
            
            <div style="background:white; color:black; padding:30px; border-radius:20px; margin-bottom:40px;">
                <div style="font-size:25px; text-transform:uppercase; font-weight:bold; color:#666;">Rechtshilfe Nummer</div>
                <div style="font-size:70px; font-weight:bold; font-family:'Courier New';" contenteditable>01 234 567</div>
            </div>
            
            <div style="text-align:left; font-size:35px; line-height:1.4;">
                <div style="margin-bottom:20px;">1. <b style="text-decoration:underline;">KEINE</b> AUSSAGE MACHEN.</div>
                <div style="margin-bottom:20px;">2. NICHTS UNTERSCHREIBEN.</div>
                <div>3. ANWALT VERLANGEN.</div>
            </div>
            
            <div style="margin-top:50px; font-size:25px; opacity:0.8;">
                (Mach das als Hintergrundbild!)
            </div>
        </div>
    `,

    // 212. RED CARD (Gegen Polizeigewalt/Übergriffe)
    safeCard: `
        <div class="tpl-saf-crd h-100 flex-col" style="background:white; padding:40px; border:20px solid red;">
            <div style="background:red; color:white; font-family:var(--font-headline); font-size:80px; text-align:center; padding:10px;">STOPP!</div>
            
            <div style="flex:1; display:flex; flex-direction:column; justify-content:center; font-size:40px; line-height:1.3; font-weight:bold;">
                <p contenteditable>Sie überschreiten gerade eine Grenze.</p>
                <p contenteditable>Ich verlange Ihre Dienstnummer.</p>
                <p contenteditable>Ich filme diesen Einsatz zu meiner Sicherheit.</p>
            </div>
            
            <div style="text-align:center; font-size:30px; color:red;">
                § Gesetzlicher Hinweis hier einfügen
            </div>
        </div>
    `,

    // 213. DEMO BUDDY CHECK (Vorher abchecken)
    safeCheck: `
        <div class="tpl-saf-chk h-100 flex-col" style="background:var(--gj-dark); color:white; padding:50px;">
            <h1 style="font-family:var(--font-headline); font-size:60px; color:var(--gj-neon); margin-bottom:30px;">BUDDY CHECK</h1>
            
            <div style="flex:1; display:flex; flex-direction:column; gap:25px; font-size:35px;">
                <div style="display:flex; align-items:center;">
                    <div style="width:40px; height:40px; border:4px solid white; margin-right:20px;"></div>
                    <span>Habe ich genug Wasser?</span>
                </div>
                <div style="display:flex; align-items:center;">
                    <div style="width:40px; height:40px; border:4px solid white; margin-right:20px;"></div>
                    <span>Ist mein Handy geladen?</span>
                </div>
                <div style="display:flex; align-items:center;">
                    <div style="width:40px; height:40px; border:4px solid white; margin-right:20px;"></div>
                    <span>Weiß wer, wo ich bin?</span>
                </div>
                <div style="display:flex; align-items:center;">
                    <div style="width:40px; height:40px; border:4px solid white; margin-right:20px;"></div>
                    <span>Notfallnummer notiert?</span>
                </div>
                <div style="display:flex; align-items:center;">
                    <div style="width:40px; height:40px; border:4px solid white; margin-right:20px;"></div>
                    <span>Ausweis dabei?</span>
                </div>
            </div>
            
            <div style="margin-top:auto; background:white; color:black; padding:20px; text-align:center; font-weight:bold; font-size:30px;">
                PASST AUFEINANDER AUF! 💚
            </div>
        </div>
    `,

    // --- V25 PROPAGANDA & STREETWEAR (Plakate & Sticker) ---
    // Fokus auf Ästhetik, die man sich gerne aufhängt/klebt.

    // 214. POSTER: SOLAR PUNK VISION (Retro-Futurismus)
    propSolar: `
        <div class="tpl-pro-sol h-100 flex-col" style="background:linear-gradient(to bottom, #FFD700, #FF8C00); position:relative; overflow:hidden;">
            <div style="position:absolute; inset:-50%; background:repeating-conic-gradient(from 0deg, rgba(255,255,255,0.4) 0deg 10deg, transparent 10deg 20deg); animation:spin 20s linear infinite;"></div>
            
            <div style="flex:1; display:flex; flex-direction:column; justify-content:flex-end; align-items:center; z-index:2; padding:40px; text-align:center;">
                <div style="width:100%; height:300px; background:var(--gj-dark); -webkit-mask-image:url('https://www.transparenttextures.com/patterns/city-skyline.png'); mask-image:url('https://www.transparenttextures.com/patterns/city-skyline.png'); margin-bottom:-50px;"></div>
                
                <div style="background:var(--gj-dark); color:var(--gj-neon); padding:20px 40px; border-radius:20px 20px 0 0; border:4px solid var(--gj-neon); border-bottom:none;">
                    <h1 style="font-family:var(--font-headline); font-size:70px; margin:0; line-height:1;" contenteditable>
                        DIE ZUKUNFT<br>WIRD GRÜN<br>GEMACHT.
                    </h1>
                </div>
                <div style="background:var(--gj-neon); color:var(--gj-dark);width:100%; padding:10px; font-weight:bold;">
                    GRÜNE JUGEND OÖ
                </div>
            </div>
        </div>
        <style>@keyframes spin { from {transform:rotate(0deg);} to {transform:rotate(360deg);}}</style>
    `,

    // 215. POSTER: BRUTALIST ANTIFA (Hart & Dreckig)
    propBrutal: `
        <div class="tpl-pro-bru h-100 flex-col" style="background:#111; color:#eee; padding:40px; justify-content:center; align-items:center;">
            <div style="border:20px solid red; padding:40px; transform:rotate(-2deg); background:url('https://www.transparenttextures.com/patterns/grunge-wall.png'); mix-blend-mode:lighten;">
                <h1 style="font-family:'Archivo Black', sans-serif; font-size:120px; line-height:0.85; margin:0; letter-spacing:-5px; text-align:center;" contenteditable>
                    KEINEN<br>MILLIMETER<br>NACH<br><span style="color:red;-webkit-text-stroke:2px white;">RECHTS.</span>
                </h1>
            </div>
            <div style="margin-top:40px; font-family:'Courier New'; border-top:4px solid red; padding-top:20px; width:80%; text-align:center; font-size:30px;">
                <span contenteditable>WIEDERSTAND IST PFLICHT.</span> // GJ OÖ
            </div>
        </div>
    `,

    // 216. POSTER: THE FLOWER RIOT (Collage Kunst)
    propFlower: `
        <div class="tpl-pro-flo h-100 flex-col" style="background:#f0f0f0; position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1556911220-e15b29be8c8f'); filter:grayscale(100%) contrast(150%); opacity:0.2;"></div>
            
            <div style="position:absolute; top:20%; left:10%; font-size:300px; filter:drop-shadow(10px 10px 0 black);">🌻</div>
            <div style="position:absolute; bottom:20%; right:10%; font-size:200px; transform:rotate(20deg);">🔥</div>
            
            <div style="position:absolute; inset:0; display:flex; flex-direction:column; justify-content:center; align-items:center;">
                <div style="background:black; color:white; padding:10px 40px; font-family:'Permanent Marker'; font-size:50px; transform:rotate(-5deg);">FIGHT FOR</div>
                <h1 style="font-family:var(--font-headline); font-size:120px; color:black; text-shadow:5px 5px 0 var(--gj-neon); margin:0; transform:rotate(3deg);" contenteditable>CLIMATE<br>JUSTICE</h1>
            </div>
        </div>
    `,

    // 217. STICKER: HELLO MY NAME IS (Klassiker)
    stickHello: `
        <div class="tpl-stk-hel h-100 flex-col" style="background:#eee; justify-content:center; align-items:center; padding:40px;">
            <div style="background:white; width:600px; height:400px; border-radius:20px; overflow:hidden; border:4px solid black; box-shadow:10px 10px 20px rgba(0,0,0,0.3);">
                <div style="background:red; color:white; padding:10px; text-align:center; font-weight:bold; font-size:40px; border-bottom:4px solid black;">
                    HELLO MY NAME IS
                </div>
                <div style="height:250px; display:flex; justify-content:center; align-items:center; font-family:'Permanent Marker'; font-size:90px; color:black;">
                    <span contenteditable>Aktivist*in</span>
                </div>
                <div style="background:red; height:30px; border-top:4px solid black;"></div>
            </div>
        </div>
    `,

    // 218. STICKER: STREETWEAR LABEL (Clean)
    stickBrand: `
        <div class="tpl-stk-brd h-100 flex-col" style="background:#333; justify-content:center; align-items:center; padding:40px;">
            <div style="background:white; width:700px; height:250px; border:6px solid black; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; padding:20px;">
                <div style="font-family:var(--font-headline); font-size:50px; font-weight:bold; letter-spacing:2px;">ANTIFASCIST<br>ACTION CLUB</div>
                <div style="width:100%; height:4px; background:black; margin:15px 0;"></div>
                <div style="font-family:'Courier New'; font-size:25px;">EST. 2017 • LINZ CHAPTER • GJ OÖ</div>
            </div>
        </div>
    `,

    // 219. STICKER: HOLOGRAPHIC GLITCH (Modern)
    stickHolo: `
        <div class="tpl-stk-hol h-100 flex-col" style="background:#111; justify-content:center; align-items:center; padding:40px;">
            <div style="width:500px; height:500px; border-radius:50%; background:linear-gradient(135deg, #ff00cc, #3333ff, #00ffcc, #ffff00); display:flex; justify-content:center; align-items:center; border:10px solid white; box-shadow:0 0 50px rgba(255,255,255,0.3);">
                <div style="text-align:center; mix-blend-mode:overlay;">
                    <div style="font-family:'Courier New'; font-weight:bold; font-size:40px; color:white;">SYSTEM</div>
                    <h1 style="font-family:var(--font-headline); font-size:90px; color:white; line-height:0.9; text-shadow:3px 0 red, -3px 0 blue;">CHANGE<br>LOADING</h1>
                    <div style="font-size:50px; margin-top:20px;">█ █ █ ▒ ▒</div>
                </div>
            </div>
        </div>
    `,

    // 220. DEV MODE (Das 5400 Zeilen Special)
    devMatrix: `
        <div class="tpl-dev-mtx h-100 flex-col" style="background:black; overflow:hidden; position:relative;">
            <div style="position:absolute; inset:0; font-family:'Courier New', monospace; color:#0F0; font-size:20px; line-height:1; opacity:0.5; overflow:hidden; word-break:break-all;">
                010101010010101010101010100101010101010010101010101010010101
                101010100101010101010101010100101010101010010101010101001010
                001010101010010101010101001010101010100101010101001010101010
                101010100101010101010101010100101010101010010101010101001010
                010101010010101010101010100101010101010010101010101010010101
                SYSTEM_OVERRIDE_GJ_STUDIO_V25_LOADED_SUCCESSFULLY_5400_LINES
                010101010010101010101010100101010101010010101010101010010101
                101010100101010101010101010100101010101010010101010101001010
            </div>
            
            <div style="z-index:2; border:4px solid #0F0; padding:40px; background:rgba(0,0,0,0.8); text-align:center;">
                <h1 style="font-family:'Courier New', monospace; color:#0F0; font-size:80px; text-shadow:0 0 10px #0F0; margin:0;" contenteditable>
                    HACK THE<br>SYSTEM
                </h1>
                <div style="width:100%; height:2px; background:#0F0; margin:20px 0;"></div>
                <p style="font-family:'Courier New', monospace; color:#0F0; font-size:30px;" contenteditable>
                    Lines of Code: 5.400<br>Status: ONLINE<br>Mission: REVOLUTION
                </p>
            </div>
        </div>
    `,

    // --- V26 STREET ART & SUBVERSION PACK ---

    // 221. THE EYE TEST (Sehtest beim Optiker)
    artEye: `
        <div class="tpl-art-eye h-100 flex-col" style="background:white; color:black; padding:40px; text-align:center; align-items:center;">
            <div style="font-size:20px; letter-spacing:10px; margin-bottom:20px;">SEHTEST</div>
            
            <div style="font-family:'Times New Roman', serif; font-weight:bold; line-height:1.2;">
                <div style="font-size:200px;" contenteditable>A</div>
                <div style="font-size:150px;" contenteditable>C A B</div>
                <div style="font-size:100px;" contenteditable>S M A S H</div>
                <div style="font-size:70px;" contenteditable>C A P I T A L I S M</div>
                <div style="font-size:40px; color:red;" contenteditable>BEFORE IT DESTROYS US</div>
                <div style="font-size:20px; margin-top:20px;" contenteditable>Wenn Sie das nicht lesen können, sind Sie blind auf dem linken Auge.</div>
            </div>
            
            <div style="margin-top:auto; border-top:2px solid black; width:100%; padding-top:10px;">GJ OÖ</div>
        </div>
    `,

    // 222. THE RECEIPT (Die Rechnung für den Kapitalismus)
    artBill: `
        <div class="tpl-art-bil h-100 flex-col" style="background:#eee; justify-content:center; align-items:center; padding:40px;">
            <div style="background:white; width:500px; padding:40px; box-shadow:0 10px 30px rgba(0,0,0,0.1); font-family:'Courier New', monospace; clip-path: polygon(0 0, 100% 0, 100% 100%, 95% 98%, 90% 100%, 85% 98%, 80% 100%, 75% 98%, 70% 100%, 65% 98%, 60% 100%, 55% 98%, 50% 100%, 45% 98%, 40% 100%, 35% 98%, 30% 100%, 25% 98%, 20% 100%, 15% 98%, 10% 100%, 5% 98%, 0 100%);">
                <div style="text-align:center; margin-bottom:20px;">
                    <div style="font-size:40px; font-weight:bold;">RECHNUNG</div>
                    <div>#2025-ENDGAME</div>
                </div>
                <div style="border-bottom:2px dashed black; margin-bottom:20px;"></div>
                
                <div style="font-size:25px; line-height:1.5;">
                    <div style="display:flex; justify-content:space-between;"><span contenteditable>Klimazerstörung</span> <span>$$$</span></div>
                    <div style="display:flex; justify-content:space-between;"><span contenteditable>Ausbeutung</span> <span>$$$</span></div>
                    <div style="display:flex; justify-content:space-between;"><span contenteditable>Zukunft</span> <span>SOLD</span></div>
                </div>
                
                <div style="border-bottom:2px dashed black; margin:20px 0;"></div>
                
                <div style="display:flex; justify-content:space-between; font-size:35px; font-weight:bold;">
                    <span>TOTAL:</span>
                    <span style="color:red;">UNBEZAHLBAR</span>
                </div>
                
                <div style="text-align:center; margin-top:40px; font-size:20px;">
                    Zahlbar durch: Jugend.<br>Vielen Dank für Ihren Einkauf.
                </div>
            </div>
        </div>
    `,

    // 223. MISSING PERSON (Vermisstenanzeige)
    artMiss: `
        <div class="tpl-art-mis h-100 flex-col" style="background:white; color:black; padding:40px; border:1px solid #ccc;">
            <div style="background:red; color:white; font-family:var(--font-headline); font-size:100px; text-align:center; padding:10px;">MISSING</div>
            
            <div style="flex:1; display:flex; flex-direction:column; align-items:center; padding:20px;">
                <div style="width:100%; height:400px; background:#ddd; border:4px solid black; margin-bottom:20px; display:flex; justify-content:center; align-items:center; color:#888;">
                    <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1594322436404-5a0526db4d13'); filter:grayscale(100%);"></div>
                </div>
                
                <h1 style="font-family:'Courier New'; font-weight:bold; font-size:50px; margin:0;" contenteditable>POLITISCHE<br>VERANTWORTUNG</h1>
                
                <p style="font-size:30px; text-align:center; margin-top:20px;" contenteditable>
                    Zuletzt gesehen: Vor der Wahl.<br>
                    Besondere Merkmale: Rückgratlos, käuflich.
                </p>
            </div>
            
            <div style="border-top:4px dashed black; display:flex; justify-content:space-between; padding-top:10px;">
                <div style="border-right:2px dashed black; padding:10px; font-size:20px; transform:rotate(5deg);">GJ OÖ</div>
                <div style="border-right:2px dashed black; padding:10px; font-size:20px; transform:rotate(5deg);">GJ OÖ</div>
                <div style="border-right:2px dashed black; padding:10px; font-size:20px; transform:rotate(5deg);">GJ OÖ</div>
                <div style="padding:10px; font-size:20px; transform:rotate(5deg);">GJ OÖ</div>
            </div>
        </div>
    `,

    // 224. ERROR 404 (Blue Screen of Death)
    artBsod: `
        <div class="tpl-art-bso h-100 flex-col" style="background:#0000AA; color:white; padding:60px; font-family:'Courier New', monospace;">
            <div style="background:white; color:#0000AA; display:inline-block; font-weight:bold; padding:0 10px; margin-bottom:40px;">Windows</div>
            
            <h1 style="font-size:50px; margin-bottom:40px;">A problem has been detected and Democracy has been shut down to prevent damage to the rich.</h1>
            
            <div style="font-size:35px; line-height:1.5;">
                ERROR_CODE: FPÖ_ÖVP_COALITION<br><br>
                
                If this is the first time you've seen this error screen, restart your resistance.<br>
                If this screen appears again, follow these steps:<br><br>
                
                1. Organise.<br>
                2. Strike.<br>
                3. Overcome.<br>
            </div>
            
            <div style="margin-top:auto; animation:blink 1s infinite;">_</div>
        </div>
        <style>@keyframes blink{50%{opacity:0;}}</style>
    `,

    // 225. NUTRITION FACTS (Inhaltsstoffe)
    artNutri: `
        <div class="tpl-art-nut h-100 flex-col" style="background:white; padding:50px; justify-content:center; align-items:center;">
            <div style="border:4px solid black; padding:20px; width:600px; font-family:'Helvetica', sans-serif;">
                <h1 style="font-size:60px; margin:0; border-bottom:10px solid black;">Nutrition Facts</h1>
                <div style="font-size:30px; border-bottom:2px solid black; padding:5px 0;">Serving Size: 1 Election</div>
                <div style="font-size:25px; font-weight:bold; padding:10px 0; border-bottom:8px solid black;">Amount Per Serving</div>
                
                <div style="display:flex; justify-content:space-between; font-size:35px; border-bottom:2px solid black; padding:5px 0;">
                    <b>Empty Promises</b> <span>100%</span>
                </div>
                <div style="display:flex; justify-content:space-between; font-size:35px; border-bottom:2px solid black; padding:5px 0;">
                    <b>Racism</b> <span>High</span>
                </div>
                <div style="display:flex; justify-content:space-between; font-size:35px; border-bottom:2px solid black; padding:5px 0;">
                    <b>Corporate Greed</b> <span>200g</span>
                </div>
                <div style="display:flex; justify-content:space-between; font-size:35px; border-bottom:8px solid black; padding:5px 0; color:var(--gj-neon);">
                    <b>Real Change</b> <span>0%</span>
                </div>
                
                <div style="font-size:25px; margin-top:20px;">
                    INGREDIENTS: Corruption, Lobbyism, Hate, Incompetence.
                </div>
            </div>
        </div>
    `,

    // 226. HAZARD SIGN (Warnschild)
    artHaz: `
        <div class="tpl-art-haz h-100 flex-col" style="background:#FFD700; color:black; padding:40px; text-align:center; justify-content:center;">
            <div style="position:absolute; top:0; left:0; width:100%; height:50px; background:repeating-linear-gradient(45deg, black, black 20px, #FFD700 20px, #FFD700 40px);"></div>
            <div style="position:absolute; bottom:0; left:0; width:100%; height:50px; background:repeating-linear-gradient(45deg, black, black 20px, #FFD700 20px, #FFD700 40px);"></div>
            
            <div style="border:10px solid black; padding:40px; background:var(--gj-yellow);">
                <div style="font-size:150px;">☣️</div>
                <h1 style="font-family:'Arial Black', sans-serif; font-size:100px; line-height:0.9; margin:20px 0;" contenteditable>TOXIC<br>SYSTEM</h1>
                <p style="font-size:40px; font-weight:bold;" contenteditable>
                    WARNUNG: Verursacht Armut<br>und Klimakollaps.
                </p>
                <div style="background:black; color:white; font-size:40px; padding:10px; margin-top:30px; font-weight:bold;">
                    DO NOT ENTER
                </div>
            </div>
        </div>
    `,

    // 227. THE BLUEPRINT (Technischer Plan)
    artBlue: `
        <div class="tpl-art-blu h-100 flex-col" style="background:#003366; color:white; padding:40px; font-family:'Courier New', monospace;">
            <div style="position:absolute; inset:0; background-image:linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px); background-size:50px 50px; opacity:0.1;"></div>
            
            <div style="border:4px solid white; height:100%; padding:30px; position:relative;">
                <div style="border-bottom:2px solid white; padding-bottom:10px; display:flex; justify-content:space-between; font-size:25px;">
                    <span>PROJECT: REVOLUTION</span>
                    <span>FIG. 1.0</span>
                </div>
                
                <div style="flex:1; display:flex; justify-content:center; align-items:center;">
                    <div style="border:4px solid white; width:300px; height:300px; border-radius:50%; display:flex; justify-content:center; align-items:center; position:relative;">
                        <div style="position:absolute; width:100%; height:2px; background:white;"></div>
                        <div style="position:absolute; height:100%; width:2px; background:white;"></div>
                        <div style="font-size:40px; background:#003366; padding:10px; z-index:2;">TARGET</div>
                    </div>
                </div>
                
                <div style="border:2px solid white; padding:20px; width:400px;">
                    <div>STATUS: IN PROGRESS</div>
                    <div>AGENT: GRÜNE JUGEND</div>
                    <div>OBJ: SYSTEM CHANGE</div>
                </div>
            </div>
        </div>
    `,

    // 228. TAROT CARD (Die Zukunft)
    artTarot: `
        <div class="tpl-art-tar h-100 flex-col" style="background:#222; justify-content:center; align-items:center; padding:40px;">
            <div style="background:#e0c090; width:500px; height:800px; border:10px solid black; border-radius:20px; display:flex; flex-direction:column; align-items:center; padding:20px; position:relative; box-shadow:0 0 50px rgba(0,0,0,0.5);">
                <div style="font-family:'Times New Roman', serif; font-size:40px; font-weight:bold; margin-bottom:20px;">XVI</div>
                
                <div style="border:4px solid black; width:100%; height:500px; margin-bottom:20px; background:url('https://images.unsplash.com/photo-1469334031218-e382a71b716b') center/cover; filter:sepia(100%);"></div>
                
                <h1 style="font-family:'Times New Roman', serif; font-size:60px; margin:0;" contenteditable>THE TOWER</h1>
                <p style="font-size:25px; text-align:center; font-style:italic;" contenteditable>
                    Zerstörung des Alten.<br>Platz für Neues.
                </p>
            </div>
        </div>
    `,

    // 229. THERMAL VISION (Wir sehen euch)
    artTherm: `
        <div class="tpl-art-thm h-100 flex-col" style="background:black; position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1577985848726-5b4d4586d525'); filter:contrast(150%) brightness(120%);"></div>
            
            <div style="position:absolute; inset:0; background:linear-gradient(to bottom, red, yellow, blue); mix-blend-mode:color;"></div>
            <div style="position:absolute; inset:0; background:linear-gradient(to bottom, red, yellow, blue); mix-blend-mode:overlay; opacity:0.5;"></div>
            
            <div style="position:absolute; inset:0; display:flex; justify-content:center; align-items:center;">
                <div style="border:4px solid white; padding:20px; color:white; font-family:'Courier New'; text-align:center;">
                    <div style="font-size:80px;">[ REC ]</div>
                    <h1 style="font-size:60px; margin:20px 0;" contenteditable>WE SEE YOU</h1>
                    <div style="font-size:30px;">THE 1% CAN'T HIDE</div>
                </div>
            </div>
            
            <div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); width:100px; height:100px; border:2px solid white; border-radius:50%;"></div>
        </div>
    `,

    // 230. PLASTIC WRAPPED (Erstickende Welt)
    artWrap: `
        <div class="tpl-art-wrp h-100 flex-col" style="background:white; position:relative;">
             <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1621274403997-37aace184f49');"></div>
             
             <div style="position:absolute; inset:0; background:url('https://www.transparenttextures.com/patterns/crinkled-paper.png'); opacity:0.3; filter:invert(1);"></div>
             <div style="position:absolute; inset:0; background:linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 50%, rgba(255,255,255,0.2) 100%); pointer-events:none;"></div>
             
             <div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); background:white; padding:30px 60px; text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.2);">
                 <h1 style="font-family:'Helvetica', sans-serif; font-weight:bold; font-size:70px; margin:0;" contenteditable>PLASTIC<br>WORLD</h1>
                 <div style="margin-top:20px; font-size:30px; color:red; font-weight:bold;">REMOVE BEFORE FLIGHT</div>
             </div>
        </div>
    `,

    // --- V27 VORSTANDS-VORSTELLUNG (BOARD MEMBER PACK) ---

    // ==========================================
    // 1. LANDESSPRECHER*IN (LSP) - Das Gesicht
    // ==========================================
    
    // LSP 1: THE LEADER (Seriös, Großes Bild)
    boardLSP1: `
        <div class="tpl-brd-lsp1 h-100 flex-col" style="background:var(--gj-dark); color:white; padding:0;">
            <div style="height:60%; position:relative;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2');"></div>
                <div style="position:absolute; bottom:0; left:0; width:100%; background:linear-gradient(to top, var(--gj-dark), transparent); height:150px;"></div>
            </div>
            <div style="flex:1; padding:40px; display:flex; flex-direction:column; justify-content:center;">
                <div style="background:var(--gj-neon); color:black; align-self:flex-start; padding:5px 20px; font-weight:bold; font-size:30px; margin-bottom:20px;">LANDESSPRECHERIN</div>
                <h1 style="font-family:var(--font-headline); font-size:90px; line-height:0.9; margin:0 0 20px 0;" contenteditable>VORNAME<br>NACHNAME</h1>
                <p style="font-size:35px; color:#ccc; line-height:1.4;" contenteditable>
                    "Wir werden nicht aufhören zu kämpfen, bis das gute Leben für alle Realität ist."
                </p>
            </div>
        </div>
    `,

    // LSP 2: THE ACTIVIST (Laut, Megafon-Vibe)
    boardLSP2: `
        <div class="tpl-brd-lsp2 h-100 flex-col" style="background:var(--gj-neon); color:black; padding:40px; justify-content:center;">
            <div style="border:10px solid black; height:100%; position:relative; display:flex; flex-direction:column; justify-content:flex-end; padding:40px;">
                <div class="g-img-bg user-image-target" style="position:absolute; top:0; left:0; width:100%; height:70%; opacity:0.8; mix-blend-mode:multiply; background-image:url('https://images.unsplash.com/photo-1531303862248-356d700331a6');"></div>
                
                <div style="position:relative; z-index:2;">
                    <h1 style="font-family:var(--font-headline); font-size:110px; line-height:0.85; margin:0; text-shadow:4px 4px 0 white;" contenteditable>NEUE<br>SPITZE.</h1>
                    <div style="background:black; color:white; display:inline-block; font-size:40px; padding:10px 30px; margin-top:30px; font-weight:bold;" contenteditable>
                        VORNAME NACHNAME
                    </div>
                    <div style="margin-top:15px; font-weight:bold; font-size:30px;">LANDESSPRECHER*IN</div>
                </div>
            </div>
        </div>
    `,

    // LSP 3: THE VISION (Editorial Style)
    boardLSP3: `
        <div class="tpl-brd-lsp3 h-100 flex-col" style="background:white; padding:50px; display:grid; grid-template-columns:1fr 1fr; gap:40px;">
            <div style="position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1580489944761-15a19d654956'); border-radius:20px;"></div>
                 <div style="position:absolute; bottom:30px; left:-30px; background:var(--gj-lilac); color:white; padding:15px 40px; font-family:var(--font-headline); font-size:40px; transform:rotate(-5deg); box-shadow:10px 10px 0 black;">LSP</div>
            </div>
            <div style="display:flex; flex-direction:column; justify-content:center;">
                <h1 style="font-family:var(--font-headline); font-size:80px; margin:0 0 30px 0; color:var(--gj-dark);" contenteditable>HI, ICH BIN<br>DANA.</h1>
                
                <div style="font-size:30px; font-weight:bold; margin-bottom:10px; color:var(--gj-neon); background:black; display:inline-block; padding:5px 10px;">MEINE VISION:</div>
                <p style="font-size:30px; line-height:1.4; color:#555;" contenteditable>
                    Kein Fußbreit dem Faschismus. Ich trete an, um Oberösterreich progressiver, lauter und gerechter zu machen.
                </p>
                
                <div style="margin-top:40px; border-top:2px solid #ddd; padding-top:20px; display:flex; gap:20px; font-size:25px; color:#999;">
                    <span>@insta_handle</span>
                    <span>📍 Linz</span>
                </div>
            </div>
        </div>
    `,


    // ==========================================
    // 2. GESCHÄFTSFÜHRUNG (GF) - Die Orga
    // ==========================================

    // GF 1: THE MANAGER (Checkliste & Skills)
    boardGF1: `
        <div class="tpl-brd-gf1 h-100 flex-col" style="background:#f4f4f4; padding:50px;">
            <div style="border-bottom:4px solid var(--gj-dark); padding-bottom:20px; margin-bottom:40px; display:flex; justify-content:space-between; align-items:end;">
                <h1 style="font-family:var(--font-headline); font-size:70px; margin:0;">GESCHÄFTS<br>FÜHRUNG</h1>
                <div style="font-size:30px; font-weight:bold; color:var(--gj-dark);" contenteditable>VORNAME N.</div>
            </div>
            
            <div style="flex:1; display:grid; grid-template-columns:1.5fr 1fr; gap:40px;">
                <div style="display:flex; flex-direction:column; gap:20px;">
                    <div style="background:white; padding:20px; border-radius:10px; display:flex; align-items:center; font-size:30px;"><span style="color:var(--gj-neon); margin-right:15px;">✔</span> <span contenteditable>Finanzen & Budget</span></div>
                    <div style="background:white; padding:20px; border-radius:10px; display:flex; align-items:center; font-size:30px;"><span style="color:var(--gj-neon); margin-right:15px;">✔</span> <span contenteditable>Struktur & Orga</span></div>
                    <div style="background:white; padding:20px; border-radius:10px; display:flex; align-items:center; font-size:30px;"><span style="color:var(--gj-neon); margin-right:15px;">✔</span> <span contenteditable>Awareness Team</span></div>
                    <div style="margin-top:auto; font-style:italic; font-size:30px; color:#666;" contenteditable>"Ich halte den Laden am Laufen."</div>
                </div>
                <div style="position:relative;">
                    <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1551836022-d5d88e9218df'); border-radius:20px;"></div>
                </div>
            </div>
        </div>
    `,

    // GF 2: WORK MODE (Action Shot)
    boardGF2: `
        <div class="tpl-brd-gf2 h-100 flex-col" style="position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1522071820081-009f0129c71c'); filter:grayscale(100%);"></div>
            <div style="position:absolute; inset:0; background:rgba(146, 206, 37, 0.8);"></div>
            
            <div style="position:absolute; bottom:50px; left:50px; border:10px solid black; background:white; padding:40px; transform:rotate(-2deg); max-width:80%;">
                <div style="font-size:30px; font-weight:bold; letter-spacing:2px; margin-bottom:10px;">GESCHÄFTSFÜHRUNG</div>
                <h1 style="font-family:var(--font-headline); font-size:80px; margin:0; line-height:0.9;" contenteditable>ORGANIZE<br>OR DIE.</h1>
                <p style="font-size:35px; margin-top:20px;" contenteditable>
                    Politik braucht Struktur. Ich sorge dafür, dass wir handlungsfähig bleiben.
                </p>
            </div>
        </div>
    `,

    // GF 3: MINIMAL (Kontakt Fokus)
    boardGF3: `
        <div class="tpl-brd-gf3 h-100 flex-col" style="background:var(--gj-dark); color:white; justify-content:center; align-items:center; padding:40px; text-align:center;">
            <div style="width:350px; height:350px; border-radius:50%; border:10px solid var(--gj-neon); overflow:hidden; margin-bottom:40px;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1544005313-94ddf0286df2');"></div>
            </div>
            
            <h1 style="font-family:var(--font-headline); font-size:80px; margin:0;" contenteditable>VORNAME NACHNAME</h1>
            <div style="font-family:'Courier New'; color:var(--gj-neon); font-size:40px; margin-bottom:40px;">GESCHÄFTSFÜHRUNG</div>
            
            <div style="background:rgba(255,255,255,0.1); padding:20px 40px; border-radius:50px; font-size:35px;">
                📧 gf@gruene-jugend-ooe.at
            </div>
        </div>
    `,


    // ==========================================
    // 3. FINANZREFERENT*IN - Das Geld
    // ==========================================

    // FIN 1: THE BANK (Vertrauen & Zahlen)
    boardFin1: `
        <div class="tpl-brd-fin1 h-100 flex-col" style="background:#003366; color:white; padding:50px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <div style="font-family:var(--font-headline); font-size:50px; color:#87CEEB;">FINANZEN</div>
                <div style="font-size:80px;">📉</div>
            </div>
            
            <div style="flex:1; display:flex; align-items:center; gap:40px;">
                <div style="flex:1; height:80%; background:black; position:relative;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1556742049-0cfed4f7a07d'); opacity:0.8;"></div>
                </div>
                <div style="flex:1;">
                    <h1 style="font-family:var(--font-headline); font-size:70px; line-height:1; margin-bottom:30px;" contenteditable>EURE BEITRÄGE<br>IN GUTEN HÄNDEN.</h1>
                    <p style="font-size:30px; line-height:1.4; color:#ccc;" contenteditable>
                        Transparenz ist mir wichtig. Ich sorge dafür, dass jeder Euro in den Aktivismus fließt, nicht in die Bürokratie.
                    </p>
                    <div style="margin-top:30px; font-weight:bold; font-size:35px; color:#87CEEB;" contenteditable>
                        - Vorname, Finanzref.
                    </div>
                </div>
            </div>
        </div>
    `,

    // FIN 2: THE MEME (Moneten)
    boardFin2: `
        <div class="tpl-brd-fin2 h-100 flex-col" style="background:var(--gj-yellow); justify-content:center; align-items:center; padding:40px;">
            <div style="background:white; padding:40px; border:6px solid black; box-shadow:20px 20px 0 black; text-align:center; transform:rotate(2deg);">
                <div style="font-size:100px;">💸</div>
                <h1 style="font-family:var(--font-headline); font-size:60px; margin:20px 0;" contenteditable>MONETEN-<br>MEISTER*IN</h1>
                
                <div style="width:100%; height:4px; background:black; margin:20px 0;"></div>
                
                <div style="display:flex; justify-content:center; gap:20px; align-items:center;">
                    <div style="width:100px; height:100px; background:#ccc; border-radius:50%; overflow:hidden; border:2px solid black;">
                        <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1599566150163-29194dcaad36');"></div>
                    </div>
                    <div style="font-size:35px; font-weight:bold;" contenteditable>Vorname Nachname</div>
                </div>
            </div>
        </div>
    `,

    // FIN 3: TRANSPARENCY (Clean Chart)
    boardFin3: `
        <div class="tpl-brd-fin3 h-100 flex-col" style="background:white; padding:50px;">
            <h1 style="font-family:var(--font-headline); font-size:70px; color:var(--gj-dark); margin:0 0 40px 0;">FINANZREFERENZ</h1>
            
            <div style="flex:1; display:grid; grid-template-columns:1fr 1fr; gap:40px;">
                <div style="background:#eee; position:relative;">
                    <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40'); filter:grayscale(100%);"></div>
                </div>
                <div style="display:flex; flex-direction:column; justify-content:center; gap:20px;">
                    <div style="font-size:30px; font-weight:bold;">MEINE ZIELE:</div>
                    <div style="border-left:6px solid var(--gj-neon); padding-left:20px; font-size:30px;" contenteditable>100% Transparenz</div>
                    <div style="border-left:6px solid var(--gj-neon); padding-left:20px; font-size:30px;" contenteditable>Faire Budgetverteilung</div>
                    <div style="border-left:6px solid var(--gj-neon); padding-left:20px; font-size:30px;" contenteditable>Spendenakquise</div>
                    
                    <div style="margin-top:auto; font-size:80px; font-weight:bold; color:#eee;">€€€</div>
                </div>
            </div>
        </div>
    `,


    // ==========================================
    // 4. WEITERE VORSTANDSMITGLIEDER - Das Team
    // ==========================================

    // MEM 1: STECKBRIEF (Fun Facts)
    boardMem1: `
        <div class="tpl-brd-mem1 h-100 flex-col" style="background:var(--gj-lilac); padding:50px; color:white;">
            <div style="display:flex; gap:40px; height:100%;">
                <div style="flex:1; background:black; border:4px solid white; position:relative;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1517841905240-472988babdf9');"></div>
                </div>
                <div style="flex:1; display:flex; flex-direction:column;">
                    <h1 style="font-family:var(--font-headline); font-size:70px; line-height:0.9; margin:0 0 30px 0;" contenteditable>VORNAME<br>NACHNAME</h1>
                    
                    <div style="background:rgba(0,0,0,0.2); padding:20px; margin-bottom:10px; border-radius:10px;">
                        <div style="font-size:25px; opacity:0.7;">THEMA</div>
                        <div style="font-size:35px; font-weight:bold;" contenteditable>Bildung & Antifa</div>
                    </div>
                    <div style="background:rgba(0,0,0,0.2); padding:20px; margin-bottom:10px; border-radius:10px;">
                        <div style="font-size:25px; opacity:0.7;">FUN FACT</div>
                        <div style="font-size:35px; font-weight:bold;" contenteditable>Kann 30 Plakate in 5min kleben.</div>
                    </div>
                    <div style="background:rgba(0,0,0,0.2); padding:20px; margin-bottom:10px; border-radius:10px;">
                        <div style="font-size:25px; opacity:0.7;">MEIN SPRUCH</div>
                        <div style="font-size:35px; font-weight:bold; font-style:italic;" contenteditable>"Alerta!"</div>
                    </div>
                </div>
            </div>
        </div>
    `,

    // MEM 2: POLAROID (Persönlich & Nah)
    boardMem2: `
        <div class="tpl-brd-mem2 h-100 flex-col" style="background:url('https://www.transparenttextures.com/patterns/cork-board.png'), #b8860b; justify-content:center; align-items:center; padding:40px;">
            <div style="background:white; padding:20px 20px 80px 20px; transform:rotate(-3deg); box-shadow:0 10px 30px rgba(0,0,0,0.3); text-align:center;">
                <div style="width:500px; height:500px; background:#ddd; margin-bottom:30px; position:relative;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1534528741775-53994a69daeb');"></div>
                </div>
                
                <h2 style="font-family:'Permanent Marker', cursive; font-size:60px; color:black; margin:0;" contenteditable>Vorname</h2>
                <p style="font-family:'Courier New'; font-size:30px; margin-top:10px;" contenteditable>Weiteres Mitglied</p>
                
                <div style="position:absolute; top:-20px; left:50%; transform:translateX(-50%); width:150px; height:50px; background:rgba(255,0,0,0.5); border:1px solid rgba(255,0,0,0.2);"></div>
            </div>
        </div>
    `,

    // MEM 3: TEAM GRID (Gruppenfoto Style)
    boardMem3: `
        <div class="tpl-brd-mem3 h-100 flex-col" style="background:white; padding:40px;">
            <div style="border:4px solid var(--gj-neon); height:100%; padding:30px; display:flex; flex-direction:column; align-items:center; text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:50px; margin-bottom:30px; background:var(--gj-neon); padding:5px 20px;">WEITERE MITGLIEDER</h1>
                
                <div style="flex:1; width:100%; position:relative; background:#eee; margin-bottom:30px;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac');"></div>
                </div>
                
                <h2 style="font-size:60px; font-weight:bold; margin:0;" contenteditable>VORNAME NACHNAME</h2>
                <p style="font-size:35px; color:#666;" contenteditable>
                    "Ich bin dabei, weil Politik Spaß machen muss."
                </p>
            </div>
        </div>
    `,

    // --- V28 UNIFORM BOARD PACK (Einheitliches Design) ---

    // 1. SLIDE 1: COVER (Bild + Name + Position)
    boardUniCover: `
        <div class="tpl-brd-uni1 h-100 flex-col" style="background:var(--gj-white); position:relative; overflow:hidden;">
            <div style="height:85%; width:100%; position:relative;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1531303862248-356d700331a6');"></div>
                
                <div style="position:absolute; bottom:0; left:0; width:100%; height:50%; background:linear-gradient(to top, var(--gj-dark) 0%, transparent 100%);"></div>
                
                <div style="position:absolute; bottom:40px; left:40px; z-index:2;">
                    <div style="background:var(--gj-neon); color:black; display:inline-block; padding:8px 20px; font-weight:bold; font-size:30px; margin-bottom:15px; text-transform:uppercase;" contenteditable>
                        POSITION EINFÜGEN
                    </div>
                    <h1 style="font-family:var(--font-headline); font-size:90px; color:white; margin:0; line-height:0.9;" contenteditable>
                        VORNAME<br>NACHNAME
                    </h1>
                </div>
            </div>

            <div style="height:15%; background:var(--gj-dark); display:flex; align-items:center; justify-content:space-between; padding:0 40px;">
                <div style="color:white; font-size:30px; font-weight:bold;">NEUER VORSTAND</div>
                <div style="color:var(--gj-neon); font-size:40px;">🌻</div>
            </div>
        </div>
    `,

    // 2. SLIDE 2: TEXT (Vorstellung & Ziele)
    boardUniText: `
        <div class="tpl-brd-uni2 h-100 flex-col" style="background:var(--gj-dark); color:white; padding:60px;">
            <div style="border-bottom:2px solid var(--gj-neon); padding-bottom:30px; margin-bottom:40px; display:flex; justify-content:space-between; align-items:end;">
                <div>
                    <div style="font-size:25px; color:#ccc; margin-bottom:5px;">VORSTELLUNG</div>
                    <h1 style="font-family:var(--font-headline); font-size:60px; margin:0; line-height:1;" contenteditable>WER BIN ICH?</h1>
                </div>
                <div style="width:100px; height:100px; border-radius:50%; border:2px solid var(--gj-neon); overflow:hidden;">
                    <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1531303862248-356d700331a6');"></div>
                </div>
            </div>
            
            <div style="flex:1; font-size:35px; line-height:1.5; color:#eee;">
                <p contenteditable>
                    "Hi! Ich bin seit 3 Jahren aktiv und brenne für Klimagerechtigkeit.
                </p>
                <br>
                <p contenteditable>
                    <b>Meine Ziele im Vorstand:</b><br>
                    Ich möchte unsere Strukturen professionalisieren und sicherstellen, dass wir auch am Land gehört werden. Wir müssen lauter, frecher und sichtbarer werden."
                </p>
            </div>
            
            <div style="margin-top:auto; background:rgba(255,255,255,0.1); padding:20px; border-radius:15px; display:flex; gap:30px; align-items:center;">
                <div style="font-size:40px;">📱</div>
                <div style="font-size:30px;" contenteditable>@insta_handle</div>
            </div>
        </div>
    `,

    // --- V29 BOARD VARIATIONS (Gleicher Inhalt, 3 Styles) ---

    // ==========================================
    // STYLE A: NEON BRUTAL (Laut & Kontrastreich)
    // ==========================================
    
    // Slide 1 (Cover)
    boardVarACover: `
        <div class="tpl-var-a1 h-100 flex-col" style="background:black; padding:20px;">
            <div style="border:4px solid var(--gj-neon); height:100%; position:relative;">
                <div class="g-img-bg user-image-target" style="position:absolute; inset:10px; bottom:200px; background-image:url('https://images.unsplash.com/photo-1531303862248-356d700331a6'); filter:grayscale(100%) contrast(1.2);"></div>
                
                <div style="position:absolute; bottom:0; left:0; width:100%; height:220px; background:var(--gj-neon); display:flex; flex-direction:column; justify-content:center; padding:0 30px; border-top:4px solid black;">
                    <div style="font-family:var(--font-headline); font-size:30px; border:2px solid black; align-self:flex-start; padding:5px 15px; margin-bottom:10px; background:white;" contenteditable>POSITION</div>
                    <h1 style="font-family:var(--font-headline); font-size:80px; line-height:0.9; margin:0; color:black;" contenteditable>VORNAME<br>NACHNAME</h1>
                </div>
                
                <div style="position:absolute; top:20px; right:20px; font-size:60px;">🌻</div>
            </div>
        </div>
    `,

    // Slide 2 (Text)
    boardVarAText: `
        <div class="tpl-var-a2 h-100 flex-col" style="background:black; color:white; padding:50px;">
            <div style="border-left:10px solid var(--gj-neon); padding-left:30px; margin-bottom:40px;">
                <h1 style="font-family:var(--font-headline); font-size:70px; margin:0; color:var(--gj-neon);" contenteditable>MEINE<br>VISION</h1>
            </div>
            
            <div style="flex:1; font-size:35px; line-height:1.4; font-family:'Courier New', monospace;">
                <p contenteditable>
                    "Ich kandidiere, weil wir keine Zeit mehr haben. Wir müssen laut sein, wo andere leise sind."
                </p>
                <br>
                <p contenteditable>
                    <b>Fokus:</b><br>
                    Antifaschismus, Vernetzung und wilde Aktionen.
                </p>
            </div>
            
            <div style="margin-top:auto; text-align:right; font-size:100px; line-height:0.5; color:#333;">“</div>
        </div>
    `,


    // ==========================================
    // STYLE B: SOFT EDITORIAL (Clean & Lila)
    // ==========================================

    // Slide 1 (Cover)
    boardVarBCover: `
        <div class="tpl-var-b1 h-100 flex-col" style="background:#f9f9f9; padding:40px;">
            <div style="width:500px; height:500px; border-radius:50%; margin:40px auto; position:relative; z-index:1;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; border-radius:50%; background-image:url('https://images.unsplash.com/photo-1438761681033-6461ffad8d80'); border:10px solid white; box-shadow:0 10px 30px rgba(0,0,0,0.1);"></div>
                <div style="position:absolute; top:20px; right:-20px; width:150px; height:150px; background:var(--gj-lilac); border-radius:50%; z-index:-1;"></div>
            </div>
            
            <div style="text-align:center; margin-top:20px;">
                <div style="font-family:var(--font-body); color:var(--gj-lilac); font-weight:bold; font-size:30px; letter-spacing:2px; text-transform:uppercase;" contenteditable>Position einfügen</div>
                <h1 style="font-family:var(--font-headline); font-size:90px; color:var(--gj-dark); margin:10px 0;" contenteditable>VORNAME<br>NACHNAME</h1>
            </div>
        </div>
    `,

    // Slide 2 (Text)
    boardVarBText: `
        <div class="tpl-var-b2 h-100 flex-col" style="background:var(--gj-lilac); color:white; padding:60px;">
            <div style="background:white; color:black; padding:50px; border-radius:30px; height:100%; display:flex; flex-direction:column; box-shadow:0 20px 40px rgba(0,0,0,0.1);">
                
                <div style="display:flex; align-items:center; margin-bottom:30px;">
                    <div style="width:80px; height:80px; background:#ddd; border-radius:50%; margin-right:20px; overflow:hidden;">
                        <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1438761681033-6461ffad8d80');"></div>
                    </div>
                    <div>
                        <div style="font-weight:bold; font-size:25px;" contenteditable>Vorname Nachname</div>
                        <div style="color:#888; font-size:20px;" contenteditable>@social_handle</div>
                    </div>
                </div>
                
                <h2 style="font-family:var(--font-headline); font-size:50px; margin:0 0 20px 0;">ÜBER MICH</h2>
                
                <div style="font-size:30px; line-height:1.5; color:#444; flex:1;">
                    <p contenteditable>
                        Hallo! Ich bin neu im Team und freue mich riesig. Mir ist besonders wichtig, dass wir inklusiver werden und Safe Spaces schaffen.
                    </p>
                </div>
                
                <div style="margin-top:auto; display:flex; gap:10px;">
                    <div style="background:var(--gj-lilac); width:20px; height:20px; border-radius:50%;"></div>
                    <div style="background:var(--gj-neon); width:20px; height:20px; border-radius:50%;"></div>
                </div>
            </div>
        </div>
    `,


    // ==========================================
    // STYLE C: STREET COLLAGE (Tape & Papier)
    // ==========================================

    // Slide 1 (Cover)
    boardVarCCover: `
        <div class="tpl-var-c1 h-100 flex-col" style="background:url('https://www.transparenttextures.com/patterns/cardboard-flat.png'), #dcb; padding:40px;">
            <div style="background:white; padding:20px 20px 80px 20px; transform:rotate(-2deg); box-shadow:0 10px 20px rgba(0,0,0,0.2); position:relative; margin-bottom:40px;">
                <div style="position:absolute; top:-15px; left:50%; transform:translateX(-50%); width:150px; height:40px; background:rgba(255,0,0,0.4); border:1px solid rgba(0,0,0,0.1);"></div> <div style="height:500px; background:#eee; overflow:hidden;">
                    <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1542596594-649edbc13630'); filter:sepia(30%);"></div>
                </div>
                
                <h1 style="font-family:'Permanent Marker', cursive; font-size:70px; color:black; margin-top:20px; text-align:center;" contenteditable>VORNAME</h1>
            </div>
            
            <div style="background:black; color:white; padding:15px 40px; font-family:var(--font-headline); font-size:40px; transform:rotate(1deg); align-self:center; box-shadow:5px 5px 0 var(--gj-neon);" contenteditable>
                POSITION EINFÜGEN
            </div>
        </div>
    `,

    // Slide 2 (Text)
    boardVarCText: `
        <div class="tpl-var-c2 h-100 flex-col" style="background:url('https://www.transparenttextures.com/patterns/cardboard-flat.png'), #dcb; padding:50px;">
            <div style="background:white; height:100%; padding:40px; border:2px solid black; position:relative; box-shadow:10px 10px 0 black;">
                <div style="position:absolute; top:-20px; right:-20px; width:80px; height:80px; background:var(--gj-neon); transform:rotate(45deg); border:2px solid black;"></div>
                
                <h1 style="font-family:'Permanent Marker', cursive; font-size:60px; margin:0 0 30px 0; border-bottom:4px solid black; display:inline-block;" contenteditable>MEIN PLAN</h1>
                
                <div style="font-family:'Courier New', monospace; font-size:35px; line-height:1.4;">
                    <p contenteditable>
                        Schluss mit Kuschelkurs.<br>
                        Wir müssen wieder unbequem werden.
                    </p>
                    <br>
                    <ul style="padding-left:40px;" contenteditable>
                        <li>Mehr Demos</li>
                        <li>Mehr Sticker</li>
                        <li>Mehr Lärm</li>
                    </ul>
                </div>
                
                <div style="position:absolute; bottom:20px; right:20px; font-family:'Permanent Marker'; color:#aaa; font-size:30px;">GJ OÖ</div>
            </div>
        </div>
    `,

    // --- V31 EVENT: JAHRESPLANUNG ---

    // 1. ORGANIC FLOW (Kreativ & Modern)
    evtPlanFlow: `
        <div class="tpl-evt-pl1 h-100 flex-col" style="background:linear-gradient(135deg, var(--gj-dark) 0%, #4a0050 100%); color:white; padding:50px; position:relative; overflow:hidden;">
            <div style="position:absolute; top:-100px; right:-100px; width:600px; height:600px; background:var(--gj-neon); filter:blur(150px); opacity:0.3;"></div>
            <div style="position:absolute; bottom:-100px; left:-100px; width:600px; height:600px; background:blue; filter:blur(150px); opacity:0.3;"></div>
            
            <div style="position:relative; z-index:2; height:100%; display:flex; flex-direction:column; justify-content:center; text-align:center; border:2px solid rgba(255,255,255,0.1); border-radius:30px; padding:40px; background:rgba(255,255,255,0.05); backdrop-filter:blur(10px);">
                
                <div style="font-family:var(--font-headline); color:var(--gj-neon); font-size:40px; margin-bottom:20px; letter-spacing:5px;" contenteditable>VISION 2026</div>
                
                <h1 style="font-family:var(--font-headline); font-size:100px; line-height:0.9; margin:0 0 40px 0; text-shadow:0 0 30px rgba(0,0,0,0.5);" contenteditable>
                    JAHRES<br>PLANUNG
                </h1>
                
                <p style="font-size:35px; line-height:1.5; font-weight:300;" contenteditable>
                    Gemeinsam treffen zum Brainstormen und Reflektieren.<br>
                    Wir gestalten die Zukunft.
                </p>
                
                <div style="margin-top:60px; display:inline-block; border-top:2px solid rgba(255,255,255,0.2); padding-top:30px;">
                    <div style="font-size:50px; font-weight:bold;" contenteditable>15. NOV • 14:00</div>
                    <div style="font-size:30px; opacity:0.7;" contenteditable>Büro Linz / Online</div>
                </div>
            </div>
        </div>
    `,

    // 2. STRATEGIC GRID (Strukturiert & Klar)
    evtPlanGrid: `
        <div class="tpl-evt-pl2 h-100 flex-col" style="background:white; color:black; padding:40px;">
            <div style="border:4px solid black; height:100%; display:grid; grid-template-rows:auto 1fr auto;">
                
                <div style="background:black; color:white; padding:20px 40px; display:flex; justify-content:space-between; align-items:center;">
                    <div style="font-family:'Courier New'; font-size:30px;">SYSTEM_UPDATE</div>
                    <div style="font-size:30px;">📂 v.2026</div>
                </div>
                
                <div style="padding:40px; display:flex; flex-direction:column; justify-content:center; background-image:radial-gradient(#ccc 1px, transparent 1px); background-size:20px 20px;">
                    <h1 style="font-family:var(--font-headline); font-size:90px; margin:0; line-height:0.9;" contenteditable>STRATEGIE<br>TREFFEN</h1>
                    
                    <div style="width:100px; height:10px; background:var(--gj-neon); margin:30px 0;"></div>
                    
                    <p style="font-size:35px; font-weight:bold; background:white; display:inline-block; padding:10px;" contenteditable>
                        >> Gemeinsam treffen zum Brainstormen und Reflektieren.
                    </p>
                </div>
                
                <div style="border-top:4px solid black; display:grid; grid-template-columns:1fr 1fr;">
                    <div style="padding:30px; border-right:4px solid black; font-size:35px; font-weight:bold; display:flex; align-items:center;" contenteditable>
                        🗓 15.11. - 14:00
                    </div>
                    <div style="padding:30px; background:var(--gj-neon); font-size:35px; font-weight:bold; display:flex; align-items:center; justify-content:center;" contenteditable>
                        KOMM VORBEI!
                    </div>
                </div>
            </div>
        </div>
    `,

    // --- V32 JAHRESPLANUNG RELOADED (5 Neue Vibes) ---

    // 1. THE WHITEBOARD (Skizzen-Look, wirkt wie Arbeit)
    evtPlanWhite: `
        <div class="tpl-pln-wht h-100 flex-col" style="background:white; color:black; padding:40px; font-family:'Permanent Marker', cursive;">
            <div style="position:absolute; inset:0; background-image:linear-gradient(#eee 1px, transparent 1px), linear-gradient(90deg, #eee 1px, transparent 1px); background-size:40px 40px;"></div>
            
            <div style="position:relative; z-index:2; height:100%; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
                <div style="border:5px solid red; border-radius:50% 60% 40% 70% / 60% 50% 70% 40%; width:600px; height:200px; position:absolute; top:150px; transform:rotate(-5deg); pointer-events:none;"></div>
                
                <h1 style="font-size:100px; margin:0; line-height:1.2; transform:rotate(-2deg);" contenteditable>
                    BRAIN<br>STORMING
                </h1>
                
                <div style="font-family:'Courier New'; font-size:30px; background:black; color:white; padding:5px 20px; transform:rotate(2deg); margin-top:20px;">
                    JAHRESPLANUNG 2026
                </div>
                
                <div style="margin-top:50px; font-size:40px; color:#555;">
                    <p contenteditable>→ Reflektieren</p>
                    <p contenteditable>→ Diskutieren</p>
                    <p contenteditable>→ Entscheiden</p>
                </div>
                
                <div style="margin-top:auto; font-size:30px; color:red;">
                    (Bringt eure Ideen mit!)
                </div>
            </div>
        </div>
    `,

    // 2. THE STICKY WALL (Post-its, Crowd-Vibe)
    evtPlanSticky: `
        <div class="tpl-pln-stk h-100 flex-col" style="background:#333; padding:50px; position:relative; overflow:hidden;">
            <div style="position:absolute; top:50px; left:50px; width:200px; height:200px; background:var(--gj-yellow); transform:rotate(-10deg); box-shadow:5px 5px 10px black;"></div>
            <div style="position:absolute; top:100px; right:50px; width:200px; height:200px; background:#ff00cc; transform:rotate(15deg); box-shadow:5px 5px 10px black;"></div>
            <div style="position:absolute; bottom:50px; left:150px; width:200px; height:200px; background:#00ccff; transform:rotate(5deg); box-shadow:5px 5px 10px black;"></div>
            
            <div style="position:relative; z-index:2; display:flex; flex-direction:column; justify-content:center; align-items:center; height:100%;">
                <div style="background:var(--gj-neon); padding:40px; box-shadow:20px 20px 50px rgba(0,0,0,0.5); transform:rotate(-2deg); width:80%; text-align:center;">
                    <h1 style="font-family:var(--font-headline); font-size:80px; margin:0; line-height:0.9; color:black;" contenteditable>
                        WIR MÜSSEN<br>REDEN.
                    </h1>
                    <div style="width:100%; height:4px; background:black; margin:20px 0;"></div>
                    <p style="font-size:35px; font-weight:bold;" contenteditable>
                        Klausur & Jahresplanung.<br>Wo wollen wir hin?
                    </p>
                    <div style="margin-top:20px; font-family:'Courier New'; font-size:30px; font-weight:bold;">
                        SA • 14:00 UHR
                    </div>
                </div>
            </div>
        </div>
    `,

    // 3. TYPO OVERKILL (Nur Text, sehr laut, Swiss Style)
    evtPlanTypo: `
        <div class="tpl-pln-typ h-100 flex-col" style="background:var(--gj-neon); color:black; padding:30px; justify-content:space-between;">
            <div style="font-size:120px; font-family:var(--font-headline); line-height:0.8; word-break:break-all;">
                <span contenteditable>PLAN</span><br>
                <span contenteditable>UNG</span><br>
                <span contenteditable>2026</span>
            </div>
            
            <div style="border-top:10px solid black; padding-top:20px;">
                <h2 style="font-size:40px; margin:0;" contenteditable>GEMEINSAM REFLEKTIEREN & VORAUSSCHAUEN.</h2>
                <div style="display:flex; justify-content:space-between; margin-top:20px; font-weight:bold; font-size:30px;">
                    <span contenteditable>LINZ</span>
                    <span contenteditable>15. NOV</span>
                </div>
            </div>
        </div>
    `,

    // 4. RETRO OS (Windows 95 Fenster)
    evtPlanRetro: `
        <div class="tpl-pln-ret h-100 flex-col" style="background:#008080; padding:40px; justify-content:center; align-items:center;">
            <div style="background:#c0c0c0; border:4px solid white; border-right-color:black; border-bottom-color:black; padding:4px; width:90%; box-shadow:10px 10px 0 rgba(0,0,0,0.5);">
                <div style="background:#000080; color:white; padding:10px; font-family:'Courier New'; font-weight:bold; font-size:25px; display:flex; justify-content:space-between;">
                    <span>task_manager.exe</span>
                    <span>X</span>
                </div>
                
                <div style="padding:30px; text-align:center; font-family:'Arial', sans-serif; color:black;">
                    <div style="font-size:80px; margin-bottom:20px;">📅 🧠 🚀</div>
                    <h1 style="font-size:50px; margin:0 0 20px 0;" contenteditable>Jahresplanung</h1>
                    <p style="font-size:30px;" contenteditable>
                        Loading new ideas...<br>Please wait.
                    </p>
                    
                    <div style="margin-top:30px; border:2px solid gray; padding:2px; background:white;">
                        <div style="width:70%; height:30px; background:#000080;"></div>
                    </div>
                    
                    <div style="margin-top:30px;">
                        <button style="font-size:30px; padding:10px 30px; border:3px solid black; border-left-color:white; border-top-color:white; background:#c0c0c0;">OK</button>
                    </div>
                </div>
            </div>
        </div>
    `,

    // 5. DARK FOCUS (Minimal & Ernst)
    evtPlanDark: `
        <div class="tpl-pln-drk h-100 flex-col" style="background:black; color:white; padding:60px; justify-content:center; align-items:center; text-align:center;">
            <div style="position:absolute; width:600px; height:600px; background:radial-gradient(circle, var(--gj-neon) 0%, transparent 70%); opacity:0.2; filter:blur(50px);"></div>
            
            <div style="position:relative; z-index:2;">
                <div style="font-size:25px; letter-spacing:10px; margin-bottom:20px; color:#888;">INTERNAL MEETING</div>
                <h1 style="font-family:var(--font-headline); font-size:90px; margin:0;" contenteditable>ZUKUNFTS<br>WERKSTATT</h1>
                
                <div style="width:2px; height:100px; background:white; margin:40px auto;"></div>
                
                <p style="font-size:30px; max-width:600px; margin:0 auto;" contenteditable>
                    Wir nehmen uns Zeit. Wir schmieden Pläne. Wir verändern Strukturen.
                </p>
                
                <div style="margin-top:50px; border:1px solid white; padding:15px 40px; display:inline-block; font-size:25px;">
                    15.11. // SAVE THE DATE
                </div>
            </div>
        </div>
    `,

    // --- V33 JAHRESPLANUNG (SERIOUS / BRAV) ---
    // Fokus: Lesbarkeit, Freundlichkeit, Struktur.

    // 1. CLASSIC CORPORATE (Seriös & Blau/Grün)
    evtPlanCorp: `
        <div class="tpl-pln-crp h-100 flex-col" style="background:white; padding:50px;">
            <div style="background:var(--gj-dark); height:20px; width:100%; margin-bottom:40px;"></div>
            
            <div style="flex:1; display:flex; flex-direction:column; justify-content:center;">
                <div style="font-family:var(--font-headline); color:#999; font-size:30px; letter-spacing:2px; text-transform:uppercase;">Internes Meeting</div>
                
                <h1 style="font-family:var(--font-headline); font-size:80px; color:var(--gj-dark); margin:20px 0; line-height:1.1;" contenteditable>
                    JAHRES<br>PLANUNGS<br>TREFFEN
                </h1>
                
                <div style="width:100px; height:6px; background:var(--gj-neon); margin:30px 0;"></div>
                
                <p style="font-size:35px; color:#444; line-height:1.5;" contenteditable>
                    Wir blicken zurück und planen das kommende Jahr.<br>
                    Gemeinsam setzen wir die Ziele für 2026.
                </p>
            </div>
            
            <div style="background:#f4f4f4; padding:30px; border-left:6px solid var(--gj-dark); display:flex; justify-content:space-between; align-items:center;">
                <div style="font-size:30px; font-weight:bold; color:black;" contenteditable>📅 15. November</div>
                <div style="font-size:30px; font-weight:bold; color:black;" contenteditable>📍 GJ Büro Linz</div>
                <div style="font-size:30px; font-weight:bold; color:black;" contenteditable>⏰ 14:00 Uhr</div>
            </div>
        </div>
    `,

    // 2. NATURE GROWTH (Wachstum & Grün)
    evtPlanNature: `
        <div class="tpl-pln-nat h-100 flex-col" style="background:white; position:relative;">
            <div style="height:50%; width:100%; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1502082553048-f009c37129b9');"></div>
                 <div style="position:absolute; bottom:0; left:0; width:100%; height:100px; background:linear-gradient(to top, white, transparent);"></div>
            </div>
            
            <div style="flex:1; padding:40px; text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:70px; color:#2e7d32; margin:0 0 20px 0;" contenteditable>
                    JAHRESPLANUNGSTREFFEN
                </h1>
                
                <p style="font-size:30px; color:#555; max-width:800px; margin:0 auto;" contenteditable>
                    "Große Dinge haben kleine Anfänge."<br>
                    Lass uns gemeinsam die Wurzeln für unsere nächsten Erfolge legen.
                </p>
                
                <div style="margin-top:50px;">
                    <span style="background:#2e7d32; color:white; padding:15px 40px; border-radius:50px; font-size:30px; font-weight:bold;">
                        Komm dazu!
                    </span>
                </div>
            </div>
        </div>
    `,

    // 3. CLEAN MINIMAL (Viel Weißraum)
    evtPlanMini: `
        <div class="tpl-pln-min h-100 flex-col" style="background:#f9f9f9; padding:60px; justify-content:center; align-items:center; text-align:center;">
            <div style="border:1px solid #ccc; padding:60px; background:white; box-shadow:0 10px 30px rgba(0,0,0,0.05); width:90%;">
                <div style="font-family:'Courier New'; color:#999; font-size:25px; margin-bottom:30px;">SAVE THE DATE</div>
                
                <h1 style="font-family:var(--font-headline); font-size:60px; margin:0 0 40px 0; color:black; letter-spacing:2px;" contenteditable>
                    JAHRESPLANUNGS<br>TREFFEN 2026
                </h1>
                
                <div style="display:flex; justify-content:center; gap:60px; margin-bottom:40px; color:#333;">
                    <div style="text-align:center;">
                        <div style="font-size:50px;">🗓</div>
                        <div style="font-size:25px; font-weight:bold; margin-top:10px;">15.11.</div>
                    </div>
                    <div style="text-align:center;">
                        <div style="font-size:50px;">📍</div>
                        <div style="font-size:25px; font-weight:bold; margin-top:10px;">Linz</div>
                    </div>
                    <div style="text-align:center;">
                        <div style="font-size:50px;">👥</div>
                        <div style="font-size:25px; font-weight:bold; margin-top:10px;">Live</div>
                    </div>
                </div>
                
                <p style="font-size:25px; color:#666;" contenteditable>
                    Bitte melde dich bis zum 10.11. an.
                </p>
            </div>
        </div>
    `,

    // 4. TEAM CONNECT (Foto Fokus)
    evtPlanTeam: `
        <div class="tpl-pln-tea h-100 flex-col" style="background:var(--gj-dark); color:white;">
            <div style="height:60%; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac'); opacity:0.8;"></div>
                 <div style="position:absolute; inset:0; display:flex; justify-content:center; align-items:center;">
                     <div style="border:4px solid white; padding:20px 60px; font-family:var(--font-headline); font-size:60px; background:rgba(0,0,0,0.5); backdrop-filter:blur(5px);" contenteditable>WIR SIND DRAN.</div>
                 </div>
            </div>
            
            <div style="flex:1; padding:40px; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
                <h2 style="font-family:var(--font-headline); font-size:50px; color:var(--gj-neon); margin:0;" contenteditable>JAHRESPLANUNGS<br>TREFFEN</h2>
                <p style="font-size:30px; margin-top:20px; color:#ccc;" contenteditable>
                    Wir wollen deine Ideen hören.<br>Gestalte die Agenda für das nächste Jahr mit.
                </p>
            </div>
        </div>
    `,

    // 5. ORGANIZED WORKSHOP (Kanban / Strukturiert)
    evtPlanKanban: `
        <div class="tpl-pln-kan h-100 flex-col" style="background:#e0f7fa; padding:40px;">
            <h1 style="font-family:var(--font-headline); font-size:60px; color:#006064; margin-bottom:40px; text-align:center;" contenteditable>WORKSHOP DAY</h1>
            
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:30px; flex:1;">
                <div style="background:white; padding:30px; border-radius:15px; box-shadow:0 5px 15px rgba(0,0,0,0.05);">
                    <h2 style="color:#00838f; margin-top:0;">AGENDA</h2>
                    <ul style="font-size:30px; line-height:1.6; padding-left:30px; color:#444;">
                        <li contenteditable>Rückblick 2025</li>
                        <li contenteditable>Brainstorming</li>
                        <li contenteditable>Pizza Pause 🍕</li>
                        <li contenteditable>Ziele setzen</li>
                    </ul>
                </div>
                
                <div style="display:flex; flex-direction:column; gap:30px;">
                    <div style="background:#00bcd4; color:white; padding:30px; border-radius:15px; text-align:center;">
                        <div style="font-size:25px; opacity:0.8;">THEMA</div>
                        <div style="font-size:40px; font-weight:bold;" contenteditable>JAHRESPLANUNGS<br>TREFFEN</div>
                    </div>
                    <div style="background:#b2ebf2; color:#006064; padding:30px; border-radius:15px; flex:1; display:flex; align-items:center; justify-content:center; font-size:30px; font-weight:bold;" contenteditable>
                        Bring deinen<br>Kalender mit!
                    </div>
                </div>
            </div>
        </div>
    `,

    // --- V34 SHAPE THE FUTURE (Mitgestalten Hook) ---

    // 1. THE QUESTION (Laut & Direkt)
    evtPlanShape1: `
        <div class="tpl-shp-qn1 h-100 flex-col" style="background:var(--gj-neon); color:black; padding:50px; justify-content:center; align-items:center; text-align:center;">
            <div style="border:10px solid black; padding:60px; background:white; transform:rotate(-2deg); box-shadow:20px 20px 0 black;">
                <h2 style="font-family:'Courier New'; font-weight:bold; font-size:40px; margin-bottom:20px; background:black; color:white; display:inline-block; padding:5px 15px;">DEINE STIMME ZÄHLT</h2>
                
                <h1 style="font-family:var(--font-headline); font-size:90px; line-height:1; margin:20px 0;" contenteditable>
                    WILLST DU<br>DAS NÄCHSTE<br>JAHR<br>MITGESTALTEN?
                </h1>
                
                <div style="margin-top:40px; font-size:35px; font-weight:bold;">
                    👉 KOMM ZUR JAHRESPLANUNG
                </div>
            </div>
            
            <div style="margin-top:50px; font-family:'Courier New'; font-size:30px; font-weight:bold;">
                15. NOV • 14:00 UHR • LINZ
            </div>
        </div>
    `,

    // 2. THE BLUEPRINT (Wir bauen die Zukunft)
    evtPlanShape2: `
        <div class="tpl-shp-qn2 h-100 flex-col" style="background:#0055ff; color:white; padding:40px; font-family:'Courier New', monospace;">
            <div style="position:absolute; inset:0; background-image:linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px); background-size:40px 40px;"></div>
            
            <div style="position:relative; z-index:2; border:4px solid white; height:100%; padding:40px; display:flex; flex-direction:column; justify-content:center;">
                <div style="font-size:100px; margin-bottom:20px;">✏️📐</div>
                
                <h1 style="font-family:var(--font-headline); font-size:70px; margin:0 0 30px 0; line-height:1.1;" contenteditable>
                    DIESES JAHR<br>GEHÖRT UNS.
                </h1>
                
                <p style="font-size:40px; font-weight:bold; border-left:6px solid var(--gj-neon); padding-left:30px; line-height:1.4;" contenteditable>
                    "Willst du das nächste Jahr mitgestalten?"
                </p>
                
                <div style="margin-top:50px; background:white; color:#0055ff; padding:20px; display:inline-block; font-weight:bold; font-size:30px;">
                    PROJECT: JAHRESPLANUNG 2026
                </div>
            </div>
        </div>
    `,

    // 3. THE FOCUS (Minimalistisch & Bild)
    evtPlanShape3: `
        <div class="tpl-shp-qn3 h-100 flex-col" style="background:black; color:white; position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1517048676732-d65bc937f952'); opacity:0.4;"></div>
            
            <div style="position:absolute; inset:0; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; padding:40px;">
                <div style="border:2px solid var(--gj-neon); color:var(--gj-neon); padding:10px 30px; border-radius:50px; font-size:25px; margin-bottom:30px; text-transform:uppercase;">
                    Call for Action
                </div>
                
                <h1 style="font-family:var(--font-headline); font-size:80px; margin:0 0 30px 0; line-height:1.2;" contenteditable>
                    DU WILLST<br>DAS NÄCHSTE JAHR<br>MITGESTALTEN?
                </h1>
                
                <div style="width:80px; height:80px; background:white; border-radius:50%; display:flex; justify-content:center; align-items:center; margin-top:20px;">
                    <div style="font-size:40px; color:black;">⬇</div>
                </div>
                
                <div style="margin-top:30px; font-size:30px;">
                    Dann sei dabei: 15.11. / 14:00 Uhr
                </div>
            </div>
        </div>
    `,

    // --- V35 COMMUNITY KITCHEN (Kochen & Treffen) ---

    // 1. THE INVITATION (Klassisch & Einladend)
    cookInvite: `
        <div class="tpl-cook-inv h-100 flex-col" style="background:var(--gj-white); position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:60%; background-image:url('https://images.unsplash.com/photo-1556910103-1c02745a30bf');"></div>
            
            <div style="flex:1; padding:40px; text-align:center; display:flex; flex-direction:column; justify-content:center;">
                <div style="background:var(--gj-neon); color:black; display:inline-block; align-self:center; padding:5px 20px; font-weight:bold; font-size:25px; margin-bottom:20px; text-transform:uppercase;">Open Event</div>
                
                <h1 style="font-family:var(--font-headline); font-size:70px; margin:0 0 20px 0; line-height:1;" contenteditable>
                    GEMEINSAM<br>KOCHEN & CHILLEN
                </h1>
                
                <p style="font-size:30px; color:#555;" contenteditable>
                    Keine Politik-Agenda. Nur gutes Essen und gute Leute. Komm vorbei!
                </p>
            </div>
            
            <div style="background:var(--gj-dark); color:white; padding:20px; text-align:center; font-size:30px; font-weight:bold;">
                <span contenteditable>MITTWOCH • 18:00 • BÜRO</span>
            </div>
        </div>
    `,

    // 2. THE SHOPPING LIST (Handgeschrieben Look)
    cookList: `
        <div class="tpl-cook-lst h-100 flex-col" style="background:#f4f4f4; padding:50px; justify-content:center; align-items:center;">
            <div style="background:white; width:600px; padding:40px; box-shadow:0 10px 40px rgba(0,0,0,0.1); transform:rotate(-2deg); font-family:'Permanent Marker', cursive;">
                <h1 style="text-align:center; font-size:60px; border-bottom:4px solid black; padding-bottom:20px; margin-bottom:30px;">PLAN FÜR HEUTE:</h1>
                
                <div style="font-size:40px; line-height:1.8;">
                    <div style="display:flex; align-items:center;">
                        <span style="color:var(--gj-neon); margin-right:20px;">[x]</span> <span contenteditable>Gemüse schnippeln</span>
                    </div>
                    <div style="display:flex; align-items:center;">
                        <span style="color:var(--gj-neon); margin-right:20px;">[x]</span> <span contenteditable>Musik aufdrehen</span>
                    </div>
                    <div style="display:flex; align-items:center;">
                        <span style="color:var(--gj-neon); margin-right:20px;">[x]</span> <span contenteditable>Über Gott & Welt reden</span>
                    </div>
                    <div style="display:flex; align-items:center;">
                        <span style="color:red; margin-right:20px;">[ ]</span> <span contenteditable>DU FEHLST NOCH!</span>
                    </div>
                </div>
                
                <div style="margin-top:40px; text-align:center; font-family:'Arial'; font-size:25px; color:#999;">
                    Essen ist (wie immer) vegan & gratis.
                </div>
            </div>
        </div>
    `,

    // 3. KITCHEN TALK (Foto Fokus, düsterer/gemütlicher)
    cookTalk: `
        <div class="tpl-cook-tlk h-100 flex-col" style="background:black; color:white;">
            <div style="position:relative; height:100%;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac'); opacity:0.6;"></div>
                
                <div style="position:absolute; inset:0; display:flex; flex-direction:column; justify-content:flex-end; padding:50px;">
                    <h1 style="font-family:var(--font-headline); font-size:80px; line-height:1; margin-bottom:30px;" contenteditable>
                        DIE BESTEN<br>GESPRÄCHE...
                    </h1>
                    <p style="font-size:35px; border-left:6px solid var(--gj-neon); padding-left:30px;" contenteditable>
                        ...passieren immer in der Küche. <br>Lern uns ganz entspannt kennen.
                    </p>
                    <div style="margin-top:40px; background:white; color:black; display:inline-block; padding:15px 30px; font-weight:bold; font-size:30px; align-self:flex-start;">
                        NÄCHSTER TERMIN: DO, 19:00
                    </div>
                </div>
            </div>
        </div>
    `,

    // 4. VEGAN PROPAGANDA (Laut & Grün)
    cookVegan: `
        <div class="tpl-cook-vgn h-100 flex-col" style="background:var(--gj-neon); color:black; padding:40px; justify-content:center; align-items:center; text-align:center;">
            <div style="border:10px solid black; padding:50px; background:white; transform:rotate(2deg); box-shadow:20px 20px 0 black;">
                <div style="font-size:100px;">🥦🥕🌶</div>
                <h1 style="font-family:var(--font-headline); font-size:90px; margin:20px 0; line-height:0.9;" contenteditable>
                    SOLIDARITÄT<br>GEHT DURCH<br>DEN MAGEN.
                </h1>
                <p style="font-size:30px; font-weight:bold; background:black; color:white; display:inline-block; padding:10px;">
                    100% VEGAN. 100% GRATIS.
                </p>
            </div>
        </div>
    `,

    // 5. THE PLATE (Symbolisch)
    cookPlate: `
        <div class="tpl-cook-plt h-100 flex-col" style="background:#fff; justify-content:center; align-items:center; position:relative;">
            <div style="width:700px; height:700px; border-radius:50%; border:4px solid #ddd; display:flex; justify-content:center; align-items:center; background:#f9f9f9; position:relative;">
                <div style="width:500px; height:500px; border-radius:50%; border:2px solid #eee; display:flex; justify-content:center; align-items:center; text-align:center; padding:40px;">
                     <h1 style="font-family:var(--font-headline); font-size:70px; color:black; line-height:1;" contenteditable>
                        HIER<br>KÖNNTE DEIN<br>ABENDESSEN<br>SEIN.
                     </h1>
                </div>
                
                <div style="position:absolute; right:-100px; width:40px; height:600px; background:#ccc; border-radius:20px;"></div>
                <div style="position:absolute; left:-100px; width:40px; height:600px; background:#ccc; border-radius:20px;"></div>
            </div>
            
            <div style="position:absolute; bottom:50px; font-size:35px; font-weight:bold; color:var(--gj-dark);">
                Komm vorbei. Wir kochen für dich.
            </div>
        </div>
    `,

    // 6. POV: COMMUNITY (TikTok Style)
    cookPov: `
        <div class="tpl-cook-pov h-100 flex-col" style="position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1543269865-cbf427effbad');"></div>
            
            <div style="position:absolute; top:200px; left:50%; transform:translateX(-50%); width:90%; text-align:center;">
                <div style="background:rgba(0,0,0,0.7); color:white; padding:20px; border-radius:20px; font-size:40px; font-weight:bold;">
                    POV: Du hast endlich Leute gefunden, die so ticken wie du. 💚
                </div>
            </div>
            
            <div style="position:absolute; bottom:300px; right:40px;">
                <div style="background:var(--gj-neon); color:black; padding:20px 40px; border-radius:50px; font-weight:bold; font-size:35px; border:4px solid black;">
                    Join the Club 🍲
                </div>
            </div>
        </div>
    `,

    // 7. RECIPE CARD (Rezept Style)
    cookRecipe: `
        <div class="tpl-cook-rec h-100 flex-col" style="background:#fff3e0; padding:50px;">
            <div style="border:4px dashed #ff9800; height:100%; padding:40px; display:flex; flex-direction:column;">
                <h1 style="font-family:'Courier New'; font-weight:bold; font-size:50px; text-decoration:underline; margin-bottom:40px;">REZEPT FÜR EINEN GUTEN ABEND:</h1>
                
                <div style="font-size:40px; line-height:1.8; flex:1;">
                    1. <b contenteditable>Nette Leute</b><br>
                    2. <b contenteditable>Kein Konsumzwang</b><br>
                    3. <b contenteditable>Leckeres Essen</b><br>
                    4. <b contenteditable>Gute Musik</b>
                </div>
                
                <div style="background:#ff9800; color:white; padding:30px; text-align:center; font-size:35px; font-weight:bold; transform:rotate(-1deg);">
                    GIBT'S ALLES BEI UNS.<br>DIENSTAG AB 18:00
                </div>
            </div>
        </div>
    `,

    // 8. SOUP STIRRING (Metapher)
    cookSoup: `
        <div class="tpl-cook-sou h-100 flex-col" style="background:var(--gj-dark); padding:40px; text-align:center;">
            <div style="width:100%; height:500px; border-radius:500px 500px 50px 50px; overflow:hidden; border:6px solid white; margin-bottom:40px;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1547592166-23ac45744acd');"></div>
            </div>
            
            <h1 style="font-family:var(--font-headline); font-size:70px; color:var(--gj-neon); margin:0;" contenteditable>
                WIR KOCHEN AUCH<br>NUR MIT WASSER.
            </h1>
            <p style="font-size:30px; color:white; margin-top:20px;" contenteditable>
                Aber zusammen schmeckt's besser.<br>Komm vorbei und schau dir an, wer wir sind.
            </p>
        </div>
    `,

    // 9. THE REVIEW (5 Sterne Bewertung)
    cookReview: `
        <div class="tpl-cook-rev h-100 flex-col" style="background:white; justify-content:center; align-items:center; padding:50px;">
            <div style="text-align:center;">
                <div style="font-size:100px; color:#FFD700; margin-bottom:20px;">★★★★★</div>
                <h1 style="font-family:var(--font-headline); font-size:60px; margin-bottom:40px;" contenteditable>
                    "ENDLICH MAL<br>NORMALE LEUTE."
                </h1>
                
                <div style="display:flex; justify-content:center; align-items:center; gap:20px;">
                    <div style="width:100px; height:100px; background:#ddd; border-radius:50%; overflow:hidden;">
                         <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1517841905240-472988babdf9');"></div>
                    </div>
                    <div style="text-align:left; font-size:25px; color:#666;">
                        <b>Johannes, 19</b><br>
                        Kam wegen dem Essen,<br>blieb wegen der Revolution.
                    </div>
                </div>
                
                <div style="margin-top:60px; border-top:2px solid #eee; padding-top:20px;">
                    <button style="background:var(--gj-dark); color:white; padding:15px 40px; font-size:30px; border:none; border-radius:10px;">
                        Überzeug dich selbst ->
                    </button>
                </div>
            </div>
        </div>
    `,

    // 10. BRING A FRIEND (Call to Action)
    cookFriend: `
        <div class="tpl-cook-frn h-100 flex-col" style="background:linear-gradient(to right, #ffecd2 0%, #fcb69f 100%); padding:40px; justify-content:center; align-items:center;">
            <div style="background:white; padding:50px; border-radius:30px; text-align:center; box-shadow:0 20px 50px rgba(0,0,0,0.1);">
                <div style="font-size:80px; margin-bottom:20px;">👯‍♀️</div>
                <h1 style="font-family:var(--font-headline); font-size:70px; margin:0;" contenteditable>BRING A<br>FRIEND</h1>
                <p style="font-size:30px; margin:20px 0; color:#555;" contenteditable>
                    Du willst nicht alleine kommen?<br>Nimm jemanden mit!
                </p>
                <div style="background:black; color:white; padding:15px; font-size:25px; font-weight:bold; border-radius:10px; margin-top:20px;">
                    Doppelter Spaß, 0€ Eintritt.
                </div>
            </div>
        </div>
    `,

    // --- V36 SPONTANES LUNCH & HANGOUT (Specific Title) ---

    // 1. FRESH & CLEAN (Hell, freundlich, Fokus auf Bild)
    lunchFresh: `
        <div class="tpl-lun-frs h-100 flex-col" style="background:white; color:black;">
            <div style="height:60%; position:relative;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1543362906-ac1b452601d8');"></div>
                <div style="position:absolute; bottom:0; left:0; width:100%; height:100px; background:linear-gradient(to top, white, transparent);"></div>
            </div>
            
            <div style="flex:1; padding:30px 50px; text-align:center; display:flex; flex-direction:column; justify-content:center;">
                <h1 style="font-family:var(--font-headline); font-size:55px; line-height:1.1; margin:0 0 20px 0; color:var(--gj-dark);" contenteditable>
                    SPONTANES GEMEINSAMES<br>GET-TOGETHER
                </h1>
                
                <div style="font-size:30px; background:var(--gj-neon); display:inline-block; padding:5px 20px; align-self:center; font-weight:bold;" contenteditable>
                    GEMEINSAM KOCHEN UND MITTAGESSEN
                </div>
                
                <div style="margin-top:40px; border-top:2px solid #eee; padding-top:20px; color:#555; font-size:30px;">
                    <span contenteditable>📅 HEUTE/MORGEN</span> • <span contenteditable>📍 GJ BÜRO</span> • <span contenteditable>⏰ 12:00 UHR</span>
                </div>
            </div>
        </div>
    `,

    // 2. COZY KITCHEN (Dunkler, gemütlicher Vibe)
    lunchCozy: `
        <div class="tpl-lun-coz h-100 flex-col" style="background:#222; color:white; padding:50px; justify-content:center; align-items:center;">
            <div style="border:4px solid var(--gj-neon); padding:50px; text-align:center; width:90%; position:relative;">
                
                <div style="font-family:'Courier New'; color:var(--gj-neon); font-size:30px; margin-bottom:20px;">INVITATION // OPEN DOORS</div>
                
                <h1 style="font-family:var(--font-headline); font-size:70px; margin:0 0 30px 0; line-height:1.1;" contenteditable>
                    SPONTANES<br>GEMEINSAMES<br>GET-TOGETHER
                </h1>
                
                <p style="font-size:35px; font-weight:300; border-top:1px solid #555; border-bottom:1px solid #555; padding:20px 0;" contenteditable>
                    Gemeinsam Kochen<br>& Mittagessen.
                </p>
                
                <div style="margin-top:30px; font-size:30px; color:#ccc;">
                    Komm vorbei, wir haben genug für alle!
                </div>
                
                <div style="position:absolute; top:-40px; left:50%; transform:translateX(-50%); background:#222; padding:0 20px; font-size:60px;">🍝</div>
            </div>
        </div>
    `,

    // 3. SPLIT MODERN (Links Bild, Rechts Text)
    lunchSplit: `
        <div class="tpl-lun-spl h-100 flex-col" style="background:#f4f4f4;">
            <div style="flex:1; display:flex; flex-direction:column;">
                <div style="height:50%; position:relative;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1556910103-1c02745a30bf');"></div>
                     <div style="position:absolute; bottom:20px; right:20px; background:white; padding:10px 20px; font-weight:bold; font-size:30px; border-radius:10px;">
                        Kostenlos & Lecker
                     </div>
                </div>
                
                <div style="height:50%; padding:40px; display:flex; flex-direction:column; justify-content:center; background:white;">
                    <h1 style="font-family:var(--font-headline); font-size:50px; line-height:1; color:black; margin-bottom:20px;" contenteditable>
                        SPONTANES GEMEINSAMES<br>GET-TOGETHER
                    </h1>
                    
                    <h2 style="font-size:35px; color:#666; margin:0 0 30px 0;" contenteditable>
                        Gemeinsam Kochen und Mittagessen
                    </h2>
                    
                    <div style="background:#f0f0f0; padding:20px; border-radius:15px; font-size:30px;">
                        <div contenteditable>🗓 Wann: Samstag, 12:00</div>
                        <div contenteditable>📍 Wo: Küche</div>
                        <div contenteditable>🥗 Was: Pasta & Salat</div>
                    </div>
                </div>
            </div>
        </div>
    `,

    // 4. BOLD TYPE (Nur Text, plakativ auf Farbe)
    lunchBold: `
        <div class="tpl-lun-bld h-100 flex-col" style="background:#ffcc00; color:black; padding:50px; justify-content:center;">
            <div style="border:8px solid black; height:100%; padding:40px; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                    <div style="font-size:40px; font-weight:bold; margin-bottom:20px;">#SPONTAN</div>
                    <h1 style="font-family:var(--font-headline); font-size:80px; line-height:0.95; margin:0;" contenteditable>
                        GEMEINSAMES<br>GET-TOGETHER
                    </h1>
                </div>
                
                <div style="font-size:100px; text-align:center;">🥘🔪🥗</div>
                
                <div>
                    <div style="font-size:40px; font-weight:bold; background:black; color:white; display:inline-block; padding:10px;" contenteditable>
                        GEMEINSAM KOCHEN &<br>MITTAGESSEN
                    </div>
                    <div style="margin-top:20px; font-size:35px; font-weight:bold;" contenteditable>
                        Morgen • 12:30 Uhr
                    </div>
                </div>
            </div>
        </div>
    `,

    // 5. SIMPLE NOTE (Wie ein Aushang)
    lunchNote: `
        <div class="tpl-lun-nte h-100 flex-col" style="background:#e0e0e0; padding:40px; align-items:center; justify-content:center;">
            <div style="background:white; width:100%; max-width:800px; padding:60px 40px; box-shadow:0 10px 30px rgba(0,0,0,0.1); text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:60px; color:var(--gj-dark); margin:0 0 30px 0; line-height:1.1;" contenteditable>
                    SPONTANES<br>GEMEINSAMES<br>GET-TOGETHER
                </h1>
                
                <div style="width:100px; height:4px; background:var(--gj-neon); margin:0 auto 30px auto;"></div>
                
                <p style="font-size:35px; color:#333; margin-bottom:40px;" contenteditable>
                    Wir wollen gemeinsam Kochen und Mittagessen.<br>
                    Hast du Zeit & Hunger?
                </p>
                
                <div style="display:inline-block; border:2px solid black; padding:15px 40px; font-weight:bold; font-size:30px; border-radius:50px;" contenteditable>
                    Anmeldung per DM
                </div>
            </div>
        </div>
    `,

    // --- V2025 JAHRES-EVENTS (Individual Templates) ---

    // 1. FEB 01: BBB-DEMO (Laut & Aktivistisch)
    evt25BBB: `
        <div class="tpl-25-bbb h-100 flex-col" style="background:var(--gj-neon); color:black; padding:40px; justify-content:center; align-items:center;">
            <div style="border:10px solid black; padding:40px; background:white; transform:rotate(-2deg); box-shadow:20px 20px 0 black; text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:100px; margin:0; line-height:0.9;" contenteditable>BBB<br>DEMO</h1>
                <div style="background:black; color:white; font-size:40px; font-weight:bold; display:inline-block; padding:10px 30px; margin:20px 0;" contenteditable>LAUT GEGEN RECHTS</div>
                <div style="font-size:35px; font-weight:bold; margin-top:10px;">
                    <span contenteditable>01. FEB</span> • <span contenteditable>LINZ</span> • <span contenteditable>14:00</span>
                </div>
            </div>
        </div>
    `,

    // 2. FEB 08: LaKo & BV (Konferenz Style)
    evt25Lako: `
        <div class="tpl-25-lako h-100 flex-col" style="background:#003366; color:white; padding:50px;">
            <div style="border-left:10px solid var(--gj-neon); padding-left:40px; display:flex; flex-direction:column; justify-content:center; height:100%;">
                <div style="font-family:'Courier New'; font-size:30px; margin-bottom:20px;">INTERN // KONFERENZ</div>
                <h1 style="font-family:var(--font-headline); font-size:90px; margin:0;" contenteditable>LaKo &<br>BV 2025</h1>
                <p style="font-size:35px; color:#ccc; margin-top:20px;" contenteditable>Landeskonferenz & Bundesversammlung.<br>Wir wählen, wir entscheiden.</p>
                <div style="margin-top:auto; font-size:35px; font-weight:bold; background:white; color:#003366; display:inline-block; padding:15px; width:fit-content;">
                    <span contenteditable>08.02.2025</span> | <span contenteditable>10:00 UHR</span> | <span contenteditable>ORT TBA</span>
                </div>
            </div>
        </div>
    `,

    // 3. FEB 14: KAPITALISMUSKRITIK & HÄKELN (Cozy & Punk)
    evt25Haekeln: `
        <div class="tpl-25-hkln h-100 flex-col" style="background:#f4d03f; color:black; padding:40px; justify-content:center; align-items:center; text-align:center;">
            <div style="font-size:100px;">🧶🔥</div>
            <h1 style="font-family:var(--font-headline); font-size:70px; margin:20px 0;" contenteditable>KAPITALISMUS-<br>KRITIK & HÄKELN</h1>
            <div style="background:white; border:4px dashed black; padding:30px; font-size:30px; transform:rotate(2deg);">
                <p contenteditable>"Smash the Patriarchy,<br>stitch by stitch."</p>
            </div>
            <div style="margin-top:40px; font-weight:bold; font-size:35px;">
                <span contenteditable>14. FEB</span> • <span contenteditable>18:00</span> • <span contenteditable>GJ BÜRO</span>
            </div>
        </div>
    `,

    // 4. FEB 22: VORSTANDSKLAUSUR (Locked In)
    evt25Klausur: `
        <div class="tpl-25-klau h-100 flex-col" style="background:#222; color:white; padding:50px; justify-content:center;">
            <div style="border:2px solid #555; padding:40px; border-radius:20px;">
                <div style="color:var(--gj-neon); font-size:25px; letter-spacing:5px; margin-bottom:20px;">CLOSED SESSION</div>
                <h1 style="font-family:var(--font-headline); font-size:80px; margin:0;" contenteditable>VORSTANDS<br>KLAUSUR</h1>
                <div style="width:100px; height:4px; background:white; margin:30px 0;"></div>
                <div style="font-size:30px; color:#aaa;">Wir planen das Jahr.</div>
                <div style="margin-top:40px; font-size:30px; font-weight:bold;">
                    <span contenteditable>22.-23. FEB</span> • <span contenteditable>HÜTTE/ORT</span>
                </div>
            </div>
        </div>
    `,

    // 5. MAR 22: DISKUSSION GIRLBOSS (Feministisch)
    evt25Girlboss: `
        <div class="tpl-25-girl h-100 flex-col" style="background:#ff99cc; color:black; padding:40px; justify-content:center; align-items:center; text-align:center;">
            <div style="border:6px solid black; background:white; padding:50px; box-shadow:15px 15px 0 black;">
                <h1 style="font-family:var(--font-headline); font-size:70px; margin:0;" contenteditable>GIRLBOSS<br>ODER<br>BEFREIUNG?</h1>
                <div style="margin:20px 0; font-size:30px; font-weight:bold; background:black; color:white; padding:5px;">DISKUSSIONSABEND</div>
                <div style="font-size:30px; margin-top:20px;">
                    <span contenteditable>22. MÄRZ</span> | <span contenteditable>19:00</span> | <span contenteditable>LINZ</span>
                </div>
            </div>
        </div>
    `,

    // 6. APR 01: ARGUMENTATIONSTRAINING (Scharf & Smart)
    evt25Argue: `
        <div class="tpl-25-argu h-100 flex-col" style="background:white; padding:50px;">
            <h1 style="font-family:var(--font-headline); font-size:60px; color:black; margin-bottom:40px;" contenteditable>ARGUMENTATIONS<br>TRAINING<br><span style="color:red;">GEGEN RECHTS</span></h1>
            <div style="flex:1; display:flex; flex-direction:column; gap:20px; font-size:35px;">
                <div style="display:flex; align-items:center;">💬 <span style="margin-left:20px;" contenteditable>Stammtischparolen kontern</span></div>
                <div style="display:flex; align-items:center;">🧠 <span style="margin-left:20px;" contenteditable>Rhetorik schärfen</span></div>
                <div style="display:flex; align-items:center;">🛡️ <span style="margin-left:20px;" contenteditable>Sicher auftreten</span></div>
            </div>
            <div style="background:black; color:white; padding:20px; text-align:center; font-weight:bold; font-size:30px; margin-top:30px;">
                <span contenteditable>01. APRIL</span> • <span contenteditable>18:00</span> • <span contenteditable>ORT</span>
            </div>
        </div>
    `,

    // 7. APR 18: PRAXISSTAMMTISCH (Bierdeckel Look)
    evt25Praxis: `
        <div class="tpl-25-prax h-100 flex-col" style="background:url('https://www.transparenttextures.com/patterns/wood-pattern.png'), #d2b48c; padding:40px; justify-content:center; align-items:center;">
            <div style="width:600px; height:600px; background:white; border-radius:50%; border:10px solid #a0522d; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; padding:40px; box-shadow:0 10px 30px rgba(0,0,0,0.3);">
                <div style="font-family:var(--font-headline); font-size:60px; line-height:1;" contenteditable>PRAXIS<br>STAMMTISCH</div>
                <div style="width:200px; height:4px; background:black; margin:20px 0;"></div>
                <p style="font-size:30px;" contenteditable>Politik, Praxis &<br>kalte Getränke.</p>
                <div style="font-weight:bold; font-size:35px; margin-top:20px; color:#a0522d;">
                    <span contenteditable>18.04.</span> • <span contenteditable>LOKAL</span> • <span contenteditable>19:00</span>
                </div>
            </div>
        </div>
    `,

    // 8. MAY 11: BEFREIUNGSFEIER (Respektvoll)
    evt25Befrei: `
        <div class="tpl-25-befr h-100 flex-col" style="background:#333; color:white; padding:60px; text-align:center; justify-content:center;">
            <div style="border:1px solid white; padding:60px;">
                <div style="font-size:80px; margin-bottom:20px;">🌹</div>
                <h1 style="font-family:var(--font-headline); font-size:60px; margin:0;" contenteditable>BEFREIUNGSFEIER<br>MAUTHAUSEN</h1>
                <p style="font-size:30px; margin:30px 0; color:#ccc;" contenteditable>Niemals vergessen.<br>Nie wieder Faschismus.</p>
                <div style="font-size:25px; font-weight:bold; border-top:1px solid #777; padding-top:20px;">
                    <span contenteditable>11. MAI 2025</span> | <span contenteditable>TREFFPUNKT LINZ HBF</span> | <span contenteditable>ZEIT TBA</span>
                </div>
            </div>
        </div>
    `,

    // 9. JUN: KLEIDERTAUSCH (Nachhaltig & Bunt)
    evt25Kleid: `
        <div class="tpl-25-klei h-100 flex-col" style="background:#e0f2f1; padding:40px; align-items:center; justify-content:center;">
            <div style="font-size:100px;">👕👗♻️</div>
            <h1 style="font-family:var(--font-headline); font-size:80px; color:#00695c; text-align:center; margin:20px 0;" contenteditable>KLEIDER<br>TAUSCH</h1>
            <div style="background:white; padding:30px; border-radius:20px; font-size:30px; text-align:center; color:#555; box-shadow:0 10px 20px rgba(0,0,0,0.1);">
                <p contenteditable>Bring Altes,<br>nimm Neues.</p>
                <div style="margin-top:20px; font-weight:bold; color:#00695c;">
                    <span contenteditable>JUNI 2025</span> • <span contenteditable>BÜRO</span> • <span contenteditable>14:00</span>
                </div>
            </div>
        </div>
    `,

    // 10. JUN: KONSUMKRITIK (Editorial Style)
    evt25Konsum: `
        <div class="tpl-25-kons h-100 flex-col" style="background:white; color:black; padding:50px;">
            <div style="font-size:150px; font-weight:bold; line-height:0.8; opacity:0.1; position:absolute; top:20px; left:20px;">BUY<br>LESS</div>
            <div style="position:relative; z-index:2; margin-top:auto;">
                <h1 style="font-family:var(--font-headline); font-size:70px; margin:0;" contenteditable>KONSUMKRITIK</h1>
                <div style="font-size:40px; background:black; color:white; display:inline-block; padding:5px 20px; margin-bottom:20px;">DISKUSSIONSABEND</div>
                <p style="font-size:30px; max-width:600px;" contenteditable>Brauchen wir das wirklich? Über Fast Fashion, Kapitalismus und Alternativen.</p>
                <div style="margin-top:40px; font-weight:bold; font-size:30px; border-left:4px solid black; padding-left:20px;">
                    <span contenteditable>JUNI 2025</span><br><span contenteditable>ORT TBA</span><br><span contenteditable>18:00</span>
                </div>
            </div>
        </div>
    `,

    // 11. AUG: SOMMERCAMP (Outdoor & Fun)
    evt25Camp: `
        <div class="tpl-25-camp h-100 flex-col" style="background:linear-gradient(to bottom, #4facfe 0%, #00f2fe 100%); color:white; padding:40px; text-align:center; justify-content:center;">
            <div style="font-size:100px; text-shadow:0 10px 20px rgba(0,0,0,0.2);">⛺️🔥☀️</div>
            <h1 style="font-family:var(--font-headline); font-size:90px; margin:20px 0; text-shadow:0 5px 10px rgba(0,0,0,0.2);" contenteditable>SOMMER<br>CAMP '25</h1>
            <div style="background:white; color:#0083b0; padding:20px 40px; border-radius:50px; font-size:35px; font-weight:bold; display:inline-block; margin-top:20px;">
                Politik, Party & See.
            </div>
            <div style="margin-top:40px; font-size:30px; font-weight:bold;">
                <span contenteditable>AUGUST 2025</span> • <span contenteditable>ANMELDUNG AB SOFORT</span>
            </div>
        </div>
    `,

    // 12. SEP: AWARENESS WORKSHOP (Safe Space Design)
    evt25Aware: `
        <div class="tpl-25-awar h-100 flex-col" style="background:#f3e5f5; color:#4a148c; padding:50px; justify-content:center; align-items:center;">
            <div style="border:4px solid #ab47bc; border-radius:30px; padding:50px; text-align:center; background:white;">
                <h1 style="font-family:var(--font-headline); font-size:60px; margin:0 0 20px 0;" contenteditable>AWARENESS<br>WORKSHOP</h1>
                <p style="font-size:30px; color:#666;" contenteditable>Wie schaffen wir sichere Räume?<br>Lerne Grenzen zu wahren.</p>
                <div style="margin-top:40px; display:flex; justify-content:space-around; font-size:25px; font-weight:bold; color:#7b1fa2;">
                    <div><span contenteditable>SEPTEMBER</span></div>
                    <div>•</div>
                    <div><span contenteditable>GJ BÜRO</span></div>
                    <div>•</div>
                    <div><span contenteditable>10:00 - 16:00</span></div>
                </div>
            </div>
        </div>
    `,

    // 13. SEP 07: BUCHCLUB 1 (Still)
    evt25Book1: `
        <div class="tpl-25-bk1 h-100 flex-col" style="background:#d7ccc8; padding:40px; align-items:center; justify-content:center;">
            <div style="background:#5d4037; color:white; width:500px; height:700px; padding:40px; display:flex; flex-direction:column; box-shadow:10px 10px 30px rgba(0,0,0,0.3); border-left:20px solid #3e2723;">
                <div style="font-family:'Courier New'; font-size:25px; margin-bottom:auto;">BUCHCLUB</div>
                <h1 style="font-family:'Times New Roman'; font-style:italic; font-size:60px; line-height:1.1;" contenteditable>"Und alle<br>so still"</h1>
                <p style="font-size:25px; margin-top:20px;" contenteditable>von Mareike Fallwickl</p>
                <div style="margin-top:auto; border-top:1px solid white; padding-top:20px; font-size:25px;">
                    <span contenteditable>07. SEPT</span> • <span contenteditable>CAFE TBA</span> • <span contenteditable>18:00</span>
                </div>
            </div>
        </div>
    `,

    // 14. OCT 05: BUCHCLUB 2 (Mama)
    evt25Book2: `
        <div class="tpl-25-bk2 h-100 flex-col" style="background:#fff9c4; padding:40px; align-items:center; justify-content:center;">
            <div style="background:#fbc02d; color:black; width:500px; height:700px; padding:40px; display:flex; flex-direction:column; box-shadow:10px 10px 30px rgba(0,0,0,0.2); border-left:20px solid #f57f17;">
                <div style="font-family:'Courier New'; font-size:25px; margin-bottom:auto;">BUCHCLUB</div>
                <h1 style="font-family:'Times New Roman'; font-style:italic; font-size:60px; line-height:1.1;" contenteditable>"Mama, bitte<br>lern Deutsch"</h1>
                <p style="font-size:25px; margin-top:20px;" contenteditable>Diskussion & Austausch</p>
                <div style="margin-top:auto; border-top:1px solid black; padding-top:20px; font-size:25px;">
                    <span contenteditable>05. OKT</span> • <span contenteditable>ORT TBA</span> • <span contenteditable>18:00</span>
                </div>
            </div>
        </div>
    `,

    // 15. NOV: MIGRATION WORKSHOP (Ernst & Informativ)
    evt25Migra: `
        <div class="tpl-25-mig h-100 flex-col" style="background:#e3f2fd; color:#0d47a1; padding:50px;">
            <div style="border:4px solid #1565c0; height:100%; padding:40px; display:flex; flex-direction:column; justify-content:center;">
                <h1 style="font-family:var(--font-headline); font-size:70px; margin:0;" contenteditable>WORKSHOP:<br>MIGRATION<br>& FLUCHT</h1>
                <p style="font-size:35px; color:#1e88e5; margin:30px 0;" contenteditable>Fakten gegen Vorurteile.<br>Hintergründe verstehen.</p>
                <div style="background:#1565c0; color:white; padding:20px; font-size:30px; font-weight:bold; align-self:flex-start;">
                    <span contenteditable>NOVEMBER 2025</span> | <span contenteditable>LINZ</span> | <span contenteditable>10:00 - 15:00</span>
                </div>
            </div>
        </div>
    `,

    // 16. DEC 05: KEKSEBACKEN (Weihnachtlich)
    evt25Keks: `
        <div class="tpl-25-keks h-100 flex-col" style="background:#8d6e63; color:white; padding:40px; text-align:center; justify-content:center;">
            <div style="border:4px dashed white; border-radius:30px; padding:50px;">
                <div style="font-size:80px;">🍪🎄✨</div>
                <h1 style="font-family:var(--font-headline); font-size:80px; margin:20px 0;" contenteditable>KEKSE<br>BACKEN</h1>
                <p style="font-size:30px;" contenteditable>Gemeinsam backen & naschen.</p>
                <div style="margin-top:30px; font-size:35px; font-weight:bold; color:#ffcc80;">
                    <span contenteditable>05. DEZ</span> • <span contenteditable>GJ KÜCHE</span> • <span contenteditable>17:00</span>
                </div>
            </div>
        </div>
    `,

    // 17. DEC 13: PUBQUIZ (Kneipen Look)
    evt25Quiz: `
        <div class="tpl-25-quiz h-100 flex-col" style="background:#1a237e; color:white; padding:40px; justify-content:center; align-items:center;">
            <div style="text-align:center; border:6px double #ffeb3b; padding:50px; background:rgba(0,0,0,0.3);">
                <div style="font-size:80px;">🍻🧠❓</div>
                <h1 style="font-family:var(--font-headline); font-size:70px; color:#ffeb3b; margin:20px 0; text-shadow:0 0 20px #ffeb3b;" contenteditable>WINTER<br>PUBQUIZ</h1>
                <p style="font-size:30px;" contenteditable>Wer weiß am meisten?<br>Teams bis 4 Personen.</p>
                <div style="margin-top:40px; font-weight:bold; font-size:30px;">
                    <span contenteditable>13. DEZEMBER</span> • <span contenteditable>PUB TBA</span> • <span contenteditable>19:00</span>
                </div>
            </div>
        </div>
    `,

    // --- V2025 RELOADED (FULL CONTENT & IMAGES) ---

    // 1. FEB 01: BBB DEMO (Laut, Bild im Hintergrund, viel Info)
    evt25FullBBB: `
        <div class="tpl-25f-bbb h-100 flex-col" style="position:relative; color:white;">
            <div class="g-img-bg user-image-target" style="position:absolute; inset:0; background-image:url('https://images.unsplash.com/photo-1547082688-9077fe60b8f9'); filter:brightness(0.6);"></div>
            
            <div style="position:relative; z-index:2; height:100%; display:flex; flex-direction:column; padding:40px;">
                <div style="align-self:flex-start; background:var(--gj-neon); color:black; padding:10px 20px; font-weight:bold; font-size:30px; transform:rotate(-2deg);">
                    📣 LAUT GEGEN RECHTS
                </div>
                
                <h1 style="font-family:var(--font-headline); font-size:110px; line-height:0.9; margin:20px 0; text-shadow:5px 5px 0 black;" contenteditable>
                    BBB DEMO:<br>WIR BLEIBEN<br>LAUT!
                </h1>
                
                <div style="background:rgba(0,0,0,0.8); border-left:6px solid var(--gj-neon); padding:30px; margin-top:auto; margin-bottom:40px; backdrop-filter:blur(5px);">
                    <h3 style="color:var(--gj-neon); margin:0 0 15px 0; font-size:35px;">WARUM DU KOMMEN MUSST:</h3>
                    <ul style="font-size:30px; line-height:1.5; padding-left:30px; margin:0;">
                        <li contenteditable>Zeig Haltung gegen Faschismus</li>
                        <li contenteditable>Gemeinsam sind wir viele</li>
                        <li contenteditable>Reden, Musik & Widerstand</li>
                    </ul>
                </div>
                
                <div style="background:white; color:black; padding:20px; display:flex; justify-content:space-between; font-weight:bold; font-size:35px; align-items:center;">
                    <div>📅 01. FEBRUAR</div>
                    <div>📍 LINZ HBF</div>
                    <div style="background:black; color:white; padding:5px 15px;">14:00 UHR</div>
                </div>
            </div>
        </div>
    `,

    // 2. FEB 08: LAKO & BV (Konferenz mit Agenda Split)
    evt25FullLako: `
        <div class="tpl-25f-lako h-100 flex-col" style="background:white; display:grid; grid-template-rows:1fr 1fr;">
            <div style="position:relative; overflow:hidden;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1544531586-fde5298cdd40');"></div>
                <div style="position:absolute; inset:0; background:linear-gradient(to right, rgba(0,51,102,0.9), transparent);"></div>
                
                <div style="position:absolute; top:40px; left:40px; color:white;">
                    <div style="font-family:'Courier New'; font-size:30px; margin-bottom:10px;">LANDESKONFERENZ 2025</div>
                    <h1 style="font-family:var(--font-headline); font-size:90px; line-height:1; margin:0;" contenteditable>LAKO & BV<br>IN LINZ</h1>
                </div>
            </div>
            
            <div style="background:#003366; color:white; padding:40px; display:grid; grid-template-columns:1fr 1fr; gap:40px;">
                <div>
                    <h3 style="color:var(--gj-neon); border-bottom:2px solid white; padding-bottom:10px; margin-top:0;">TAGESORDNUNG</h3>
                    <ul style="font-size:28px; line-height:1.6; padding-left:25px;">
                        <li contenteditable>10:00 - Eröffnung & Bericht</li>
                        <li contenteditable>12:00 - Mittagspause 🍕</li>
                        <li contenteditable>13:30 - Neuwahlen Vorstand</li>
                        <li contenteditable>16:00 - Antragsdebatte</li>
                    </ul>
                </div>
                <div style="background:rgba(255,255,255,0.1); padding:25px; border-radius:15px;">
                    <div style="font-size:25px; font-weight:bold; margin-bottom:15px;">📍 LOCATION UPDATE</div>
                    <p style="font-size:28px; margin:0;" contenteditable>
                        Wir treffen uns im Wissensturm, 15. Stock.<br><br>
                        <b>Bring mit:</b> Laptop & Stimmkarte!
                    </p>
                    <div style="margin-top:20px; font-size:40px; font-weight:bold; color:var(--gj-neon);">
                        08.02. | 10:00
                    </div>
                </div>
            </div>
        </div>
    `,

    // 3. FEB 14 & DEC 05: COZY CRAFTS (Häkeln/Backen - Polaroid Style)
    evt25FullCozy: `
        <div class="tpl-25f-cozy h-100 flex-col" style="background:url('https://www.transparenttextures.com/patterns/cubes.png'), #e0c090; padding:40px; justify-content:center; align-items:center;">
            
            <div style="position:relative; width:100%; max-width:800px; height:800px;">
                
                <div style="position:absolute; top:0; right:0; width:400px; height:400px; background:white; padding:15px; transform:rotate(10deg); box-shadow:0 10px 20px rgba(0,0,0,0.2);">
                    <div class="g-img-bg user-image-target" style="width:100%; height:85%; background-image:url('https://images.unsplash.com/photo-1615486511484-92e172cc416d'); background-size:cover;"></div>
                    <div style="text-align:center; font-family:'Permanent Marker'; margin-top:10px; font-size:25px; color:#555;">Inspiration 🧶</div>
                </div>

                <div style="position:absolute; top:100px; left:0; width:550px; background:white; padding:40px; transform:rotate(-5deg); box-shadow:0 20px 50px rgba(0,0,0,0.3);">
                    <div style="font-family:var(--font-headline); font-size:60px; line-height:1; margin-bottom:20px;" contenteditable>KAPITALISMUS<br>KRITIK &<br>HÄKELN</div>
                    
                    <div style="border-top:4px dashed #ccc; margin:20px 0;"></div>
                    
                    <div style="display:flex; flex-direction:column; gap:15px; font-size:30px;">
                        <div style="display:flex;"><b>WANN:</b> <span style="margin-left:10px;" contenteditable>14. Feb, 18:00</span></div>
                        <div style="display:flex;"><b>WO:</b> <span style="margin-left:10px;" contenteditable>GJ Büro (Küche)</span></div>
                        <div style="display:flex;"><b>STOFF:</b> <span style="margin-left:10px;" contenteditable>Wolle & Tee inkl.</span></div>
                    </div>
                    
                    <div style="margin-top:30px; background:#ff6b6b; color:white; padding:10px; text-align:center; font-weight:bold; font-size:25px; transform:rotate(-2deg);">
                        ANFÄNGER*INNEN WELCOME!
                    </div>
                </div>
                
                <div style="position:absolute; bottom:50px; right:50px; font-size:100px;">🧶✨</div>
            </div>
        </div>
    `,

    // 4. MAR/JUN/OCT: DISKUSSION & BUCH (Editorial mit Zitat)
    evt25FullTalk: `
        <div class="tpl-25f-talk h-100 flex-col" style="background:#f4f4f4;">
            <div style="height:55%; position:relative;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5');"></div>
                <div style="position:absolute; bottom:-30px; left:40px; background:white; padding:30px; box-shadow:10px 10px 0 black; max-width:80%;">
                    <h1 style="font-family:var(--font-headline); font-size:60px; margin:0; line-height:1;" contenteditable>GIRLBOSS ODER<br>BEFREIUNG?</h1>
                </div>
            </div>
            
            <div style="flex:1; padding:60px 40px 40px 40px; display:flex; flex-direction:column;">
                <div style="margin-left:auto; background:black; color:white; padding:5px 15px; font-weight:bold; font-size:25px;">DISKUSSIONSABEND</div>
                
                <p style="font-size:30px; line-height:1.4; color:#333; margin-top:20px;" contenteditable>
                    Ist "Lean In" Feminismus wirklich die Lösung? Wir diskutieren über Karriere, Kapitalismus und echte Emanzipation.
                </p>
                
                <div style="margin-top:auto; display:grid; grid-template-columns:1fr 1fr; gap:20px; border-top:2px solid #ccc; padding-top:20px;">
                    <div>
                        <div style="font-size:20px; color:#888;">DATUM</div>
                        <div style="font-size:35px; font-weight:bold;" contenteditable>22. MÄRZ</div>
                    </div>
                    <div>
                        <div style="font-size:20px; color:#888;">ORT</div>
                        <div style="font-size:35px; font-weight:bold;" contenteditable>BÜRO LINZ</div>
                    </div>
                </div>
            </div>
        </div>
    `,

    // 5. APR/SEP/NOV: WORKSHOPS (Strukturiert & Grid)
    evt25FullWork: `
        <div class="tpl-25f-work h-100 flex-col" style="background:var(--gj-dark); color:white; padding:40px;">
            <div style="display:grid; grid-template-columns:2fr 1fr; gap:30px; margin-bottom:30px;">
                <div style="background:var(--gj-neon); color:black; padding:30px; border-radius:20px;">
                    <div style="font-size:25px; font-weight:bold; margin-bottom:10px;">WORKSHOP THEMA:</div>
                    <h1 style="font-family:var(--font-headline); font-size:60px; line-height:0.9; margin:0;" contenteditable>ARGUMENTATION<br>GEGEN RECHTS</h1>
                </div>
                <div style="background:white; border-radius:20px; overflow:hidden;">
                    <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1557804506-669a67965ba0');"></div>
                </div>
            </div>
            
            <div style="background:#2a2a2a; border-radius:20px; padding:40px; flex:1; display:flex; flex-direction:column;">
                <h2 style="margin-top:0; border-bottom:1px solid #555; padding-bottom:15px;">DAS LERNST DU:</h2>
                
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:30px; margin-top:20px;">
                    <div style="background:rgba(255,255,255,0.05); padding:20px; border-radius:10px;">
                        <div style="font-size:40px;">💬</div>
                        <div style="font-size:25px; font-weight:bold; margin-top:10px;" contenteditable>Parolen kontern</div>
                        <div style="font-size:20px; opacity:0.7;">Strategien für den Stammtisch</div>
                    </div>
                    <div style="background:rgba(255,255,255,0.05); padding:20px; border-radius:10px;">
                        <div style="font-size:40px;">🧠</div>
                        <div style="font-size:25px; font-weight:bold; margin-top:10px;" contenteditable>Rhetorik</div>
                        <div style="font-size:20px; opacity:0.7;">Sicher auftreten</div>
                    </div>
                    <div style="background:rgba(255,255,255,0.05); padding:20px; border-radius:10px;">
                        <div style="font-size:40px;">🛡️</div>
                        <div style="font-size:25px; font-weight:bold; margin-top:10px;" contenteditable>Selbstschutz</div>
                        <div style="font-size:20px; opacity:0.7;">Grenzen setzen</div>
                    </div>
                    <div style="background:var(--gj-neon); color:black; padding:20px; border-radius:10px; display:flex; flex-direction:column; justify-content:center; text-align:center;">
                        <div style="font-size:20px; font-weight:bold;">DATUM:</div>
                        <div style="font-size:35px; font-weight:bold;" contenteditable>01. APRIL</div>
                        <div style="font-size:25px;">18:00 UHR</div>
                    </div>
                </div>
            </div>
        </div>
    `,

    // 6. JUN: KLEIDERTAUSCH (Hintergrund-Muster & Sticker)
    evt25FullSwap: `
        <div class="tpl-25f-swap h-100 flex-col" style="background:#b2dfdb; position:relative; overflow:hidden;">
            <div style="position:absolute; inset:0; opacity:0.1; background-image:radial-gradient(#00695c 2px, transparent 2px); background-size:30px 30px;"></div>
            
            <div style="flex:1; padding:40px; display:flex; flex-direction:column; align-items:center; justify-content:center;">
                
                <div style="display:flex; gap:20px; margin-bottom:30px; transform:rotate(-2deg);">
                    <div style="width:250px; height:300px; background:white; padding:10px; box-shadow:0 10px 20px rgba(0,0,0,0.1);">
                        <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1523381210434-271e8be1f52b');"></div>
                    </div>
                    <div style="width:250px; height:300px; background:white; padding:10px; box-shadow:0 10px 20px rgba(0,0,0,0.1); transform:translateY(30px) rotate(4deg);">
                        <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1489987707025-afc232f7ea0f');"></div>
                    </div>
                </div>
                
                <h1 style="font-family:var(--font-headline); font-size:90px; color:#004d40; text-shadow:3px 3px 0 white; margin:0;" contenteditable>KLEIDER<br>TAUSCH</h1>
                
                <div style="background:white; padding:30px; border-radius:20px; width:100%; margin-top:30px; box-shadow:0 10px 30px rgba(0,0,0,0.1);">
                    <div style="display:flex; justify-content:space-around; font-size:30px; font-weight:bold; color:#00695c;">
                        <div style="text-align:center;">
                            <div style="font-size:40px;">♻️</div>
                            <span contenteditable>Bring Altes</span>
                        </div>
                        <div style="text-align:center;">
                            <div style="font-size:40px;">🎁</div>
                            <span contenteditable>Nimm Neues</span>
                        </div>
                        <div style="text-align:center;">
                            <div style="font-size:40px;">🍰</div>
                            <span contenteditable>Kaffee & Kuchen</span>
                        </div>
                    </div>
                    
                    <div style="text-align:center; margin-top:30px; border-top:2px dashed #ccc; padding-top:20px; font-size:35px; font-weight:bold;">
                        <span contenteditable>JUNI 2025</span> • <span contenteditable>14:00 - 18:00</span>
                    </div>
                </div>
            </div>
        </div>
    `,

    // --- V42 BOOK CLUB (10 Varianten) ---

    // 1. THE EDITORIAL (Wie ein Magazin-Cover, sehr clean)
    bookEdit: `
        <div class="tpl-bk-edit h-100 flex-col" style="background:#f4f4f4; padding:40px;">
            <div style="flex:1; background:white; padding:40px; display:grid; grid-template-columns:1fr 1.2fr; gap:40px; box-shadow:0 10px 30px rgba(0,0,0,0.05);">
                <div style="background:#ddd; position:relative; box-shadow:5px 5px 15px rgba(0,0,0,0.2);">
                    <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1544947950-fa07a98d237f');"></div>
                </div>
                
                <div style="display:flex; flex-direction:column; justify-content:center;">
                    <div style="font-family:'Courier New'; color:#999; font-size:25px; margin-bottom:20px;">BUCH DES MONATS</div>
                    <h1 style="font-family:'Times New Roman', serif; font-size:55px; line-height:1.1; margin:0 0 20px 0;" contenteditable>
                        "Und alle<br>so still"
                    </h1>
                    <div style="font-size:30px; font-weight:bold; margin-bottom:30px;" contenteditable>von Mareike Fallwickl</div>
                    
                    <p style="font-size:25px; color:#555; line-height:1.4;" contenteditable>
                        Wir diskutieren über Care-Arbeit, Wut und Widerstand. Sei dabei!
                    </p>
                    
                    <div style="margin-top:auto; border-top:2px solid black; padding-top:20px; font-weight:bold; font-size:25px;">
                        <span contenteditable>07. SEPT</span> • <span contenteditable>18:00</span>
                    </div>
                </div>
            </div>
        </div>
    `,

    // 2. THE COZY READER (Warm, Kaffee-Vibe)
    bookCozy: `
        <div class="tpl-bk-cozy h-100 flex-col" style="background:#d7ccc8; justify-content:center; align-items:center; padding:40px;">
            <div style="width:650px; height:650px; background:#5d4037; border-radius:50%; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; color:white; padding:60px; position:relative;">
                <div style="position:absolute; inset:20px; border:2px dashed #a1887f; border-radius:50%;"></div>
                
                <div style="font-family:'Courier New'; font-size:30px; background:#8d6e63; padding:5px 20px; border-radius:20px; margin-bottom:30px;">READING TIME</div>
                
                <h1 style="font-family:var(--font-headline); font-size:60px; line-height:1.1; margin:0;" contenteditable>
                    GEMEINSAM<br>LESEN &<br>DISKUTIEREN
                </h1>
                
                <div style="margin-top:30px; font-size:30px;" contenteditable>
                    Buch: "Mama, bitte lern Deutsch"
                </div>
                
                <div style="margin-top:40px; font-weight:bold; font-size:35px; color:#ffcc80;">
                    05. OKT • CAFE VALENTIN
                </div>
            </div>
        </div>
    `,

    // 3. THE QUOTE (Fokus auf Textpassage)
    bookQuote: `
        <div class="tpl-bk-quot h-100 flex-col" style="background:#222; color:white; padding:50px;">
            <div style="font-size:100px; color:var(--gj-neon); line-height:0.5;">“</div>
            
            <div style="flex:1; display:flex; align-items:center;">
                <h1 style="font-family:'Times New Roman', serif; font-style:italic; font-size:50px; line-height:1.3;" contenteditable>
                    Die Wut der Frauen ist das Einzige, wovor sie wirklich Angst haben. Weil sie alles verändern kann.
                </h1>
            </div>
            
            <div style="display:flex; align-items:center; gap:30px; border-top:1px solid #555; padding-top:30px;">
                <div style="width:100px; height:150px; background:#444;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1544947950-fa07a98d237f');"></div>
                </div>
                <div>
                    <div style="color:var(--gj-neon); font-size:25px; font-weight:bold;">BUCHCLUB TREFFEN</div>
                    <div style="font-size:35px; font-weight:bold;" contenteditable>15. NOV, 19:00</div>
                    <div style="font-size:25px; color:#ccc;" contenteditable>Wir besprechen Kap. 1-3</div>
                </div>
            </div>
        </div>
    `,

    // 4. THE REVIEW (5 Sterne Bewertung Stil)
    bookReview: `
        <div class="tpl-bk-rev h-100 flex-col" style="background:var(--gj-neon); padding:40px; justify-content:center; align-items:center;">
            <div style="background:white; padding:50px; width:100%; box-shadow:20px 20px 0 black; text-align:center;">
                <div style="font-size:80px; color:#ffcc00; margin-bottom:20px;">★★★★★</div>
                
                <h1 style="font-family:var(--font-headline); font-size:70px; margin:0; line-height:1;" contenteditable>MUST READ!</h1>
                
                <div style="margin:30px auto; width:200px; height:300px; background:#ddd; box-shadow:5px 5px 10px rgba(0,0,0,0.2);">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1512820790803-83ca734da794');"></div>
                </div>
                
                <p style="font-size:30px; font-weight:bold;" contenteditable>
                    Komm zur Diskussion.<br>Es gibt Snacks!
                </p>
                
                <div style="margin-top:30px; background:black; color:white; display:inline-block; padding:10px 30px; font-size:30px; font-weight:bold;">
                    DIENSTAG • 18:00
                </div>
            </div>
        </div>
    `,

    // 5. THE STACK (Mehrere Bücher / Auswahl)
    bookStack: `
        <div class="tpl-bk-stk h-100 flex-col" style="background:#e3f2fd; padding:40px;">
            <h1 style="font-family:var(--font-headline); font-size:60px; color:#0d47a1; margin-bottom:30px;" contenteditable>WAS WIR<br>GERADE LESEN:</h1>
            
            <div style="flex:1; display:flex; justify-content:space-between; align-items:flex-end; padding-bottom:40px;">
                <div style="width:30%; height:60%; background:white; padding:10px; transform:rotate(-5deg); box-shadow:0 10px 20px rgba(0,0,0,0.1);">
                    <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1544947950-fa07a98d237f');"></div>
                </div>
                <div style="width:30%; height:70%; background:white; padding:10px; transform:rotate(2deg); z-index:2; box-shadow:0 10px 30px rgba(0,0,0,0.2);">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1512820790803-83ca734da794');"></div>
                </div>
                <div style="width:30%; height:60%; background:white; padding:10px; transform:rotate(5deg); box-shadow:0 10px 20px rgba(0,0,0,0.1);">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73');"></div>
                </div>
            </div>
            
            <div style="text-align:center; font-size:30px; font-weight:bold; color:#0d47a1;">
                Wähl dein Favorit für den nächsten Club!
            </div>
        </div>
    `,

    // 6. THE PAPERBACK (Papier Textur Look)
    bookPaper: `
        <div class="tpl-bk-pap h-100 flex-col" style="background:url('https://www.transparenttextures.com/patterns/cream-paper.png'), #fffdf0; padding:50px;">
            <div style="border:2px solid black; height:100%; padding:30px; display:flex; flex-direction:column; align-items:center; justify-content:center;">
                <div style="font-family:'Courier New'; font-weight:bold; font-size:30px; text-decoration:underline; margin-bottom:30px;">GJ BOOK CLUB</div>
                
                <div style="width:300px; height:450px; background:#ddd; margin-bottom:30px; border:2px solid black;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1544947950-fa07a98d237f'); filter:grayscale(100%) contrast(1.2);"></div>
                </div>
                
                <h1 style="font-family:'Courier New'; font-weight:bold; font-size:40px; text-align:center; margin:0;" contenteditable>
                    THEMA:<br>KLIMAGERECHTIGKEIT
                </h1>
                
                <div style="margin-top:30px; font-size:25px;">
                    Kapitel 4 bis 8 lesen!
                </div>
            </div>
        </div>
    `,

    // 7. BOLD TYPO (Laut & Modern)
    bookBold: `
        <div class="tpl-bk-bld h-100 flex-col" style="background:black; color:white; padding:40px; justify-content:space-between;">
            <h1 style="font-family:var(--font-headline); font-size:120px; line-height:0.8; margin:0; color:var(--gj-neon);" contenteditable>
                BOOK<br>CLUB<br>MEET<br>ING.
            </h1>
            
            <div style="display:flex; justify-content:flex-end;">
                 <div style="width:250px; height:350px; background:#333; transform:rotate(10deg); border:4px solid var(--gj-neon);">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1544947950-fa07a98d237f');"></div>
                 </div>
            </div>
            
            <div style="font-size:40px; font-weight:bold; border-top:2px solid white; padding-top:20px;">
                <span contenteditable>07.09.</span> → <span contenteditable>19:00</span>
            </div>
        </div>
    `,

    // 8. THE BOOKMARK (Lesezeichen Design)
    bookMark: `
        <div class="tpl-bk-mrk h-100 flex-col" style="background:#004d40; padding:40px; align-items:center;">
            <div style="background:#e0f2f1; width:500px; height:100%; box-shadow:0 20px 50px rgba(0,0,0,0.5); display:flex; flex-direction:column; text-align:center; position:relative;">
                <div style="width:40px; height:40px; background:#004d40; border-radius:50%; margin:30px auto;"></div>
                
                <div style="padding:40px; flex:1; display:flex; flex-direction:column; align-items:center;">
                    <div style="font-family:'Times New Roman'; font-style:italic; font-size:40px; color:#00695c;">Lesezirkel</div>
                    <div style="width:100px; height:2px; background:#00695c; margin:20px 0;"></div>
                    
                    <div style="width:250px; height:380px; background:#ccc; margin-bottom:30px;">
                        <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1544947950-fa07a98d237f');"></div>
                    </div>
                    
                    <h2 style="font-size:35px; margin:0;" contenteditable>Diskussion &<br>Austausch</h2>
                    <p style="margin-top:20px; font-size:25px;" contenteditable>Komm vorbei, auch wenn du das Buch noch nicht fertig hast!</p>
                </div>
                
                <div style="width:0; height:0; border-left: 250px solid transparent; border-right: 250px solid transparent; border-top: 50px solid #e0f2f1;"></div>
            </div>
        </div>
    `,

    // 9. DARK ACADEMIA (Düster & Intelligent)
    bookDark: `
        <div class="tpl-bk-drk h-100 flex-col" style="background:#1a1a1a; color:#d4af37; padding:50px; text-align:center; justify-content:center;">
            <div style="border:2px solid #d4af37; padding:50px; height:100%; display:flex; flex-direction:column; justify-content:center; align-items:center;">
                <div style="font-family:'Times New Roman', serif; font-size:80px; margin-bottom:20px;">❦</div>
                <h1 style="font-family:'Times New Roman', serif; font-size:60px; letter-spacing:2px; margin:0 0 30px 0;" contenteditable>
                    LITERATUR<br>KREIS
                </h1>
                
                <div style="width:200px; height:300px; border:1px solid #d4af37; padding:10px; margin-bottom:30px;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1544947950-fa07a98d237f'); opacity:0.8;"></div>
                </div>
                
                <p style="font-size:25px; color:#aaa; font-style:italic;" contenteditable>
                    "Lesen heißt durch fremde Hand träumen."
                </p>
                
                <div style="margin-top:40px; font-size:30px; border-bottom:1px solid #d4af37; padding-bottom:10px;">
                    07. SEPTEMBER • 19:00
                </div>
            </div>
        </div>
    `,

    // 10. SPLIT SCREEN (Foto & Text geteilt)
    bookSplit: `
        <div class="tpl-bk-spl h-100 flex-col" style="background:white; display:grid; grid-template-rows:1fr 1fr;">
            <div style="position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1519682337058-a94d519337bc');"></div>
                 <div style="position:absolute; bottom:20px; right:20px; background:white; padding:10px 20px; font-weight:bold; font-size:25px; border-radius:10px;">
                    Neues Buch!
                 </div>
            </div>
            
            <div style="padding:40px; display:flex; flex-direction:column; justify-content:center;">
                <div style="font-family:var(--font-headline); font-size:40px; color:var(--gj-dark); margin-bottom:10px;" contenteditable>NÄCHSTES TREFFEN</div>
                <h1 style="font-size:60px; line-height:1; margin:0 0 20px 0;" contenteditable>BUCHVORSTELLUNG<br>KLIMA & GERECHTIGKEIT</h1>
                <div style="background:#f4f4f4; padding:20px; border-radius:10px; font-size:25px;">
                    <span contenteditable>📅 11. JUNI</span> • <span contenteditable>📍 LINZ</span>
                </div>
            </div>
        </div>
    `,

    // --- V43 GBW & LEFTIST BOOK CLUB (Kooperation) ---

    // 1. THE THEORY (Rot/Schwarz - Klassischer linker Look)
    gbwRed: `
        <div class="tpl-gbw-red h-100 flex-col" style="background:#b71c1c; color:white; padding:40px; justify-content:center;">
            <div style="border:4px solid white; height:100%; padding:40px; display:flex; flex-direction:column; position:relative;">
                <div style="display:flex; justify-content:space-between; border-bottom:2px solid white; padding-bottom:20px; margin-bottom:30px;">
                    <div style="font-family:'Courier New'; font-weight:bold;">GRÜNE JUGEND</div>
                    <div style="font-family:'Courier New'; font-weight:bold;">X</div>
                    <div style="font-family:'Courier New'; font-weight:bold;">BILDUNGSWERKSTATT</div>
                </div>

                <h1 style="font-family:var(--font-headline); font-size:80px; line-height:0.9; margin:0 0 30px 0;" contenteditable>
                    LINKE<br>THEORIE<br>& PRAXIS
                </h1>

                <div style="display:flex; gap:30px; flex:1;">
                    <div style="width:200px; background:#ddd; border:2px solid white;">
                         <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1544947950-fa07a98d237f'); filter:grayscale(100%) contrast(1.2);"></div>
                    </div>
                    <div style="flex:1; display:flex; flex-direction:column; justify-content:center;">
                        <div style="font-size:30px; font-weight:bold; margin-bottom:10px;" contenteditable>BUCHVORSTELLUNG</div>
                        <p style="font-size:25px; line-height:1.4;" contenteditable>
                            Wir lesen "Kapital & Ideologie".<br>Diskussion mit Autor*in XY.
                        </p>
                    </div>
                </div>

                <div style="background:white; color:#b71c1c; padding:20px; font-weight:bold; font-size:30px; text-align:center; margin-top:30px;">
                    <span contenteditable>DIENSTAG • 19:00 • WISSENSTURM</span>
                </div>
            </div>
        </div>
    `,

    // 2. THE INTELLECTUAL (Clean, Weiß, viel Textraum)
    gbwClean: `
        <div class="tpl-gbw-cln h-100 flex-col" style="background:#f9f9f9; color:#333; padding:50px;">
            <div style="flex:1; display:grid; grid-template-columns:1fr 1.5fr; gap:50px; align-items:center;">
                <div style="background:white; padding:20px; box-shadow:0 20px 40px rgba(0,0,0,0.1); height:80%; transform:rotate(-2deg);">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73');"></div>
                </div>

                <div>
                    <div style="font-size:20px; color:#666; letter-spacing:2px; margin-bottom:10px;">IN KOOPERATION MIT DER GBW</div>
                    <h1 style="font-family:'Times New Roman', serif; font-size:70px; line-height:1; margin:0 0 30px 0; color:black;" contenteditable>
                        DAS ENDE DES<br>KAPITALISMUS?
                    </h1>
                    
                    <div style="border-left:4px solid var(--gj-neon); padding-left:30px; margin-bottom:30px;">
                        <p style="font-size:28px; line-height:1.5;" contenteditable>
                            Eine Buchvorstellung über Postwachstum und neue linke Perspektiven.
                        </p>
                    </div>

                    <div style="display:flex; gap:20px; font-weight:bold; font-size:25px;">
                        <div style="background:#ddd; padding:10px 20px;">12. OKT</div>
                        <div style="background:#ddd; padding:10px 20px;">18:30</div>
                        <div style="background:var(--gj-neon); padding:10px 20px;">Eintritt Frei</div>
                    </div>
                </div>
            </div>
        </div>
    `,

    // 3. THE COLLAGE (Retro, Zeitungsausschnitt-Look)
    gbwCollage: `
        <div class="tpl-gbw-col h-100 flex-col" style="background:#e0e0e0; padding:40px; position:relative;">
            <div style="position:absolute; top:0; left:0; width:100%; height:100%; background-image:radial-gradient(#999 1px, transparent 1px); background-size:20px 20px; opacity:0.3;"></div>
            
            <div style="flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center; z-index:2;">
                <div style="background:black; color:white; padding:10px 30px; transform:rotate(-3deg); font-size:30px; font-weight:bold; margin-bottom:20px;">
                    LESUNG & DISKUSSION
                </div>
                
                <div style="display:flex; gap:0; margin-bottom:30px;">
                    <div style="width:300px; height:400px; background:white; border:2px solid black; padding:10px;">
                         <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1544947950-fa07a98d237f'); filter:grayscale(100%);"></div>
                    </div>
                    <div style="width:300px; height:400px; background:var(--gj-neon); border:2px solid black; border-left:none; padding:30px; display:flex; flex-direction:column; justify-content:center;">
                        <h1 style="font-family:var(--font-headline); font-size:50px; line-height:1;" contenteditable>KLASSEN<br>KAMPF<br>HEUTE</h1>
                    </div>
                </div>
                
                <div style="background:white; border:2px solid black; padding:20px 40px; text-align:center; font-family:'Courier New'; font-size:25px;">
                    <p contenteditable>
                        Ein Abend mit der Grünen<br>Bildungswerkstatt OÖ.
                    </p>
                    <div style="border-top:2px dashed black; margin-top:10px; padding-top:10px; font-weight:bold;">
                        <span contenteditable>15.11.</span> // <span contenteditable>LITERATURHAUS</span>
                    </div>
                </div>
            </div>
        </div>
    `,

    // 4. THE SPEAKER (Fokus auf Gast/Autor*in)
    gbwSpeaker: `
        <div class="tpl-gbw-spk h-100 flex-col" style="background:#263238; color:white; padding:0;">
            <div style="height:55%; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2');"></div>
                 <div style="position:absolute; bottom:0; left:0; width:100%; height:150px; background:linear-gradient(to top, #263238, transparent);"></div>
                 
                 <div style="position:absolute; bottom:20px; left:40px;">
                     <div style="background:var(--gj-neon); color:black; display:inline-block; padding:5px 15px; font-weight:bold;">AUTOR*IN ZU GAST</div>
                 </div>
            </div>
            
            <div style="flex:1; padding:40px;">
                <h1 style="font-family:var(--font-headline); font-size:60px; margin:0 0 20px 0; line-height:1;" contenteditable>
                    SOLIDARISCH<br>WIRTSCHAFTEN
                </h1>
                
                <div style="display:flex; align-items:center; gap:20px; margin-bottom:30px;">
                    <div style="width:60px; height:80px; background:#555;"></div> <div style="font-size:25px; color:#ccc;" contenteditable>Buchvorstellung mit<br>Max Mustermann</div>
                </div>
                
                <div style="border-top:1px solid #555; padding-top:20px; font-size:25px; display:flex; justify-content:space-between;">
                    <span contenteditable>In Koop mit GBW</span>
                    <span contenteditable>15. Nov, 19:00</span>
                </div>
            </div>
        </div>
    `,

    // 5. THE MANIFESTO (Viel Text, Typo-Design)
    gbwType: `
        <div class="tpl-gbw-typ h-100 flex-col" style="background:white; padding:40px; color:black;">
            <div style="border:4px solid black; height:100%; padding:30px; display:flex; flex-direction:column;">
                <div style="font-size:120px; font-weight:900; line-height:0.8; opacity:0.1; margin-bottom:-60px; margin-left:-10px;">READ</div>
                
                <h1 style="font-family:var(--font-headline); font-size:70px; margin:0; position:relative; z-index:2;" contenteditable>
                    LINKE LITERATUR<br><span style="background:var(--gj-neon);">VERSTEHEN.</span>
                </h1>
                
                <div style="flex:1; margin-top:40px; display:flex; gap:30px;">
                    <div style="flex:1; font-size:25px; line-height:1.5;">
                        <p contenteditable>
                            <b>Das Buch:</b><br>
                            "Warum wir den Sozialismus brauchen"<br><br>
                            <b>Das Event:</b><br>
                            Gemeinsam analysieren wir die Thesen und diskutieren Strategien.
                        </p>
                    </div>
                    <div style="width:200px; background:#eee; border:1px solid black;">
                         <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1544947950-fa07a98d237f');"></div>
                    </div>
                </div>
                
                <div style="background:black; color:white; padding:15px; text-align:center; font-weight:bold; font-size:30px; margin-top:20px;">
                    GBW x GRÜNE JUGEND
                </div>
            </div>
        </div>
    `,

    // --- V44 STATEMENT: VEGAN ABGELEHNT ---

    // 1. THE STAMP (Amts-Look)
    statVeganStamp: `
        <div class="tpl-stat-vgn1 h-100 flex-col" style="background:#e0e0e0; padding:50px; justify-content:center; align-items:center;">
            <div style="background:white; width:100%; padding:60px; box-shadow:0 10px 40px rgba(0,0,0,0.2); position:relative; min-height:600px; display:flex; flex-direction:column;">
                
                <div style="font-family:'Courier New'; color:#888; font-size:30px; border-bottom:2px solid #ccc; padding-bottom:20px; margin-bottom:40px; display:flex; justify-content:space-between;">
                    <span>ANTRAG: #VEGAN2025</span>
                    <span>STATUS: OFFEN</span>
                </div>

                <div style="font-size:30px; font-weight:bold; margin-bottom:10px;">FORDERUNG:</div>
                <h1 style="font-family:var(--font-headline); font-size:80px; margin:0; line-height:1;" contenteditable>
                    NUR<br>VEGANES<br>ESSEN
                </h1>

                <div style="position:absolute; top:45%; left:50%; transform:translate(-50%, -50%) rotate(-15deg); border:15px solid #d32f2f; color:#d32f2f; padding:20px 50px; font-size:90px; font-weight:900; font-family:'Courier New'; text-transform:uppercase; letter-spacing:10px; opacity:0.8; mix-blend-mode:multiply; z-index:2;">
                    ABGELEHNT
                </div>

                <div style="margin-top:auto; font-family:'Courier New'; font-size:30px; color:#555; border-top:2px solid #ccc; padding-top:20px;">
                    <p contenteditable>
                        Begründung:<br>
                        "Das haben wir noch nie so gemacht." 🤡
                    </p>
                </div>
            </div>
        </div>
    `,

    // 2. THE ERROR (Rot & Laut)
    statVeganError: `
        <div class="tpl-stat-vgn2 h-100 flex-col" style="background:black; color:white; padding:50px; justify-content:center; align-items:center; text-align:center;">
            <div style="font-size:120px; margin-bottom:20px;">❌</div>
            
            <h1 style="font-family:var(--font-headline); font-size:60px; color:white; margin-bottom:40px;" contenteditable>
                NUR VEGANES ESSEN?
            </h1>
            
            <div style="background:#d32f2f; color:white; padding:20px 60px; font-size:70px; font-weight:bold; border:4px solid white; display:inline-block; box-shadow:0 0 30px #d32f2f;" contenteditable>
                ABGELEHNT.
            </div>
            
            <p style="font-size:30px; margin-top:50px; color:#aaa; font-family:'Courier New';" contenteditable>
                Error 404: Future not found.
            </p>
        </div>
    `,

    // --- V45 GRID SYSTEM (Raster & Ordnung) ---

    // 1. SWISS GRID (Strict Layout, wie Jahresplanung)
    gridSwiss: `
        <div class="tpl-grid-sws h-100 flex-col" style="background:#f4f4f4; color:black; display:grid; grid-template-rows: 100px 1fr 150px; height:100%;">
            
            <div style="border-bottom:4px solid black; display:grid; grid-template-columns: 1fr 1fr; align-items:center;">
                <div style="padding:0 40px; font-family:'Helvetica', sans-serif; font-weight:bold; font-size:25px; border-right:4px solid black; height:100%; display:flex; align-items:center;">
                    <span contenteditable>OFFIZIELLE ANKÜNDIGUNG</span>
                </div>
                <div style="padding:0 40px; font-family:'Helvetica', sans-serif; font-weight:bold; font-size:25px; height:100%; display:flex; align-items:center; justify-content:flex-end;">
                    <span contenteditable>NO. 2025-01</span>
                </div>
            </div>

            <div style="display:grid; grid-template-columns: 1.5fr 1fr; height:100%;">
                
                <div style="padding:40px; border-right:4px solid black; display:flex; flex-direction:column; justify-content:center;">
                    <h1 style="font-family:var(--font-headline); font-size:90px; line-height:0.9; margin:0;" contenteditable>
                        NEUE<br>STRUKTUREN<br>SCHAFFEN.
                    </h1>
                    <div style="width:100px; height:10px; background:var(--gj-neon); margin-top:30px;"></div>
                </div>

                <div style="position:relative;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab'); filter:grayscale(100%);"></div>
                     <div style="position:absolute; inset:0; background:var(--gj-neon); mix-blend-mode:multiply; opacity:0.8;"></div>
                </div>
            </div>

            <div style="border-top:4px solid black; display:grid; grid-template-columns: 1fr 1fr 1fr;">
                <div style="border-right:4px solid black; padding:20px; display:flex; flex-direction:column; justify-content:center;">
                    <div style="font-size:20px; color:#666;">DATUM</div>
                    <div style="font-size:30px; font-weight:bold;" contenteditable>01. FEBRUAR</div>
                </div>
                <div style="border-right:4px solid black; padding:20px; display:flex; flex-direction:column; justify-content:center;">
                    <div style="font-size:20px; color:#666;">ORT</div>
                    <div style="font-size:30px; font-weight:bold;" contenteditable>WISSENSTURM</div>
                </div>
                <div style="background:black; color:white; padding:20px; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
                    <div style="font-size:30px; font-weight:bold;" contenteditable>ANMELDEN ↗</div>
                </div>
            </div>
        </div>
    `,

    // 2. VISIBLE GRID (Technisch / Blueprint)
    gridTech: `
        <div class="tpl-grid-tch h-100 flex-col" style="background:#0033ff; color:white; padding:40px; position:relative;">
            
            <div style="position:absolute; inset:0; background-image:
                linear-gradient(white 2px, transparent 2px),
                linear-gradient(90deg, white 2px, transparent 2px);
                background-size: 100px 100px;
                opacity: 0.2; pointer-events:none;">
            </div>

            <div style="position:relative; z-index:2; height:100%; border:4px solid white; display:flex; flex-direction:column;">
                
                <div style="padding:40px; border-bottom:4px solid white; background:rgba(0,0,255,0.5);">
                    <div style="font-family:'Courier New'; font-size:30px; margin-bottom:10px;">SYSTEM_ALERT:</div>
                    <h1 style="font-family:var(--font-headline); font-size:100px; margin:0; line-height:0.85;" contenteditable>
                        GRID<br>SYSTEM<br>ONLINE
                    </h1>
                </div>

                <div style="flex:1; display:grid; grid-template-columns: 1fr 1fr;">
                    <div style="border-right:4px solid white; padding:40px; display:flex; flex-direction:column; justify-content:flex-end;">
                        <p style="font-size:30px; line-height:1.4;" contenteditable>
                            Wir richten alles neu aus.<br>Komm zur Planung.
                        </p>
                    </div>
                    <div style="position:relative;">
                        <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b'); filter:grayscale(100%) contrast(1.2);"></div>
                        <div style="position:absolute; inset:0; background:blue; mix-blend-mode:screen; opacity:0.5;"></div>
                    </div>
                </div>

                <div style="border-top:4px solid white; padding:20px; font-family:'Courier New'; font-weight:bold; font-size:40px; text-align:right;">
                    <span contenteditable>15.11.2025</span>
                </div>
            </div>
        </div>
    `,

    // --- V46 COLOR GRID SYSTEM (Bunt & Strukturiert) ---

    // 1. THE MONDRIAN (Kunst-Style: Rot, Blau, Gelb)
    gridMondrian: `
        <div class="tpl-grd-mon h-100 flex-col" style="background:white; display:grid; grid-template-columns: 1fr 0.8fr; grid-template-rows: 1fr 1fr 0.5fr; gap:0; border:10px solid black;">
            
            <div style="border-right:10px solid black; border-bottom:10px solid black; padding:40px; display:flex; flex-direction:column; justify-content:center;">
                <h1 style="font-family:var(--font-headline); font-size:90px; line-height:0.9; margin:0;" contenteditable>
                    NEUE<br>KUNST<br>DER<br>POLITIK
                </h1>
            </div>

            <div style="background:#ff3333; border-bottom:10px solid black;"></div>

            <div style="border-right:10px solid black; border-bottom:10px solid black; position:relative;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1515542765972-20c13251c864'); filter:grayscale(100%);"></div>
            </div>

            <div style="display:grid; grid-template-rows: 1fr 1fr; border-bottom:10px solid black;">
                <div style="background:#3366ff; border-bottom:10px solid black;"></div>
                <div style="background:#ffcc00; display:flex; align-items:center; justify-content:center; font-size:40px; font-weight:bold;">
                    <span contenteditable>LINZ</span>
                </div>
            </div>

            <div style="grid-column: span 2; padding:30px; display:flex; justify-content:space-between; align-items:center; font-family:'Courier New'; font-weight:bold; font-size:30px;">
                <span contenteditable>VERANSTALTUNG</span>
                <span contenteditable>01.02.2025</span>
            </div>
        </div>
    `,

    // 2. THE BAUHAUS (Orange & Creme & Geometrie)
    gridBauhaus: `
        <div class="tpl-grd-bau h-100 flex-col" style="background:#f0e6d2; display:grid; grid-template-columns: 100px 1fr; height:100%;">
            <div style="background:#222; color:#f0e6d2; writing-mode:vertical-rl; text-orientation:mixed; display:flex; align-items:center; justify-content:center; font-size:40px; font-weight:bold; letter-spacing:5px;">
                <span contenteditable>EINLADUNG</span>
            </div>

            <div style="display:grid; grid-template-rows: 1fr 1fr; border-left:4px solid #222;">
                <div style="background:#cc3300; position:relative; overflow:hidden; display:flex; justify-content:center; align-items:center;">
                    <div style="width:500px; height:500px; background:#f0e6d2; border-radius:50%; display:flex; justify-content:center; align-items:center;">
                        <h1 style="font-family:var(--font-headline); font-size:80px; color:#222; margin:0;" contenteditable>FORM<br>FOLLOWS<br>FUNCTION</h1>
                    </div>
                </div>

                <div style="display:grid; grid-template-columns: 1fr 1fr; border-top:4px solid #222;">
                    <div style="border-right:4px solid #222; padding:30px; display:flex; flex-direction:column; justify-content:center;">
                        <p style="font-size:30px; line-height:1.4;" contenteditable>
                            Wir bauen neue Strukturen.<br>Komm zum Workshop.
                        </p>
                    </div>
                    <div style="background:#222; color:#f0e6d2; padding:30px; display:flex; flex-direction:column; justify-content:center;">
                        <div style="font-size:50px; font-weight:bold;" contenteditable>15. NOV</div>
                        <div style="font-size:30px;" contenteditable>18:00 UHR</div>
                    </div>
                </div>
            </div>
        </div>
    `,

    // 3. THE PASTEL PLANNER (Sanft & Freundlich)
    gridPastel: `
        <div class="tpl-grd-pas h-100 flex-col" style="background:white; border:4px solid black; display:grid; grid-template-rows: auto 1fr;">
            
            <div style="background:#b2dfdb; border-bottom:4px solid black; padding:30px;">
                <h1 style="font-family:var(--font-headline); font-size:60px; margin:0; color:black;" contenteditable>AGENDA DER WOCHE</h1>
            </div>

            <div style="display:grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr;">
                
                <div style="background:#ffccbc; border-right:4px solid black; border-bottom:4px solid black; padding:30px;">
                    <div style="font-weight:bold; font-size:30px; margin-bottom:10px;">MONTAG</div>
                    <p style="font-size:25px;" contenteditable>Plenum & Pizza<br>18:00 Uhr</p>
                </div>

                <div style="background:#fff9c4; border-bottom:4px solid black; padding:30px;">
                    <div style="font-weight:bold; font-size:30px; margin-bottom:10px;">MITTWOCH</div>
                    <p style="font-size:25px;" contenteditable>Aktion am Platz<br>14:00 Uhr</p>
                </div>

                <div style="background:#bbdefb; border-right:4px solid black; padding:30px;">
                    <div style="font-weight:bold; font-size:30px; margin-bottom:10px;">FREITAG</div>
                    <p style="font-size:25px;" contenteditable>Pubquiz Abend<br>20:00 Uhr</p>
                </div>

                <div style="position:relative;">
                    <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac');"></div>
                    <div style="position:absolute; bottom:0; right:0; background:black; color:white; padding:10px 20px; font-weight:bold;">WIR FREUEN UNS!</div>
                </div>
            </div>
        </div>
    `,

    // 4. THE NEON MATRIX (Cyberpunk Raster)
    gridCyber: `
        <div class="tpl-grd-cyb h-100 flex-col" style="background:black; border:2px solid #00ff00; color:#00ff00; display:grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr;">
            <div style="position:absolute; inset:0; background-image:linear-gradient(#00ff00 1px, transparent 1px), linear-gradient(90deg, #00ff00 1px, transparent 1px); background-size:50px 50px; opacity:0.2; pointer-events:none;"></div>

            <div style="border-right:2px solid #00ff00; border-bottom:2px solid #00ff00; padding:40px; display:flex; align-items:center;">
                <h1 style="font-family:'Courier New'; font-size:60px; margin:0;" contenteditable>SYSTEM<br>UPDATE<br>2.0</h1>
            </div>

            <div style="border-bottom:2px solid #00ff00; position:relative;">
                <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b'); filter:grayscale(100%);"></div>
                <div style="position:absolute; inset:0; background:#d000ff; mix-blend-mode:screen; opacity:0.6;"></div>
            </div>

            <div style="border-right:2px solid #00ff00; padding:40px; color:#d000ff;">
                <p style="font-size:30px; font-weight:bold;" contenteditable>
                    Wir hacken die Politik.<br>Sei dabei beim Workshop.
                </p>
            </div>

            <div style="padding:40px; display:flex; flex-direction:column; justify-content:center;">
                <div style="border:1px solid #00ff00; padding:10px; margin-bottom:10px; text-align:center; font-size:30px;">
                    <span contenteditable>DATE: 01.05.</span>
                </div>
                <div style="border:1px solid #00ff00; padding:10px; text-align:center; font-size:30px;">
                    <span contenteditable>TIME: 14:00</span>
                </div>
            </div>
        </div>
    `,

    // 5. THE EDITORIAL SPLIT (Lila & Gelb)
    gridSplit: `
        <div class="tpl-grd-spl h-100 flex-col" style="display:grid; grid-template-columns: 1fr 1fr;">
            <div style="background:#ffeb3b; color:black; padding:40px; display:flex; flex-direction:column; justify-content:space-between;">
                <div style="font-size:80px;">📢</div>
                <h1 style="font-family:var(--font-headline); font-size:80px; line-height:0.9; margin:0;" contenteditable>LAUT<br>SEIN<br>LOHNT<br>SICH.</h1>
                <div style="font-weight:bold; font-size:30px;">#GRÜNEJUGEND</div>
            </div>

            <div style="background:#6a1b9a; color:white; padding:40px; display:flex; flex-direction:column; justify-content:center;">
                <div style="border-left:4px solid #ffeb3b; padding-left:30px;">
                    <div style="font-size:25px; margin-bottom:20px;">KOMM ZUR DEMO</div>
                    <p style="font-size:30px; line-height:1.4;" contenteditable>
                        Wir fordern echte Klimagerechtigkeit. Jetzt.
                    </p>
                </div>
                <div style="margin-top:50px; background:white; color:black; padding:20px; text-align:center; font-weight:bold; font-size:30px; border-radius:10px;">
                    FREITAG • 14:00
                </div>
            </div>
        </div>
    `,

    // 6. THE CHECKERBOARD (Schachbrett Muster)
    gridCheck: `
        <div class="tpl-grd-chk h-100 flex-col" style="background:white; border:4px solid black; display:grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr;">
            
            <div style="padding:30px; display:flex; align-items:center; justify-content:center; text-align:center; border-right:4px solid black; border-bottom:4px solid black;">
                <h1 style="font-family:var(--font-headline); font-size:50px; margin:0;" contenteditable>WORK<br>SHOP</h1>
            </div>

            <div style="background:black; color:white; padding:30px; display:flex; align-items:center; justify-content:center; text-align:center; border-bottom:4px solid black;">
                <h1 style="font-family:var(--font-headline); font-size:50px; margin:0;" contenteditable>DATE:<br>15.11.</h1>
            </div>

            <div style="position:relative; border-right:4px solid black;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1544947950-fa07a98d237f');"></div>
            </div>

            <div style="background:var(--gj-neon); padding:30px; display:flex; align-items:center; justify-content:center; text-align:center;">
                 <p style="font-size:30px; font-weight:bold;" contenteditable>
                    Anmelden<br>via DM!
                 </p>
            </div>
        </div>
    `,

    // 7. THE TRICOLOR (Vertikale Streifen)
    gridTri: `
        <div class="tpl-grd-tri h-100 flex-col" style="display:grid; grid-template-columns: 1fr 1fr 1fr;">
            
            <div style="position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1517048676732-d65bc937f952');"></div>
            </div>

            <div style="background:white; display:flex; flex-direction:column; justify-content:center; align-items:center; padding:20px; text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:60px; writing-mode:vertical-rl; text-orientation:upright; letter-spacing:-10px; margin:0;" contenteditable>
                    EVENT
                </h1>
            </div>

            <div style="background:#009688; color:white; padding:20px; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
                <p style="font-size:35px; font-weight:bold;" contenteditable>
                    Komm<br>vorbei!
                </p>
                <div style="margin-top:20px; border:2px solid white; padding:10px; font-size:25px;">
                    18:00
                </div>
            </div>
        </div>
    `,

    // 8. THE HAZARD (Industrie Look: Gelb/Schwarz)
    gridHazard: `
        <div class="tpl-grd-haz h-100 flex-col" style="background:#ffea00; border:10px solid black; display:grid; grid-template-rows: auto 1fr auto;">
            
            <div style="height:40px; background:repeating-linear-gradient(45deg, black, black 20px, #ffea00 20px, #ffea00 40px); border-bottom:10px solid black;"></div>

            <div style="padding:40px; display:grid; grid-template-columns: 1fr 1fr; gap:20px;">
                <div style="border:4px solid black; padding:30px; background:white;">
                    <h1 style="font-family:var(--font-headline); font-size:60px; margin:0;" contenteditable>ACHTUNG<br>WICHTIG</h1>
                </div>
                <div style="border:4px solid black; padding:30px; background:black; color:white; display:flex; align-items:center;">
                    <p style="font-size:30px; margin:0;" contenteditable>
                        Neuer Termin für das Plenum!
                    </p>
                </div>
            </div>

            <div style="height:40px; background:repeating-linear-gradient(45deg, black, black 20px, #ffea00 20px, #ffea00 40px); border-top:10px solid black;"></div>
        </div>
    `,

    // 9. THE MODERNIST (Dunkelblau & Creme)
    gridModern: `
        <div class="tpl-grd-mod h-100 flex-col" style="background:#e8eaf6; display:grid; grid-template-columns: 1.5fr 1fr; grid-template-rows: 1fr 1fr; gap:10px; border:10px solid white;">
            
            <div style="grid-row: span 2; position:relative; background:#1a237e;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1497366216548-37526070297c'); opacity:0.8;"></div>
                 <div style="position:absolute; bottom:30px; left:30px;">
                     <h1 style="font-family:var(--font-headline); color:white; font-size:70px; margin:0;" contenteditable>BÜRO<br>TAG</h1>
                 </div>
            </div>

            <div style="background:#c5cae9; padding:30px; color:#1a237e;">
                <h2 style="margin:0; font-size:40px;">OPEN<br>DOORS</h2>
            </div>

            <div style="background:#1a237e; padding:30px; color:white; display:flex; align-items:flex-end;">
                <div style="font-size:40px; font-weight:bold;">
                    <span contenteditable>MITTWOCH</span><br>
                    <span contenteditable style="color:#c5cae9;">14:00</span>
                </div>
            </div>
        </div>
    `,

    // 10. THE MOSAIC (4 Bilder Grid)
    gridMosaic: `
        <div class="tpl-grd-mos h-100 flex-col" style="background:white; border:5px solid white; display:grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap:5px;">
            
            <div style="position:relative; background:#eee;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1531303862248-356d700331a6');"></div>
            </div>

            <div style="background:var(--gj-neon); padding:20px; display:flex; align-items:center; justify-content:center; text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:50px; margin:0; line-height:0.9;" contenteditable>BEST<br>OF<br>2024</h1>
            </div>

            <div style="background:black; color:white; padding:20px; display:flex; align-items:center; justify-content:center; text-align:center;">
                <p style="font-size:30px;" contenteditable>
                    Danke für euer<br>Engagement!
                </p>
            </div>

            <div style="position:relative; background:#eee;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac');"></div>
            </div>
        </div>
    `,

    // --- V47 GJ UTILITY GRID (Strict CI & Useful) ---

    // 1. THE WEEKLY (Wochenübersicht 4-er Grid)
    // NUTZEN: Zeigen, was die Woche ansteht (Mo, Mi, Fr, So).
    gridWeekly: `
        <div class="tpl-util-wk h-100 flex-col" style="background:white; border:4px solid black; display:grid; grid-template-rows: auto 1fr;">
            <div style="background:var(--gj-neon); padding:20px; border-bottom:4px solid black; text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:50px; margin:0; color:black;" contenteditable>DIE WOCHE</h1>
            </div>
            <div style="display:grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr;">
                <div style="border-right:4px solid black; border-bottom:4px solid black; padding:20px;">
                    <div style="font-weight:bold; font-size:30px; color:#0a3b1b;">MONTAG</div>
                    <p style="font-size:25px;" contenteditable>Plenum &<br>Pizza</p>
                </div>
                <div style="border-bottom:4px solid black; padding:20px;">
                    <div style="font-weight:bold; font-size:30px; color:#0a3b1b;">MITTWOCH</div>
                    <p style="font-size:25px;" contenteditable>Aktion<br>Hauptplatz</p>
                </div>
                <div style="border-right:4px solid black; padding:20px;">
                    <div style="font-weight:bold; font-size:30px; color:#0a3b1b;">FREITAG</div>
                    <p style="font-size:25px;" contenteditable>Demo<br>14:00</p>
                </div>
                <div style="padding:20px; background:#f4f4f4;">
                    <div style="font-weight:bold; font-size:30px; color:#0a3b1b;">SONNTAG</div>
                    <p style="font-size:25px;" contenteditable>Pause /<br>Lesen</p>
                </div>
            </div>
        </div>
    `,

    // 2. THE STATISTIC (Zahl im Fokus)
    // NUTZEN: Fakten präsentieren (z.B. "30% mehr Emissionen").
    gridStat: `
        <div class="tpl-util-stat h-100 flex-col" style="background:#0a3b1b; color:white; display:grid; grid-template-rows: 2fr 1fr; border:10px solid white;">
            
            <div style="display:flex; justify-content:center; align-items:center; border-bottom:4px solid white; position:relative;">
                <div style="position:absolute; inset:0; background-image:linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px); background-size:50px 50px;"></div>
                
                <h1 style="font-family:var(--font-headline); font-size:200px; margin:0; color:var(--gj-neon); z-index:2;" contenteditable>40%</h1>
            </div>

            <div style="padding:40px; display:flex; align-items:center;">
                <p style="font-size:35px; line-height:1.4; margin:0;" contenteditable>
                    der Fläche in Österreich ist bereits versiegelt. Wir müssen handeln.
                </p>
            </div>
        </div>
    `,

    // 3. THE SPEAKER (Personenvorstellung)
    // NUTZEN: Gastredner*in oder Kandidat*in vorstellen.
    gridSpeaker: `
        <div class="tpl-util-spk h-100 flex-col" style="background:white; display:grid; grid-template-columns: 1fr 1fr; border:4px solid black;">
            <div style="position:relative; border-right:4px solid black;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2'); filter:grayscale(100%);"></div>
                 <div style="position:absolute; inset:0; background:var(--gj-neon); mix-blend-mode:multiply; opacity:0.6;"></div>
            </div>

            <div style="display:grid; grid-template-rows: auto 1fr auto;">
                <div style="padding:20px; border-bottom:4px solid black; background:black; color:white;">
                    <span style="font-size:20px; font-weight:bold;">GAST:</span>
                </div>
                <div style="padding:30px; display:flex; flex-direction:column; justify-content:center;">
                    <h1 style="font-family:var(--font-headline); font-size:60px; line-height:1; margin:0 0 20px 0; color:#0a3b1b;" contenteditable>ANNA<br>MÜLLER</h1>
                    <p style="font-size:25px;" contenteditable>Expertin für Klimarecht & Aktivismus.</p>
                </div>
                <div style="padding:20px; border-top:4px solid black; font-weight:bold; font-size:25px;">
                    <span contenteditable>15.11. • 19:00</span>
                </div>
            </div>
        </div>
    `,

    // 4. THE QUOTE GRID (Zitat mit Bild)
    // NUTZEN: Aussagen von Demos oder Politikern teilen.
    gridQuoteCI: `
        <div class="tpl-util-qte h-100 flex-col" style="background:#f4f4f4; border:4px solid #0a3b1b; display:grid; grid-template-rows: 1fr auto;">
            
            <div style="padding:50px; display:flex; flex-direction:column; justify-content:center;">
                <div style="font-size:100px; color:var(--gj-neon); line-height:0.5; font-family:'Times New Roman';">“</div>
                <h1 style="font-family:var(--font-headline); font-size:45px; line-height:1.3; color:black;" contenteditable>
                    WIR KÖNNEN NICHT LÄNGER WARTEN. DIE ZEIT LÄUFT UNS DAVON.
                </h1>
            </div>

            <div style="display:grid; grid-template-columns: 150px 1fr; border-top:4px solid #0a3b1b; height:150px;">
                <div style="border-right:4px solid #0a3b1b; position:relative;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1531303862248-356d700331a6');"></div>
                </div>
                <div style="background:#0a3b1b; color:white; padding:30px; display:flex; align-items:center;">
                    <div style="font-size:30px; font-weight:bold;" contenteditable>LENA, SPRECHERIN</div>
                </div>
            </div>
        </div>
    `,

    // 5. THE VERSUS (Gegenüberstellung)
    // NUTZEN: "Mythos vs. Wahrheit" oder "Alt vs. Neu".
    gridVersus: `
        <div class="tpl-util-vs h-100 flex-col" style="display:grid; grid-template-columns: 1fr 1fr;">
            <div style="background:black; color:white; padding:40px; border-right:2px solid white; display:flex; flex-direction:column;">
                <div style="font-size:25px; font-weight:bold; margin-bottom:20px; opacity:0.7;">MYTHOS</div>
                <h2 style="font-size:40px; margin:0;" contenteditable>"Klimaschutz ist zu teuer."</h2>
                <div style="font-size:80px; margin-top:auto;">❌</div>
            </div>

            <div style="background:var(--gj-neon); color:black; padding:40px; display:flex; flex-direction:column;">
                <div style="font-size:25px; font-weight:bold; margin-bottom:20px; opacity:0.7;">FAKT</div>
                <h2 style="font-size:40px; margin:0;" contenteditable>Kein Klimaschutz kostet uns unsere Zukunft.</h2>
                <div style="font-size:80px; margin-top:auto;">✅</div>
            </div>
        </div>
    `,

    // 6. THE AGENDA (Zeitplan)
    // NUTZEN: Ablaufplan für Demo, Konferenz oder Camp.
    gridAgenda: `
        <div class="tpl-util-agd h-100 flex-col" style="background:white; border:4px solid black; padding:0;">
            <div style="background:black; color:white; padding:30px; text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:50px; margin:0;" contenteditable>TAGESABLAUF</h1>
            </div>
            
            <div style="flex:1; display:flex; flex-direction:column;">
                <div style="display:grid; grid-template-columns: 120px 1fr; border-bottom:2px solid black; flex:1;">
                    <div style="background:#eee; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:30px; border-right:2px solid black;" contenteditable>14:00</div>
                    <div style="padding:20px; display:flex; align-items:center; font-size:30px;" contenteditable>Treffpunkt HBF</div>
                </div>
                <div style="display:grid; grid-template-columns: 120px 1fr; border-bottom:2px solid black; flex:1;">
                    <div style="background:#eee; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:30px; border-right:2px solid black;" contenteditable>15:00</div>
                    <div style="padding:20px; display:flex; align-items:center; font-size:30px;" contenteditable>Demo Zug</div>
                </div>
                <div style="display:grid; grid-template-columns: 120px 1fr; border-bottom:2px solid black; flex:1;">
                    <div style="background:#eee; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:30px; border-right:2px solid black;" contenteditable>16:30</div>
                    <div style="padding:20px; display:flex; align-items:center; font-size:30px;" contenteditable>Kundgebung</div>
                </div>
                <div style="display:grid; grid-template-columns: 120px 1fr; flex:1;">
                    <div style="background:var(--gj-neon); display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:30px; border-right:2px solid black;" contenteditable>18:00</div>
                    <div style="padding:20px; display:flex; align-items:center; font-size:30px; font-weight:bold;" contenteditable>Ausklang & Musik</div>
                </div>
            </div>
        </div>
    `,

    // 7. THE RECAP (Bild Mosaik)
    // NUTZEN: "Schön war's" Post nach einem Event.
    gridRecapCI: `
        <div class="tpl-util-rcp h-100 flex-col" style="background:white; border:4px solid #0a3b1b; display:grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap:4px; background-color:#0a3b1b;">
            
            <div style="background:#eee; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1543269865-cbf427effbad');"></div>
            </div>

            <div style="background:var(--gj-neon); padding:20px; display:flex; flex-direction:column; justify-content:center; text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:50px; margin:0;" contenteditable>DANKE<br>LINZ!</h1>
                <p style="font-size:25px; margin-top:10px;" contenteditable>1000 Leute auf der Straße.</p>
            </div>

            <div style="background:#eee; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1502082553048-f009c37129b9');"></div>
            </div>

            <div style="background:#eee; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1497366216548-37526070297c');"></div>
            </div>
        </div>
    `,

    // 8. THE HEADLINE (Statement Groß)
    // NUTZEN: Klare Botschaft, wenig Ablenkung.
    gridHead: `
        <div class="tpl-util-hed h-100 flex-col" style="background:#f4f4f4; border:10px solid black; display:grid; grid-template-rows: 1fr 100px;">
            
            <div style="padding:50px; display:flex; align-items:center; justify-content:center; text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:70px; line-height:1.1; color:#0a3b1b;" contenteditable>
                    WIR FORDERN<br>
                    <span style="background:var(--gj-neon); padding:0 10px;">BILLIGEREN</span><br>
                    ÖFFI-VERKEHR.
                </h1>
            </div>

            <div style="background:black; color:white; display:grid; grid-template-columns: 1fr 1fr; text-align:center; align-items:center; font-weight:bold; font-size:30px;">
                <div style="border-right:2px solid white; height:100%; display:flex; align-items:center; justify-content:center;" contenteditable>#GJLINZ</div>
                <div style="height:100%; display:flex; align-items:center; justify-content:center; color:var(--gj-neon);" contenteditable>JETZT UNTERSCHREIBEN</div>
            </div>
        </div>
    `,

    // 9. THE CHECKLIST (Liste zum Abhaken)
    // NUTZEN: "Was muss mit zum Camp?" oder "Wahlziele".
    gridChecklist: `
        <div class="tpl-util-chk h-100 flex-col" style="background:#0a3b1b; color:white; padding:40px;">
            <div style="border:4px solid white; height:100%; display:flex; flex-direction:column;">
                <div style="padding:30px; border-bottom:4px solid white; text-align:center;">
                    <h1 style="font-family:var(--font-headline); font-size:50px; margin:0; color:var(--gj-neon);" contenteditable>PACKLISTE</h1>
                </div>
                
                <div style="flex:1; padding:40px; font-size:35px; line-height:1.8;">
                    <div style="display:flex; align-items:center;"><span style="color:var(--gj-neon); margin-right:20px;">[x]</span> <span contenteditable>Schlafsack</span></div>
                    <div style="display:flex; align-items:center;"><span style="color:var(--gj-neon); margin-right:20px;">[x]</span> <span contenteditable>Trinkflasche</span></div>
                    <div style="display:flex; align-items:center;"><span style="color:var(--gj-neon); margin-right:20px;">[x]</span> <span contenteditable>Gute Laune</span></div>
                    <div style="display:flex; align-items:center;"><span style="color:var(--gj-neon); margin-right:20px;">[ ]</span> <span contenteditable>Dein Freund*in</span></div>
                </div>
            </div>
        </div>
    `,

    // 10. THE DEFINITION (Erklärung)
    // NUTZEN: Politische Begriffe erklären (Bildungsarbeit).
    gridDef: `
        <div class="tpl-util-def h-100 flex-col" style="background:white; border:4px solid black;">
            <div style="padding:40px 40px 20px 40px;">
                <div style="font-family:'Courier New'; font-weight:bold; color:#aaa; font-size:30px;">BEGRIFFSERKLÄRUNG:</div>
            </div>
            
            <div style="padding:0 40px; margin-bottom:20px;">
                <h1 style="font-family:var(--font-headline); font-size:80px; margin:0; color:#0a3b1b;" contenteditable>KAPITALISMUS</h1>
                <div style="font-style:italic; font-size:25px; color:#666;">[ka·pi·ta·lis·mus] • Substantiv</div>
            </div>

            <div style="flex:1; background:#f4f4f4; border-top:4px solid black; padding:40px; display:flex; align-items:center;">
                <p style="font-size:30px; line-height:1.5;" contenteditable>
                    Ein Wirtschaftssystem, das auf Privateigentum und Profitmaximierung basiert – oft auf Kosten von Mensch und Umwelt.
                </p>
            </div>
        </div>
    `,

    // --- V48 UTILITY COLOR (No B/W - Full CI Colors) ---

    // 1. THE WEEKLY (Neon Background)
    gridWeeklyColor: `
        <div class="tpl-col-wk h-100 flex-col" style="background:var(--gj-neon); border:4px solid #0a3b1b; display:grid; grid-template-rows: auto 1fr; color:#0a3b1b;">
            <div style="background:#0a3b1b; padding:20px; text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:50px; margin:0; color:var(--gj-neon);" contenteditable>DIE WOCHE</h1>
            </div>
            <div style="display:grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr;">
                <div style="border-right:4px solid #0a3b1b; border-bottom:4px solid #0a3b1b; padding:20px;">
                    <div style="font-weight:bold; font-size:30px; opacity:0.8;">MONTAG</div>
                    <p style="font-size:30px; font-weight:bold;" contenteditable>Plenum &<br>Pizza</p>
                </div>
                <div style="border-bottom:4px solid #0a3b1b; padding:20px;">
                    <div style="font-weight:bold; font-size:30px; opacity:0.8;">MITTWOCH</div>
                    <p style="font-size:30px; font-weight:bold;" contenteditable>Aktion<br>Hauptplatz</p>
                </div>
                <div style="border-right:4px solid #0a3b1b; padding:20px;">
                    <div style="font-weight:bold; font-size:30px; opacity:0.8;">FREITAG</div>
                    <p style="font-size:30px; font-weight:bold;" contenteditable>Demo<br>14:00</p>
                </div>
                <div style="padding:20px; background:rgba(10, 59, 27, 0.1);">
                    <div style="font-weight:bold; font-size:30px; opacity:0.8;">SONNTAG</div>
                    <p style="font-size:30px; font-weight:bold;" contenteditable>Pause /<br>Lesen</p>
                </div>
            </div>
        </div>
    `,

    // 2. THE STATISTIC (Dark Green & Neon Text)
    gridStatColor: `
        <div class="tpl-col-stat h-100 flex-col" style="background:#0a3b1b; color:var(--gj-neon); display:grid; grid-template-rows: 2fr 1fr; border:10px solid var(--gj-neon);">
            
            <div style="display:flex; justify-content:center; align-items:center; border-bottom:4px solid var(--gj-neon); position:relative;">
                <h1 style="font-family:var(--font-headline); font-size:220px; margin:0; text-shadow:5px 5px 0 black;" contenteditable>40%</h1>
            </div>

            <div style="padding:40px; display:flex; align-items:center; background:#0e4d24;">
                <p style="font-size:35px; line-height:1.4; margin:0; color:white;" contenteditable>
                    der Fläche in Österreich ist bereits versiegelt. <span style="color:var(--gj-neon); font-weight:bold;">Wir müssen handeln.</span>
                </p>
            </div>
        </div>
    `,

    // 3. THE SPEAKER (Neon & Dark Green Split)
    gridSpeakerColor: `
        <div class="tpl-col-spk h-100 flex-col" style="background:var(--gj-neon); display:grid; grid-template-columns: 1fr 1fr; border:4px solid #0a3b1b;">
            <div style="position:relative; border-right:4px solid #0a3b1b;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2'); filter:grayscale(100%) sepia(100%) hue-rotate(50deg) saturate(3);"></div>
                 <div style="position:absolute; inset:0; background:#0a3b1b; mix-blend-mode:screen; opacity:0.3;"></div>
            </div>

            <div style="display:grid; grid-template-rows: auto 1fr auto; color:#0a3b1b;">
                <div style="padding:20px; border-bottom:4px solid #0a3b1b; background:#0a3b1b; color:var(--gj-neon);">
                    <span style="font-size:25px; font-weight:bold;">GAST:</span>
                </div>
                <div style="padding:30px; display:flex; flex-direction:column; justify-content:center;">
                    <h1 style="font-family:var(--font-headline); font-size:60px; line-height:0.9; margin:0 0 20px 0;" contenteditable>ANNA<br>MÜLLER</h1>
                    <p style="font-size:28px; font-weight:bold;" contenteditable>Expertin für Klimarecht & Aktivismus.</p>
                </div>
                <div style="padding:20px; border-top:4px solid #0a3b1b; font-weight:bold; font-size:25px; background:rgba(255,255,255,0.3);">
                    <span contenteditable>15.11. • 19:00</span>
                </div>
            </div>
        </div>
    `,

    // 4. THE QUOTE (Dark Green Background)
    gridQuoteColor: `
        <div class="tpl-col-qte h-100 flex-col" style="background:#0a3b1b; border:4px solid var(--gj-neon); display:grid; grid-template-rows: 1fr auto;">
            
            <div style="padding:50px; display:flex; flex-direction:column; justify-content:center;">
                <div style="font-size:100px; color:var(--gj-neon); line-height:0.5; font-family:'Times New Roman';">“</div>
                <h1 style="font-family:var(--font-headline); font-size:50px; line-height:1.2; color:white;" contenteditable>
                    WIR KÖNNEN NICHT LÄNGER WARTEN. <span style="color:var(--gj-neon);">DIE ZEIT LÄUFT.</span>
                </h1>
            </div>

            <div style="display:grid; grid-template-columns: 150px 1fr; border-top:4px solid var(--gj-neon); height:150px;">
                <div style="border-right:4px solid var(--gj-neon); position:relative; background:var(--gj-neon);">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1531303862248-356d700331a6'); mix-blend-mode:multiply;"></div>
                </div>
                <div style="background:var(--gj-neon); color:#0a3b1b; padding:30px; display:flex; align-items:center;">
                    <div style="font-size:30px; font-weight:bold;" contenteditable>LENA, SPRECHERIN</div>
                </div>
            </div>
        </div>
    `,

    // 5. THE VERSUS (Dark Green vs Neon)
    gridVersusColor: `
        <div class="tpl-col-vs h-100 flex-col" style="display:grid; grid-template-columns: 1fr 1fr;">
            <div style="background:#0a3b1b; color:white; padding:40px; border-right:4px solid white; display:flex; flex-direction:column;">
                <div style="font-size:25px; font-weight:bold; margin-bottom:20px; opacity:0.7;">MYTHOS</div>
                <h2 style="font-size:40px; margin:0;" contenteditable>"Klimaschutz ist zu teuer."</h2>
                <div style="font-size:80px; margin-top:auto; color:#ff5555;">❌</div>
            </div>

            <div style="background:var(--gj-neon); color:#0a3b1b; padding:40px; display:flex; flex-direction:column;">
                <div style="font-size:25px; font-weight:bold; margin-bottom:20px; opacity:0.7;">FAKT</div>
                <h2 style="font-size:40px; margin:0;" contenteditable>Kein Klimaschutz kostet unsere Zukunft.</h2>
                <div style="font-size:80px; margin-top:auto; color:#0a3b1b;">✅</div>
            </div>
        </div>
    `,

    // 6. THE AGENDA (Neon & Dark Stripes)
    gridAgendaColor: `
        <div class="tpl-col-agd h-100 flex-col" style="background:var(--gj-neon); border:4px solid #0a3b1b; padding:0; color:#0a3b1b;">
            <div style="background:#0a3b1b; color:var(--gj-neon); padding:30px; text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:50px; margin:0;" contenteditable>TAGESABLAUF</h1>
            </div>
            
            <div style="flex:1; display:flex; flex-direction:column;">
                <div style="display:grid; grid-template-columns: 120px 1fr; border-bottom:2px solid #0a3b1b; flex:1;">
                    <div style="background:rgba(10, 59, 27, 0.1); display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:30px; border-right:2px solid #0a3b1b;" contenteditable>14:00</div>
                    <div style="padding:20px; display:flex; align-items:center; font-size:30px; font-weight:bold;" contenteditable>Treffpunkt HBF</div>
                </div>
                <div style="display:grid; grid-template-columns: 120px 1fr; border-bottom:2px solid #0a3b1b; flex:1;">
                    <div style="background:rgba(10, 59, 27, 0.1); display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:30px; border-right:2px solid #0a3b1b;" contenteditable>15:00</div>
                    <div style="padding:20px; display:flex; align-items:center; font-size:30px; font-weight:bold;" contenteditable>Demo Zug</div>
                </div>
                <div style="display:grid; grid-template-columns: 120px 1fr; border-bottom:2px solid #0a3b1b; flex:1;">
                    <div style="background:rgba(10, 59, 27, 0.1); display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:30px; border-right:2px solid #0a3b1b;" contenteditable>16:30</div>
                    <div style="padding:20px; display:flex; align-items:center; font-size:30px; font-weight:bold;" contenteditable>Kundgebung</div>
                </div>
                <div style="display:grid; grid-template-columns: 120px 1fr; flex:1; background:#0a3b1b; color:var(--gj-neon);">
                    <div style="display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:30px; border-right:2px solid var(--gj-neon);" contenteditable>18:00</div>
                    <div style="padding:20px; display:flex; align-items:center; font-size:30px; font-weight:bold;" contenteditable>Musik & Party</div>
                </div>
            </div>
        </div>
    `,

    // 7. THE RECAP (Dark Green Border)
    gridRecapColor: `
        <div class="tpl-col-rcp h-100 flex-col" style="background:#0a3b1b; border:4px solid var(--gj-neon); display:grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap:4px;">
            
            <div style="background:#222; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1543269865-cbf427effbad');"></div>
            </div>

            <div style="background:var(--gj-neon); padding:20px; display:flex; flex-direction:column; justify-content:center; text-align:center; color:#0a3b1b;">
                <h1 style="font-family:var(--font-headline); font-size:50px; margin:0;" contenteditable>DANKE<br>LINZ!</h1>
                <p style="font-size:25px; margin-top:10px; font-weight:bold;" contenteditable>1000 Leute auf der Straße.</p>
            </div>

            <div style="background:#222; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1502082553048-f009c37129b9');"></div>
            </div>

            <div style="background:#222; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1497366216548-37526070297c');"></div>
            </div>
        </div>
    `,

    // 8. THE HEADLINE (Neon Explosion)
    gridHeadColor: `
        <div class="tpl-col-hed h-100 flex-col" style="background:var(--gj-neon); border:10px solid #0a3b1b; display:grid; grid-template-rows: 1fr 100px;">
            
            <div style="padding:50px; display:flex; align-items:center; justify-content:center; text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:75px; line-height:1.1; color:#0a3b1b;" contenteditable>
                    WIR FORDERN<br>
                    <span style="background:#0a3b1b; color:var(--gj-neon); padding:0 20px;">BILLIGEREN</span><br>
                    ÖFFI-VERKEHR.
                </h1>
            </div>

            <div style="background:#0a3b1b; color:white; display:grid; grid-template-columns: 1fr 1fr; text-align:center; align-items:center; font-weight:bold; font-size:30px;">
                <div style="border-right:2px solid var(--gj-neon); height:100%; display:flex; align-items:center; justify-content:center;" contenteditable>#GJLINZ</div>
                <div style="height:100%; display:flex; align-items:center; justify-content:center; color:var(--gj-neon);" contenteditable>JETZT UNTERSCHREIBEN</div>
            </div>
        </div>
    `,

    // 9. THE CHECKLIST (Dark Green)
    gridCheckColor: `
        <div class="tpl-col-chk h-100 flex-col" style="background:#0a3b1b; color:white; padding:40px;">
            <div style="border:4px solid var(--gj-neon); height:100%; display:flex; flex-direction:column;">
                <div style="padding:30px; border-bottom:4px solid var(--gj-neon); text-align:center; background:var(--gj-neon);">
                    <h1 style="font-family:var(--font-headline); font-size:50px; margin:0; color:#0a3b1b;" contenteditable>PACKLISTE</h1>
                </div>
                
                <div style="flex:1; padding:40px; font-size:35px; line-height:1.8;">
                    <div style="display:flex; align-items:center;"><span style="color:var(--gj-neon); margin-right:20px;">[x]</span> <span contenteditable>Schlafsack</span></div>
                    <div style="display:flex; align-items:center;"><span style="color:var(--gj-neon); margin-right:20px;">[x]</span> <span contenteditable>Trinkflasche</span></div>
                    <div style="display:flex; align-items:center;"><span style="color:var(--gj-neon); margin-right:20px;">[x]</span> <span contenteditable>Gute Laune</span></div>
                    <div style="display:flex; align-items:center;"><span style="color:var(--gj-neon); margin-right:20px;">[ ]</span> <span contenteditable>Dein Freund*in</span></div>
                </div>
            </div>
        </div>
    `,

    // 10. THE DEFINITION (Neon Card)
    gridDefColor: `
        <div class="tpl-col-def h-100 flex-col" style="background:var(--gj-neon); border:4px solid #0a3b1b;">
            <div style="padding:40px 40px 20px 40px;">
                <div style="font-family:'Courier New'; font-weight:bold; color:#0a3b1b; font-size:30px; opacity:0.7;">BEGRIFFSERKLÄRUNG:</div>
            </div>
            
            <div style="padding:0 40px; margin-bottom:20px;">
                <h1 style="font-family:var(--font-headline); font-size:80px; margin:0; color:#0a3b1b;" contenteditable>KAPITALISMUS</h1>
                <div style="font-style:italic; font-size:25px; color:#0a3b1b;">[ka·pi·ta·lis·mus]</div>
            </div>

            <div style="flex:1; background:#0a3b1b; border-top:4px solid #0a3b1b; padding:40px; display:flex; align-items:center;">
                <p style="font-size:35px; line-height:1.5; color:white;" contenteditable>
                    Ein Wirtschaftssystem, das auf Privateigentum und Profitmaximierung basiert – oft auf Kosten von Mensch und Umwelt.
                </p>
            </div>
        </div>
    `,

    // --- ORIGINAL LINZ CLASSIC (1:1 Nachbau) ---

    // Das Original-Design mit der korrekten Schrift-Hierarchie
    evtClassicOrg: `
        <div class="tpl-cls-org h-100 flex-col" style="background:white;">
            
            <div style="background:var(--gj-dark); color:var(--gj-neon); padding:15px 30px;">
                <div style="font-family:var(--font-headline); font-weight:900; font-size:28px; text-transform:uppercase; letter-spacing:1px; line-height:1;" contenteditable>
                    VERANSTALTUNGSART
                </div>
            </div>

            <div style="background:var(--gj-neon); color:var(--gj-dark); padding:30px 30px 40px 30px;">
                <h1 style="font-family:var(--font-headline); font-weight:900; font-size:95px; text-transform:uppercase; margin:0; line-height:0.85; letter-spacing:-2px;" contenteditable>
                    HIER STEHT<br>DER TITEL!
                </h1>
            </div>

            <div style="flex:1; background:white; position:relative; min-height:200px;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%;"></div>
            </div>

            <div style="color:var(--gj-dark); padding:20px 30px 30px 30px; border-top: 4px solid var(--gj-dark);">
                <div style="font-family:var(--font-headline); font-size:55px; font-weight:900; text-transform:uppercase; line-height:1; margin-bottom:10px;" contenteditable>
                    24. SEPTEMBER, 18:00
                </div>
                <div style="font-family:var(--font-body); font-size:32px; font-weight:400; line-height:1.2;" contenteditable>
                    Linz, Landgutstraße 17
                </div>
            </div>
        </div>
    `,

    // --- ORIGINAL LINZ CLASSIC V2 (Korrektur: Beige & Flieder) ---

    evtClassicReal: `
        <div class="tpl-cls-real h-100 flex-col" style="background:white;">
            
            <div style="background:#f4f4e8; color:var(--gj-dark); padding:15px 30px;">
                <div style="font-family:var(--font-headline); font-weight:900; font-size:28px; text-transform:uppercase; letter-spacing:1px; line-height:1;" contenteditable>
                    VERANSTALTUNGSART
                </div>
            </div>

            <div style="background:var(--gj-neon); color:var(--gj-dark); padding:30px 30px 40px 30px;">
                <h1 style="font-family:var(--font-headline); font-weight:900; font-size:95px; text-transform:uppercase; margin:0; line-height:0.85; letter-spacing:-2px;" contenteditable>
                    HIER STEHT<br>DER TITEL!
                </h1>
            </div>

            <div style="flex:1; background:white; position:relative; min-height:200px;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%;"></div>
            </div>

            <div style="height:8px; background:#cba3d8; width:100%;"></div>

            <div style="background:#f4f4e8; color:var(--gj-dark); padding:20px 30px 30px 30px;">
                <div style="font-family:var(--font-headline); font-size:55px; font-weight:900; text-transform:uppercase; line-height:1; margin-bottom:10px;" contenteditable>
                    24. SEPTEMBER, 18:00
                </div>
                <div style="font-family:var(--font-body); font-size:32px; font-weight:400; line-height:1.2;" contenteditable>
                    Linz, Landgutstraße 17
                </div>
            </div>
        </div>
    `,

    // --- V49 LINZ CLASSIC FINAL (1:1 Vertical Bar) ---

    evtClassicFinal: `
        <div class="tpl-cls-fin h-100" style="background:white; display:flex; flex-direction:row;">
            
            <div style="width:35px; height:100%; background:#a89cc8; flex-shrink:0;"></div>

            <div style="flex:1; display:flex; flex-direction:column;">
                
                <div style="background:#f4f4e8; color:var(--gj-dark); padding:20px 40px 15px 40px;">
                    <div style="font-family:var(--font-headline); font-weight:900; font-size:35px; text-transform:uppercase; letter-spacing:1px; line-height:1;" contenteditable>
                        VERANSTALTUNGSART
                    </div>
                </div>

                <div style="background:var(--gj-neon); color:var(--gj-dark); padding:30px 40px 40px 40px;">
                    <h1 style="font-family:var(--font-headline); font-weight:900; font-size:100px; text-transform:uppercase; margin:0; line-height:0.85; letter-spacing:-2px;" contenteditable>
                        HIER STEHT<br>DER TITEL!
                    </h1>
                </div>

                <div style="flex:1; background:white; position:relative; min-height:200px;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%;"></div>
                </div>

                <div style="background:#f4f4e8; color:var(--gj-dark); padding:30px 40px 40px 40px; border-top:2px solid #ddd;">
                    <div style="font-family:var(--font-headline); font-size:60px; font-weight:900; text-transform:uppercase; line-height:1; margin-bottom:15px;" contenteditable>
                        24. SEPTEMBER, 18:00
                    </div>
                    <div style="font-family:var(--font-body); font-size:35px; font-weight:400; line-height:1.2;" contenteditable>
                        Linz, Landgutstraße 17
                    </div>
                </div>
            </div>
        </div>
    `,

    // --- V50 GAP FILLER (Social Media Essentials) ---

    // 1. CAROUSEL COVER (Swipe nach links)
    gapSwipe: `
        <div class="tpl-gap-swp h-100 flex-col" style="background:#f4f4e8; color:var(--gj-dark); border:10px solid var(--gj-neon);">
            <div style="flex:1; padding:50px; display:flex; flex-direction:column; justify-content:center; position:relative;">
                
                <div style="background:var(--gj-dark); color:var(--gj-neon); padding:10px 20px; font-weight:bold; align-self:flex-start; transform:rotate(-2deg); margin-bottom:30px;">
                    <span contenteditable>WUSSTEST DU SCHON?</span>
                </div>

                <h1 style="font-family:var(--font-headline); font-size:90px; line-height:0.9; margin:0;" contenteditable>
                    3 GRÜNDE<br>GEGEN DEN<br>AUTOBAHNBAU
                </h1>
                
                <div style="margin-top:40px; font-size:30px; line-height:1.4;" contenteditable>
                    Warum dieses Projekt eine Klimakatastrophe ist.
                </div>

                <div style="position:absolute; bottom:50px; right:50px; display:flex; align-items:center; gap:20px;">
                    <div style="font-weight:bold; font-size:25px;">WISCHEN</div>
                    <div style="background:var(--gj-neon); width:80px; height:80px; border-radius:50%; display:flex; justify-content:center; align-items:center; font-size:40px; border:4px solid var(--gj-dark);">
                        ➜
                    </div>
                </div>
            </div>
        </div>
    `,

    // 2. FAKE TWEET (Viraler Look)
    gapTweet: `
        <div class="tpl-gap-twt h-100 flex-col" style="background:white; justify-content:center; align-items:center; padding:40px;">
            <div style="background:white; border:4px solid var(--gj-dark); width:100%; padding:40px; box-shadow:20px 20px 0 var(--gj-neon);">
                
                <div style="display:flex; align-items:center; margin-bottom:30px;">
                    <div style="width:100px; height:100px; background:#ddd; border-radius:50%; margin-right:20px; overflow:hidden; border:2px solid var(--gj-dark);">
                         <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1544005313-94ddf0286df2');"></div>
                    </div>
                    <div>
                        <div style="font-weight:bold; font-size:35px; color:var(--gj-dark);" contenteditable>Grüne Jugend Linz</div>
                        <div style="color:#888; font-size:25px;" contenteditable>@gj_linz</div>
                    </div>
                    <div style="margin-left:auto; font-size:40px; color:#ccc;">•••</div>
                </div>

                <div style="font-size:45px; line-height:1.3; color:black; margin-bottom:30px;" contenteditable>
                    Es ist eigentlich ganz einfach: Wer das Klima schützt, schützt unsere Freiheit. 🌍💚<br>
                    #ClimateJustice #Linz
                </div>

                <div style="border-top:2px solid #eee; padding-top:20px; color:#666; font-size:25px;">
                    <span contenteditable>10:42 AM • 12. Mai 2025</span>
                </div>
            </div>
        </div>
    `,

    // 3. BREAKING NEWS (Alarmstufe Rot/Neon)
    gapNews: `
        <div class="tpl-gap-nws h-100 flex-col" style="background:var(--gj-dark); color:var(--gj-neon);">
            
            <div style="background:var(--gj-neon); color:var(--gj-dark); padding:15px; font-weight:bold; font-size:30px; white-space:nowrap; overflow:hidden;">
                +++ BREAKING +++ BREAKING +++ BREAKING +++ BREAKING +++
            </div>

            <div style="flex:1; padding:50px; display:flex; flex-direction:column; justify-content:center; text-align:center;">
                
                <div style="border:6px solid var(--gj-neon); padding:20px 40px; display:inline-block; font-size:40px; font-weight:bold; margin-bottom:40px; align-self:center;">
                    EILMELDUNG
                </div>

                <h1 style="font-family:var(--font-headline); font-size:90px; line-height:0.9; margin:0; color:white;" contenteditable>
                    DEMO ROUTE<br>GEÄNDERT!
                </h1>

                <p style="font-size:35px; margin-top:30px; color:#ccc;" contenteditable>
                    Polizei sperrt den Hauptplatz.<br>Wir treffen uns beim Landhaus!
                </p>

                <div style="margin-top:50px; background:var(--gj-neon); color:var(--gj-dark); padding:20px; font-weight:bold; font-size:35px;">
                    <span contenteditable>NEUER ORT: LANDHAUS</span>
                </div>
            </div>

             <div style="background:var(--gj-neon); color:var(--gj-dark); padding:15px; font-weight:bold; font-size:30px; white-space:nowrap; overflow:hidden;">
                +++ BREAKING +++ BREAKING +++ BREAKING +++ BREAKING +++
            </div>
        </div>
    `,

    // 4. MEET THE TEAM (ID Card Style)
    gapTeam: `
        <div class="tpl-gap-tem h-100 flex-col" style="background:#f4f4f4; padding:40px; justify-content:center; align-items:center;">
            
            <h2 style="color:var(--gj-dark); margin-bottom:30px; font-family:var(--font-headline); font-size:50px;">MEET THE TEAM</h2>

            <div style="width:100%; background:white; border-radius:20px; overflow:hidden; box-shadow:0 20px 50px rgba(0,0,0,0.1); border:1px solid #ddd;">
                
                <div style="height:550px; position:relative;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1534528741775-53994a69daeb');"></div>
                     <div style="position:absolute; bottom:0; left:0; width:100%; height:100px; background:linear-gradient(to top, white, transparent);"></div>
                </div>

                <div style="padding:40px; text-align:center;">
                    <div style="background:var(--gj-neon); color:var(--gj-dark); display:inline-block; padding:5px 15px; font-weight:bold; border-radius:50px; margin-bottom:15px;" contenteditable>
                        VORSTAND
                    </div>
                    <h1 style="font-family:var(--font-headline); font-size:60px; margin:0; line-height:1; color:var(--gj-dark);" contenteditable>
                        SARA<br>MUSTER
                    </h1>
                    
                    <div style="margin-top:30px; font-size:25px; color:#555; font-style:italic;" contenteditable>
                        "Ich bin dabei, weil ich nicht länger zuschauen will."
                    </div>
                </div>
            </div>
        </div>
    `,

    // 5. COMMUNITY Q&A (Sprechblasen)
    gapQA: `
        <div class="tpl-gap-qa h-100 flex-col" style="background:var(--gj-dark); padding:40px;">
            
            <div style="text-align:center; margin-bottom:40px;">
                <h1 style="font-family:var(--font-headline); color:white; font-size:60px; margin:0;">COMMUNITY<br>FRAGE</h1>
            </div>

            <div style="flex:1; display:flex; flex-direction:column; justify-content:center; gap:40px;">
                
                <div style="align-self:flex-start; background:white; color:black; padding:30px; border-radius:30px 30px 30px 0; max-width:90%; position:relative;">
                    <div style="font-size:20px; font-weight:bold; color:#888; margin-bottom:10px;">User: @klima_fan123</div>
                    <div style="font-size:35px; line-height:1.3;" contenteditable>
                        Wie kann ich bei euch eigentlich mitmachen? Muss ich Mitglied sein?
                    </div>
                </div>

                <div style="align-self:flex-end; background:var(--gj-neon); color:var(--gj-dark); padding:30px; border-radius:30px 30px 0 30px; max-width:90%; border:2px solid white;">
                    <div style="font-size:20px; font-weight:bold; opacity:0.7; margin-bottom:10px;">GJ Linz antwortet:</div>
                    <div style="font-size:35px; line-height:1.3; font-weight:bold;" contenteditable>
                        Nein! Einfach vorbeikommen. Unsere Treffen sind immer offen (Open Door). Schreib uns einfach ne DM! 👋
                    </div>
                </div>

            </div>
        </div>
    `,

    // --- V51 REALITY CHECK (Top 5 Bait & Switch) ---

    // SLIDE 1: INTRO (Der Köder - Sieht nach typischem Content aus)
    top5Intro: `
        <div class="tpl-top5-intr h-100 flex-col" style="background:var(--gj-neon); color:var(--gj-dark); border:10px solid var(--gj-dark);">
            <div style="flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; padding:40px;">
                <div style="font-size:120px; font-weight:900; line-height:1; margin-bottom:20px;">TOP 5</div>
                
                <div style="background:var(--gj-dark); color:white; padding:10px 30px; font-size:30px; font-weight:bold; transform:rotate(-3deg); margin-bottom:30px;" contenteditable>
                    INDOOR PLÄTZE
                </div>

                <h1 style="font-family:var(--font-headline); font-size:60px; line-height:1.1; margin:0;" contenteditable>
                    WO DU IN LINZ<br>GRATIS SEIN KANNST
                </h1>

                <div style="margin-top:50px; font-size:25px; font-weight:bold;">
                    (Ohne Konsumzwang!)
                </div>
                
                <div style="margin-top:auto; font-size:40px;">👉</div>
            </div>
        </div>
    `,

    // SLIDE 2: LIST ITEM (Für die 1-2 Beispiele, die es gibt)
    top5Item: `
        <div class="tpl-top5-itm h-100 flex-col" style="background:white; border:4px solid var(--gj-dark);">
            <div style="height:60%; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1521587760476-6c12a4b040da');"></div>
                 
                 <div style="position:absolute; top:20px; left:20px; width:80px; height:80px; background:var(--gj-neon); color:var(--gj-dark); border-radius:50%; display:flex; justify-content:center; align-items:center; font-size:40px; font-weight:bold; border:4px solid var(--gj-dark);" contenteditable>
                    #1
                 </div>
            </div>

            <div style="flex:1; padding:30px; display:flex; flex-direction:column; justify-content:center;">
                <h1 style="font-family:var(--font-headline); font-size:50px; margin:0 0 10px 0; color:var(--gj-dark);" contenteditable>
                    WISSENSTURM
                </h1>
                <p style="font-size:25px; line-height:1.4; color:#555;" contenteditable>
                    Warm, gratis WLAN, Bücher und Sessel. Einer der wenigen Orte.
                </p>
                <div style="margin-top:20px; display:flex; gap:10px;">
                    <span style="background:#eee; padding:5px 10px; border-radius:5px; font-size:20px;">📍 HBF Linz</span>
                    <span style="background:#eee; padding:5px 10px; border-radius:5px; font-size:20px;">🌡️ Warm</span>
                </div>
            </div>
        </div>
    `,

    // SLIDE 3: THE GLITCH (Hier bricht die Liste ab)
    top5Error: `
        <div class="tpl-top5-err h-100 flex-col" style="background:#1a1a1a; color:var(--gj-neon); padding:40px; justify-content:center; align-items:center; text-align:center;">
            
            <div style="font-size:100px; margin-bottom:20px;">⚠️</div>
            
            <h1 style="font-family:var(--font-headline); font-size:60px; margin:0 0 30px 0;" contenteditable>
                PLATZ 3 BIS 5<br>NICHT GEFUNDEN
            </h1>

            <div style="border:2px dashed #555; padding:30px; width:100%; color:#888; font-family:'Courier New'; margin-bottom:30px;">
                Searching for "Konsumfreie Räume"...<br><br>
                > Result: 0 Matches.<br>
                > Error: Commercialization Overflow.
            </div>

            <p style="font-size:30px; color:white;" contenteditable>
                Es gibt in Linz kaum Orte,<br>die nichts kosten.
            </p>
        </div>
    `,

    // SLIDE 4: THE OUTRO (Die politische Forderung)
    top5Outro: `
        <div class="tpl-top5-out h-100 flex-col" style="background:#f4f4e8; color:var(--gj-dark); border:10px solid var(--gj-dark);">
            <div style="padding:40px; flex:1; display:flex; flex-direction:column; justify-content:center;">
                <h1 style="font-family:var(--font-headline); font-size:55px; line-height:1; margin:0 0 30px 0;" contenteditable>
                    WEM GEHÖRT<br>DIE STADT?
                </h1>
                
                <p style="font-size:28px; line-height:1.4;" contenteditable>
                    Im Winter musst du konsumieren, um irgendwo sein zu dürfen. Das schließt junge und arme Menschen aus.
                </p>

                <div style="background:var(--gj-neon); color:var(--gj-dark); padding:25px; margin-top:30px; font-weight:bold; font-size:30px; text-align:center; transform:rotate(1deg);">
                    WIR FORDERN MEHR<br>FREIRÄUME!
                </div>
            </div>
        </div>
    `,

    // --- V51 COZY REALITY (Warm & Editorial) ---

    // SLIDE 1: INTRO (Magazin Cover Look)
    cozyIntro: `
        <div class="tpl-coz-int h-100 flex-col" style="background:#f4f4e8; padding:50px; color:var(--gj-dark);">
            <div style="width:100%; height:2px; background:var(--gj-dark); margin-bottom:5px;"></div>
            <div style="width:100%; height:1px; background:var(--gj-dark); margin-bottom:40px;"></div>
            
            <div style="flex:1; display:flex; flex-direction:column; justify-content:center;">
                <div style="font-family:var(--font-body); font-size:30px; letter-spacing:2px; text-transform:uppercase; margin-bottom:20px; color:#666;" contenteditable>
                    GUIDE FÜR DEN WINTER
                </div>

                <h1 style="font-family:var(--font-headline); font-size:100px; line-height:0.9; margin:0 0 40px 0;" contenteditable>
                    5 ORTE<br>OHNE<br>KONSUM
                </h1>

                <div style="width:100%; height:500px; border-radius:300px 300px 0 0; overflow:hidden; position:relative;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1517048676732-d65bc937f952');"></div>
                </div>
            </div>

            <div style="margin-top:40px; font-size:30px; font-style:italic;" contenteditable>
                Wo du dich aufwärmen kannst,<br>ohne Geld auszugeben.
            </div>
        </div>
    `,

    // SLIDE 2: LIST ITEM (Der eine gute Ort)
    cozyItem: `
        <div class="tpl-coz-itm h-100 flex-col" style="background:white; color:var(--gj-dark);">
            <div style="height:55%; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1497366216548-37526070297c');"></div>
                 
                 <div style="position:absolute; bottom:-30px; right:40px; background:var(--gj-neon); color:var(--gj-dark); width:120px; height:120px; border-radius:50%; display:flex; justify-content:center; align-items:center; font-size:50px; font-weight:bold; box-shadow:0 10px 20px rgba(0,0,0,0.1);">
                    01
                 </div>
            </div>

            <div style="flex:1; padding:60px 40px; display:flex; flex-direction:column;">
                <h2 style="font-family:var(--font-headline); font-size:60px; margin:0 0 20px 0;" contenteditable>
                    WISSENSTURM
                </h2>
                <div style="width:50px; height:4px; background:var(--gj-neon); margin-bottom:30px;"></div>
                <p style="font-size:32px; line-height:1.5; color:#555;" contenteditable>
                    Warm, ruhig, schnelles WLAN. Hier kannst du lesen oder lernen, ohne dass dich jemand stört.
                </p>
            </div>
        </div>
    `,

    // SLIDE 3: THE GAP (Die leere Liste - Stilvoll gelöst)
    cozyEmpty: `
        <div class="tpl-coz-emp h-100 flex-col" style="background:#f4f4e8; padding:50px; color:var(--gj-dark); justify-content:center;">
            
            <div style="background:white; padding:50px; border-radius:10px; box-shadow:0 20px 60px rgba(0,0,0,0.05); min-height:600px; display:flex; flex-direction:column;">
                
                <div style="font-size:35px; border-bottom:1px solid #eee; padding:20px 0; color:#aaa; display:flex; align-items:center;">
                    <span style="color:var(--gj-neon); font-weight:bold; margin-right:20px;">02</span>
                    <span contenteditable>...</span>
                </div>
                
                <div style="font-size:35px; border-bottom:1px solid #eee; padding:20px 0; color:#aaa; display:flex; align-items:center;">
                    <span style="color:var(--gj-neon); font-weight:bold; margin-right:20px;">03</span>
                    <span contenteditable>...</span>
                </div>
                
                <div style="font-size:35px; border-bottom:1px solid #eee; padding:20px 0; color:#aaa; display:flex; align-items:center;">
                    <span style="color:var(--gj-neon); font-weight:bold; margin-right:20px;">04</span>
                    <span contenteditable>...</span>
                </div>

                <div style="margin-top:auto; text-align:center; padding-top:40px;">
                    <div style="font-size:60px; margin-bottom:20px;">❄️🤷‍♂️</div>
                    <p style="font-size:35px; font-weight:bold; line-height:1.4;" contenteditable>
                        Wir haben gesucht.<br>Aber es gibt nichts mehr.
                    </p>
                </div>
            </div>
        </div>
    `,

    // SLIDE 4: OUTRO (Ernst aber ruhig)
    cozyOutro: `
        <div class="tpl-coz-out h-100 flex-col" style="background:var(--gj-dark); color:#f4f4e8; padding:50px; justify-content:center; align-items:center; text-align:center;">
            
            <div style="border:2px solid var(--gj-neon); padding:50px; border-radius:200px 200px 0 0;">
                <h1 style="font-family:var(--font-headline); font-size:60px; line-height:1.2; margin-bottom:30px;" contenteditable>
                    LINZ DARF KEIN<br>KAUFHAUS SEIN.
                </h1>
                
                <p style="font-size:30px; line-height:1.5; color:#ccc; max-width:700px;" contenteditable>
                    Öffentlicher Raum muss für alle da sein, nicht nur für die, die bezahlen können. Gerade im Winter.
                </p>

                <div style="margin-top:50px; display:inline-block; border-bottom:2px solid var(--gj-neon); padding-bottom:5px; font-size:30px; color:var(--gj-neon);" contenteditable>
                    Wir fordern beheizte Freiräume!
                </div>
            </div>
        </div>
    `,

    // --- V53 NEON CITY (7 Slide Carousel - Full & Loud) ---

    // SLIDE 1: COVER (Neon Hintergrund, Schachbrett Rahmen)
    neonCity1: `
        <div class="tpl-nc-1 h-100 flex-col" style="background:var(--gj-neon); padding:20px; position:relative;">
            <div style="position:absolute; top:0; left:0; right:0; height:20px; background-image: linear-gradient(45deg, #0a3b1b 25%, transparent 25%), linear-gradient(-45deg, #0a3b1b 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #0a3b1b 75%), linear-gradient(-45deg, transparent 75%, #0a3b1b 75%); background-size: 20px 20px; background-position: 0 0, 0 10px, 10px -10px, -10px 0px;"></div>
            <div style="position:absolute; bottom:0; left:0; right:0; height:20px; background-image: linear-gradient(45deg, #0a3b1b 25%, transparent 25%), linear-gradient(-45deg, #0a3b1b 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #0a3b1b 75%), linear-gradient(-45deg, transparent 75%, #0a3b1b 75%); background-size: 20px 20px; background-position: 0 0, 0 10px, 10px -10px, -10px 0px;"></div>

            <div style="flex:1; border:4px solid var(--gj-dark); display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; background:var(--gj-neon);">
                
                <div style="background:var(--gj-dark); color:white; padding:10px 30px; font-weight:bold; font-size:30px; transform:rotate(-4deg); margin-bottom:20px; box-shadow:5px 5px 0 white;" contenteditable>
                    LINZ SURVIVAL GUIDE
                </div>

                <h1 style="font-family:var(--font-headline); font-size:100px; line-height:0.85; margin:0; color:var(--gj-dark); text-shadow:4px 4px 0 white;" contenteditable>
                    5 ORTE<br>FÜR<br>0 EURO
                </h1>

                <div style="width:400px; height:400px; border-radius:50%; border:10px solid var(--gj-dark); overflow:hidden; margin:30px 0; position:relative;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1519999482648-25049ddd37b1');"></div>
                     <div style="position:absolute; inset:0; border:4px solid white; border-radius:50%;"></div>
                </div>

                <div style="font-size:30px; font-weight:bold; color:var(--gj-dark);" contenteditable>
                    WO DU DICH AUFWÄRMST<br>OHNE KONSUMZWANG.
                </div>
            </div>
        </div>
    `,

    // SLIDE 2: PROBLEM (Dunkel, Text heavy)
    neonCity2: `
        <div class="tpl-nc-2 h-100 flex-col" style="background:var(--gj-dark); color:white; padding:30px; justify-content:center;">
            
            <div style="font-size:150px; position:absolute; top:-30px; right:-30px; opacity:0.1; font-weight:900;">€€€</div>
            <div style="font-size:150px; position:absolute; bottom:-30px; left:-30px; opacity:0.1; font-weight:900;">€€€</div>

            <h2 style="font-family:var(--font-headline); font-size:70px; margin:0 0 30px 0; color:var(--gj-neon);" contenteditable>
                DAS PROBLEM:
            </h2>

            <div style="background:white; color:black; padding:30px; transform:rotate(2deg); box-shadow:10px 10px 0 var(--gj-neon); margin-bottom:40px;">
                <p style="font-size:35px; line-height:1.3; font-weight:bold; margin:0;" contenteditable>
                    "Draußen ist es kalt, aber drinnen kostet es Geld."
                </p>
            </div>

            <p style="font-size:30px; line-height:1.4;" contenteditable>
                In Linz gibt es kaum Orte, an denen man einfach nur "sein" darf. Wer kein Geld für Kaffee hat, muss frieren?
            </p>

            <div style="margin-top:40px; border-bottom:4px solid var(--gj-neon); padding-bottom:10px; font-size:30px; font-weight:bold; text-align:right;">
                SWIPE FÜR LÖSUNGEN ➜
            </div>
        </div>
    `,

    // SLIDE 3: SPOT 1 (Neon/Dark Split)
    neonCity3: `
        <div class="tpl-nc-3 h-100 flex-col" style="background:var(--gj-neon);">
            <div style="height:50%; position:relative; border-bottom:10px solid var(--gj-dark);">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1521587760476-6c12a4b040da');"></div>
                 <div style="position:absolute; top:20px; left:20px; background:var(--gj-dark); color:var(--gj-neon); padding:10px 20px; font-size:40px; font-weight:bold; border:4px solid white; box-shadow:5px 5px 0 black;">#1</div>
            </div>

            <div style="flex:1; background:var(--gj-dark); padding:30px; display:flex; flex-direction:column; justify-content:center;">
                <h1 style="font-family:var(--font-headline); font-size:60px; color:white; margin:0 0 10px 0;" contenteditable>WISSENSTURM</h1>
                
                <div style="display:flex; gap:10px; margin-bottom:20px;">
                    <div style="background:var(--gj-neon); padding:5px 15px; color:black; font-weight:bold; font-size:20px;">WLAN ✅</div>
                    <div style="background:var(--gj-neon); padding:5px 15px; color:black; font-weight:bold; font-size:20px;">WARM ✅</div>
                </div>

                <p style="font-size:28px; color:#ccc; line-height:1.4;" contenteditable>
                    Der Klassiker am Bahnhof. Du musst nichts ausleihen, kannst einfach dort sitzen und lernen.
                </p>
            </div>
        </div>
    `,

    // SLIDE 4: SPOT 2 (Dark/Neon Split - Inverted)
    neonCity4: `
        <div class="tpl-nc-4 h-100 flex-col" style="background:var(--gj-dark);">
            <div style="height:50%; position:relative; border-bottom:10px solid var(--gj-neon);">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1497366216548-37526070297c');"></div>
                 <div style="position:absolute; top:20px; left:20px; background:var(--gj-neon); color:var(--gj-dark); padding:10px 20px; font-size:40px; font-weight:bold; border:4px solid black; box-shadow:5px 5px 0 white;">#2</div>
            </div>

            <div style="flex:1; background:var(--gj-neon); padding:30px; display:flex; flex-direction:column; justify-content:center;">
                <h1 style="font-family:var(--font-headline); font-size:60px; color:var(--gj-dark); margin:0 0 10px 0;" contenteditable>LENTOS FOYER</h1>
                
                <div style="display:flex; gap:10px; margin-bottom:20px;">
                    <div style="background:black; padding:5px 15px; color:white; font-weight:bold; font-size:20px;">RUHIG ✅</div>
                    <div style="background:black; padding:5px 15px; color:white; font-weight:bold; font-size:20px;">AUSSICHT ✅</div>
                </div>

                <p style="font-size:28px; color:black; line-height:1.4;" contenteditable>
                    Oft übersehen: Im Eingangsbereich darf man sich aufhalten. Top Aussicht auf die Donau!
                </p>
            </div>
        </div>
    `,

    // SLIDE 5: THE GAP (Busy Map Pattern)
    neonCity5: `
        <div class="tpl-nc-5 h-100 flex-col" style="background:white; position:relative; overflow:hidden;">
            <div style="position:absolute; inset:0; display:grid; grid-template-columns:repeat(5, 1fr); gap:10px; opacity:0.1; transform:rotate(5deg); scale:1.2;">
                <div style="font-size:80px; text-align:center;">€</div><div style="font-size:80px; text-align:center;">€</div><div style="font-size:80px; text-align:center;">€</div><div style="font-size:80px; text-align:center;">€</div><div style="font-size:80px; text-align:center;">€</div>
                <div style="font-size:80px; text-align:center;">€</div><div style="font-size:80px; text-align:center;">€</div><div style="font-size:80px; text-align:center;">€</div><div style="font-size:80px; text-align:center;">€</div><div style="font-size:80px; text-align:center;">€</div>
                <div style="font-size:80px; text-align:center;">€</div><div style="font-size:80px; text-align:center;">€</div><div style="font-size:80px; text-align:center;">€</div><div style="font-size:80px; text-align:center;">€</div><div style="font-size:80px; text-align:center;">€</div>
                <div style="font-size:80px; text-align:center;">€</div><div style="font-size:80px; text-align:center;">€</div><div style="font-size:80px; text-align:center;">€</div><div style="font-size:80px; text-align:center;">€</div><div style="font-size:80px; text-align:center;">€</div>
            </div>

            <div style="position:relative; z-index:2; height:100%; display:flex; flex-direction:column; justify-content:center; align-items:center; padding:30px;">
                
                <div style="background:var(--gj-dark); color:var(--gj-neon); padding:20px; font-size:100px; border-radius:50%; border:6px solid var(--gj-neon); margin-bottom:30px; box-shadow:10px 10px 0 black;">
                    🧐
                </div>

                <h1 style="font-family:var(--font-headline); font-size:70px; text-align:center; color:black; line-height:0.9;" contenteditable>
                    UND DER<br>REST?
                </h1>

                <div style="background:black; color:white; padding:20px; font-size:30px; margin-top:30px; text-align:center; transform:rotate(-2deg);" contenteditable>
                    Fast alle Innenräume in Linz<br>gehören dem Kommerz.
                </div>
            </div>
        </div>
    `,

    // SLIDE 6: DEMAND (Typo Heavy, Laut)
    neonCity6: `
        <div class="tpl-nc-6 h-100 flex-col" style="background:var(--gj-dark); padding:30px; border:10px solid var(--gj-neon);">
            
            <div style="flex:1; display:flex; flex-direction:column; justify-content:center; text-align:center;">
                
                <div style="font-size:30px; color:var(--gj-neon); font-weight:bold; letter-spacing:2px; margin-bottom:20px;">UNSERE FORDERUNG</div>

                <h1 style="font-family:var(--font-headline); font-size:90px; color:white; line-height:0.9; text-shadow:5px 5px 0 black;" contenteditable>
                    WÄRME<br>IST EIN<br>RECHT.
                </h1>

                <div style="width:100%; height:4px; background:var(--gj-neon); margin:30px 0;"></div>

                <p style="font-size:35px; color:white; line-height:1.3;" contenteditable>
                    Wir brauchen mehr <span style="background:var(--gj-neon); color:black; padding:0 5px;">öffentliche Wohnzimmer</span> ohne Konsumzwang.
                </p>

            </div>
        </div>
    `,

    // SLIDE 7: OUTRO (CTA, Personal)
    neonCity7: `
        <div class="tpl-nc-7 h-100 flex-col" style="background:var(--gj-neon); padding:40px; text-align:center; justify-content:center;">
            
            <div style="background:white; padding:40px; border:6px solid var(--gj-dark); box-shadow:15px 15px 0 var(--gj-dark); transform:rotate(2deg);">
                
                <div style="width:150px; height:150px; background:#ddd; border-radius:50%; border:4px solid var(--gj-dark); margin:0 auto 20px auto; overflow:hidden;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1544005313-94ddf0286df2');"></div>
                </div>

                <h2 style="font-family:var(--font-headline); font-size:50px; margin:0 0 10px 0; color:var(--gj-dark);" contenteditable>
                    KENNST DU<br>NOCH ORTE?
                </h2>

                <p style="font-size:25px; margin-bottom:30px;" contenteditable>
                    Schreib deine Geheimtipps in die Kommentare! 👇
                </p>

                <div style="background:var(--gj-dark); color:white; padding:15px; font-weight:bold; font-size:25px; display:inline-block;">
                    SPEICHERN & TEILEN 💾
                </div>

            </div>
        </div>
    `,

    // --- V54 URBAN SCRAPBOOK (Raw, DIY & Artistic) ---

    // SLIDE 1: COVER (Zerrissenes Plakat Look)
    scrapCover: `
        <div class="tpl-scr-1 h-100 flex-col" style="background:#222; position:relative; overflow:hidden;">
            
            <div style="position:absolute; inset:0; opacity:0.1; background-image: url('https://www.transparenttextures.com/patterns/stardust.png');"></div>
            
            <div class="g-img-bg user-image-target" style="width:120%; height:120%; position:absolute; top:-10%; left:-10%; opacity:0.6; filter:grayscale(100%) contrast(1.5); background-image:url('https://images.unsplash.com/photo-1596324278456-4277732a3536'); transform:rotate(5deg);"></div>

            <div style="position:relative; z-index:2; flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center; padding:20px;">
                
                <div style="width:150px; height:40px; background:rgba(255,255,255,0.4); position:absolute; top:100px; transform:rotate(-45deg); box-shadow:0 5px 10px rgba(0,0,0,0.2);"></div>

                <div style="background:#f4f4e8; padding:40px; transform:rotate(-2deg); box-shadow:20px 20px 0 var(--gj-neon); border:2px solid black; text-align:center;">
                    <h1 style="font-family:var(--font-headline); font-size:110px; line-height:0.85; margin:0; color:black;" contenteditable>
                        LINZ<br>FOR<br>FREE?
                    </h1>
                </div>

                <div style="background:var(--gj-neon); color:black; padding:15px 30px; font-weight:bold; font-size:35px; border-radius:50px; border:4px solid black; transform:rotate(5deg) translateY(-20px); z-index:3;" contenteditable>
                    SURVIVAL GUIDE
                </div>

                <div style="margin-top:50px; background:black; color:white; padding:10px 20px; font-family:'Courier New'; font-weight:bold; font-size:25px;">
                    VOL. 1 // WINTER EDITION
                </div>
            </div>
        </div>
    `,

    // SLIDE 2: PROBLEM (Dunkel, Marker Style)
    scrapProb: `
        <div class="tpl-scr-2 h-100 flex-col" style="background:var(--gj-dark); color:white; padding:40px; position:relative;">
            
            <div style="position:absolute; inset:0; background:repeating-linear-gradient(45deg, #0e4d24, #0e4d24 10px, #0a3b1b 10px, #0a3b1b 20px);"></div>

            <div style="position:relative; z-index:2; flex:1; display:flex; flex-direction:column; justify-content:center;">
                
                <div style="font-family:'Courier New'; color:var(--gj-neon); font-size:30px; margin-bottom:20px;">STATUS REPORT:</div>

                <div style="background:white; color:black; padding:10px 20px; display:inline-block; font-size:45px; font-weight:bold; transform:rotate(-1deg); align-self:flex-start; margin-bottom:10px;">
                    DRAUSSEN: KALT 🥶
                </div>
                <div style="background:white; color:black; padding:10px 20px; display:inline-block; font-size:45px; font-weight:bold; transform:rotate(1deg); align-self:flex-start; margin-bottom:30px;">
                    DRINNEN: KOSTET 💸
                </div>

                <p style="font-size:35px; line-height:1.4; background:rgba(0,0,0,0.5); padding:20px; border-left:6px solid var(--gj-neon);" contenteditable>
                    Wer in Linz kein Geld ausgeben will, hat im Winter ein Problem. <span style="color:var(--gj-neon); text-decoration:underline;">Der öffentliche Raum endet an der Türschwelle.</span>
                </p>

            </div>
        </div>
    `,

    // SLIDE 3: SPOT 1 (Polaroid Collage)
    scrapSpot1: `
        <div class="tpl-scr-3 h-100 flex-col" style="background:#d4c4a8; position:relative; overflow:hidden;">
            <div style="position:absolute; inset:0; background-image:radial-gradient(#bcaaa4 1px, transparent 1px); background-size:20px 20px; opacity:0.5;"></div>

            <div style="position:relative; z-index:2; flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center;">
                
                <div style="background:white; padding:20px 20px 80px 20px; box-shadow:0 20px 50px rgba(0,0,0,0.3); transform:rotate(3deg); width:80%;">
                    <div style="height:500px; background:#eee; position:relative; overflow:hidden; border:2px solid #ccc;">
                         <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1521587760476-6c12a4b040da');"></div>
                    </div>
                    <div style="font-family:'Courier New'; font-weight:bold; font-size:40px; margin-top:20px; text-align:center; color:#333;" contenteditable>
                        WISSENSTURM
                    </div>
                </div>

                <div style="width:120px; height:35px; background:rgba(255,255,0,0.4); position:absolute; top:150px; transform:rotate(-5deg);"></div>

                <div style="background:var(--gj-neon); padding:20px; border:2px solid black; position:absolute; bottom:50px; right:20px; width:70%; transform:rotate(-2deg); box-shadow:10px 10px 0 black;">
                    <p style="font-size:25px; font-weight:bold; margin:0;" contenteditable>
                        Kostenloses WLAN & Heizung. Der absolute Klassiker.
                    </p>
                </div>

            </div>
        </div>
    `,

    // SLIDE 4: SPOT 2 (Collage Style 2)
    scrapSpot2: `
        <div class="tpl-scr-4 h-100 flex-col" style="background:#333; position:relative;">
            
            <div style="flex:1; display:flex; flex-direction:column;">
                <div style="height:60%; position:relative; border-bottom:10px solid var(--gj-neon);">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1497366216548-37526070297c');"></div>
                     <div style="position:absolute; bottom:-20px; left:0; width:100%; height:40px; background:var(--gj-neon); clip-path: polygon(0% 0%, 5% 100%, 10% 0%, 15% 100%, 20% 0%, 25% 100%, 30% 0%, 35% 100%, 40% 0%, 45% 100%, 50% 0%, 55% 100%, 60% 0%, 65% 100%, 70% 0%, 75% 100%, 80% 0%, 85% 100%, 90% 0%, 95% 100%, 100% 0%);"></div>
                </div>

                <div style="flex:1; background:var(--gj-neon); padding:40px; display:flex; flex-direction:column; justify-content:center;">
                    <div style="background:black; color:white; display:inline-block; padding:5px 15px; font-size:30px; font-weight:bold; transform:rotate(-2deg); align-self:flex-start;">
                        #2 INSIDER TIPP
                    </div>
                    <h1 style="font-family:var(--font-headline); font-size:70px; margin:10px 0; color:black;" contenteditable>
                        LENTOS FOYER
                    </h1>
                    <p style="font-size:30px; font-weight:bold;" contenteditable>
                        Super Aussicht auf die Donau. Oft ruhig.
                    </p>
                </div>
            </div>
        </div>
    `,

    // SLIDE 5: THE VOID (Zerrissen, Chaos)
    scrapGap: `
        <div class="tpl-scr-5 h-100 flex-col" style="background:white; padding:40px; position:relative; overflow:hidden;">
            
            <div style="position:absolute; top:50px; right:-50px; font-size:200px; font-weight:bold; opacity:0.05; transform:rotate(45deg);">NOTHING</div>
            <div style="position:absolute; bottom:50px; left:-50px; font-size:200px; font-weight:bold; opacity:0.05; transform:rotate(45deg);">EMPTY</div>

            <div style="flex:1; border:6px dashed black; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; padding:30px;">
                
                <div style="font-size:100px; margin-bottom:20px;">🧐</div>

                <h1 style="font-family:var(--font-headline); font-size:60px; line-height:1; margin:0; background:black; color:white; padding:10px;" contenteditable>
                    UND SONST?
                </h1>

                <div style="margin:40px 0; font-family:'Courier New'; font-size:30px; color:#555; text-align:left; width:100%;">
                    Platz 3: __________________<br><br>
                    Platz 4: __________________<br><br>
                    Platz 5: __________________
                </div>

                <div style="background:#ff3333; color:white; padding:15px 30px; font-size:30px; font-weight:bold; transform:rotate(-3deg); box-shadow:5px 5px 0 black;" contenteditable>
                    LEERANZEIGE!
                </div>
            </div>
        </div>
    `,

    // SLIDE 6: DEMAND (Spray Paint Style)
    scrapDemand: `
        <div class="tpl-scr-6 h-100 flex-col" style="background:var(--gj-dark); color:var(--gj-neon); padding:40px; justify-content:center; align-items:center; text-align:center;">
            
            <div style="border:10px solid white; padding:50px; width:100%; transform:rotate(2deg);">
                
                <div style="font-size:30px; background:white; color:black; display:inline-block; padding:5px 20px; margin-bottom:30px; font-weight:bold;">
                    FORDERUNG
                </div>

                <h1 style="font-family:var(--font-headline); font-size:80px; line-height:0.9; margin:0; color:white; text-shadow:4px 4px 0 var(--gj-neon);" contenteditable>
                    WIR BRAUCHEN<br>ÖFFENTLICHE<br>WOHNZIMMER!
                </h1>

                <p style="font-size:30px; margin-top:40px; color:#ddd;" contenteditable>
                    Orte ohne Kaufzwang sind wichtig für die Demokratie.
                </p>
            </div>
        </div>
    `,

    // SLIDE 7: OUTRO (Sticker Bomb)
    scrapOutro: `
        <div class="tpl-scr-7 h-100 flex-col" style="background:#222; position:relative; overflow:hidden;">
            <div class="g-img-bg user-image-target" style="width:110%; height:110%; position:absolute; top:-5%; left:-5%; opacity:0.3; filter:blur(10px); background-image:url('https://images.unsplash.com/photo-1543362906-ac1b452601d8');"></div>

            <div style="position:relative; z-index:2; flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center;">
                
                <div style="width:500px; height:500px; background:var(--gj-neon); border-radius:50%; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; padding:40px; border:10px solid black; box-shadow:0 0 50px rgba(146, 206, 37, 0.5);">
                    
                    <h2 style="font-family:var(--font-headline); font-size:50px; margin:0 0 20px 0; color:black;" contenteditable>
                        WAS IST DEIN<br>GEHEIMTIPP?
                    </h2>
                    
                    <p style="font-size:25px; font-weight:bold; color:black;" contenteditable>
                        Schreib es in die Kommentare! 👇
                    </p>

                </div>

                <div style="position:absolute; top:100px; right:50px; background:white; padding:10px; color:black; font-weight:bold; transform:rotate(15deg);">SAVE</div>
                <div style="position:absolute; bottom:150px; left:50px; background:white; padding:10px; color:black; font-weight:bold; transform:rotate(-15deg);">SHARE</div>

            </div>
        </div>
    `,
    // --- V55 SILVESTER CLEANUP (New Year, New Office) ---

    // 1. MOTIVATION: ALTBALLAST RAUS (Clean Split)
    silvClean: `
        <div class="tpl-sil-cln h-100 flex-col" style="background:#f4f4e8; border:10px solid var(--gj-dark); display:flex; flex-direction:column;">
            
            <div style="background:var(--gj-dark); color:var(--gj-neon); padding:30px; text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:60px; margin:0;" contenteditable>MISSION: RESET</h1>
            </div>

            <div style="flex:1; display:grid; grid-template-rows: 1fr 1fr;">
                
                <div style="padding:40px; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
                    <h2 style="font-family:var(--font-headline); font-size:90px; line-height:0.9; color:var(--gj-dark); margin:0 0 20px 0;" contenteditable>
                        ALLES MUSS<br>RAUS.
                    </h2>
                    <p style="font-size:30px; color:#555;" contenteditable>
                        Wir machen Platz für neue Ideen,<br>neue Kampagnen und 2026.
                    </p>
                </div>

                <div style="position:relative; border-top:10px solid var(--gj-dark);">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1497366216548-37526070297c');"></div>
                     <div style="position:absolute; bottom:20px; right:20px; background:white; padding:10px 20px; font-weight:bold; font-size:25px; border:2px solid black;">
                        READY FOR 2026
                     </div>
                </div>
            </div>
        </div>
    `,

    // 2. HUMOR: FUNDSTÜCKE (Scrapbook Chaos)
    silvLost: `
        <div class="tpl-sil-lst h-100 flex-col" style="background:var(--gj-dark); position:relative; overflow:hidden;">
            <div style="position:absolute; inset:0; opacity:0.1; background-image:radial-gradient(white 1px, transparent 1px); background-size:20px 20px;"></div>

            <div style="position:relative; z-index:2; flex:1; padding:40px; display:flex; flex-direction:column; align-items:center; justify-content:center;">
                
                <div style="width:150px; height:40px; background:var(--gj-neon); transform:rotate(-2deg); margin-bottom:-20px; z-index:3; opacity:0.9;"></div>

                <div style="background:white; padding:20px 20px 100px 20px; transform:rotate(2deg); width:90%; box-shadow:0 20px 50px rgba(0,0,0,0.5);">
                    <div style="height:500px; background:#eee; position:relative;">
                         <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1517048676732-d65bc937f952');"></div>
                    </div>
                    
                    <h1 style="font-family:var(--font-headline); font-size:60px; color:black; margin:20px 0 10px 0; text-align:center;" contenteditable>
                        FUNDSTÜCKE<br>DES JAHRES
                    </h1>
                </div>

                <div style="position:absolute; bottom:80px; left:40px; transform:rotate(-3deg);">
                    <div style="background:#f4f4e8; border:2px solid black; padding:10px 20px; font-size:25px; margin-bottom:10px; font-weight:bold;" contenteditable>🍕 Eine harte Pizza (März)</div>
                    <div style="background:#f4f4e8; border:2px solid black; padding:10px 20px; font-size:25px; margin-bottom:10px; font-weight:bold;" contenteditable>🪧 Demo Schild "Wut"</div>
                    <div style="background:#f4f4e8; border:2px solid black; padding:10px 20px; font-size:25px; font-weight:bold;" contenteditable>🔌 5 linke Ladekabel</div>
                </div>

            </div>
        </div>
    `,

    // 3. VIBE: PRE-PARTY (Neon & Loud)
    silvParty: `
        <div class="tpl-sil-pty h-100 flex-col" style="background:var(--gj-neon); padding:30px;">
            <div style="flex:1; border:6px solid black; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; background:var(--gj-neon);">
                
                <div style="font-size:100px; margin-bottom:20px;">✨🧹🍾</div>

                <h1 style="font-family:var(--font-headline); font-size:90px; line-height:0.9; margin:0 0 30px 0; color:black; text-shadow:4px 4px 0 white;" contenteditable>
                    CLEAN UP<br>& HANGOUT
                </h1>

                <div style="background:black; color:white; padding:30px; transform:rotate(-2deg); box-shadow:10px 10px 0 white;">
                    <p style="font-size:30px; line-height:1.4; margin:0;" contenteditable>
                        Wir machen das Büro fresh.<br>Danach gibt's Sekt & Pizza.
                    </p>
                </div>

                <div style="margin-top:50px; border-bottom:4px solid black; padding-bottom:5px; font-size:35px; font-weight:bold;" contenteditable>
                    31.12. • AB 14:00 UHR
                </div>

            </div>
        </div>
    `,

    // --- V56 NEW YEAR RESET (Edgy & Cool) ---

    // 1. THE TERMINAL (Hacker / System Reset)
    silvTerm: `
        <div class="tpl-sil-trm h-100 flex-col" style="background:#0a3b1b; padding:40px; font-family:'Courier New', monospace; color:var(--gj-neon);">
            
            <div style="border:2px solid var(--gj-neon); height:100%; padding:20px; display:flex; flex-direction:column; box-shadow:0 0 20px rgba(146, 206, 37, 0.2);">
                
                <div style="border-bottom:2px solid var(--gj-neon); padding-bottom:10px; margin-bottom:20px; display:flex; justify-content:space-between;">
                    <span>GJ_OFFICE_SYSTEM_V2025</span>
                    <span>[CONNECTED]</span>
                </div>

                <div style="font-size:25px; line-height:1.5;">
                    <p>> INITIATING CLEANUP_PROTOCOL...</p>
                    <p>> SCANNING FOR TRASH... <span style="background:var(--gj-neon); color:black;">FOUND 99+ ITEMS</span></p>
                    <p>> DELETING OLD_CAMPAIGNS...</p>
                    <p>> LOADING 2026_VISION...</p>
                </div>

                <div style="flex:1; display:flex; align-items:center; justify-content:center; text-align:center;">
                    <h1 style="font-size:80px; line-height:0.9; text-shadow:4px 4px 0 black;" contenteditable>
                        SYSTEM<br>RESET<br>LOADING
                    </h1>
                </div>

                <div style="border:2px solid var(--gj-neon); height:50px; padding:4px;">
                    <div style="width:70%; height:100%; background:var(--gj-neon);"></div>
                </div>
                <div style="text-align:right; font-size:25px; margin-top:10px;">98% COMPLETE</div>

            </div>
        </div>
    `,

    // 2. THE CAUTION (Baustellen Look)
    silvCaution: `
        <div class="tpl-sil-cau h-100 flex-col" style="background:var(--gj-neon); position:relative; overflow:hidden;">
            
            <div style="position:absolute; inset:0; background:repeating-linear-gradient(45deg, var(--gj-neon), var(--gj-neon) 20px, #0a3b1b 20px, #0a3b1b 40px); opacity:0.1;"></div>

            <div style="position:relative; z-index:2; flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center;">
                
                <div style="background:var(--gj-dark); color:var(--gj-neon); padding:10px 40px; font-size:40px; font-weight:bold; border:4px solid white; transform:rotate(-2deg); margin-bottom:40px;">
                    ⚠️ ACHTUNG ⚠️
                </div>

                <div style="background:white; border:6px solid black; padding:40px; text-align:center; transform:rotate(1deg); box-shadow:20px 20px 0 black;">
                    <h1 style="font-family:var(--font-headline); font-size:80px; line-height:0.9; margin:0 0 20px 0; color:black;" contenteditable>
                        PUTZ-<br>ESKALATION
                    </h1>
                    <div style="width:100%; height:4px; background:black; margin-bottom:20px;"></div>
                    <p style="font-size:30px; font-weight:bold;" contenteditable>
                        Betreten auf eigene Gefahr.<br>Wir räumen ALLES auf.
                    </p>
                </div>

                <div style="position:absolute; bottom:100px; width:120%; height:60px; background:var(--gj-dark); color:white; display:flex; align-items:center; justify-content:center; font-size:30px; font-weight:bold; transform:rotate(-5deg);">
                    WORK IN PROGRESS • WORK IN PROGRESS • WORK IN PROGRESS
                </div>

            </div>
        </div>
    `,

    // 3. THE RECEIPT (Der Abrechnungs-Zettel)
    silvReceipt: `
        <div class="tpl-sil-rec h-100 flex-col" style="background:#333; padding:40px; align-items:center; justify-content:center;">
            
            <div style="background:white; width:100%; max-width:800px; padding:40px; position:relative; box-shadow:0 0 50px rgba(0,0,0,0.5);">
                
                <div style="position:absolute; bottom:-10px; left:0; width:100%; height:10px; background:linear-gradient(45deg, transparent 33.333%, white 33.333%, white 66.667%, transparent 66.667%), linear-gradient(-45deg, transparent 33.333%, white 33.333%, white 66.667%, transparent 66.667%); background-size: 20px 40px; background-position: 0 -20px;"></div>

                <div style="text-align:center; border-bottom:2px dashed #aaa; padding-bottom:20px; margin-bottom:20px;">
                    <div style="font-family:'Courier New'; font-weight:bold; font-size:40px;">GJ LINZ</div>
                    <div style="font-family:'Courier New'; color:#888; font-size:25px;">31.12.2025 - 14:00</div>
                </div>

                <div style="font-family:'Courier New'; font-size:30px; line-height:1.6;">
                    <div style="display:flex; justify-content:space-between;">
                        <span contenteditable>1x ALTES PLAKAT</span>
                        <span>MÜLL</span>
                    </div>
                    <div style="display:flex; justify-content:space-between;">
                        <span contenteditable>5kg STAUB</span>
                        <span>WEG</span>
                    </div>
                    <div style="display:flex; justify-content:space-between;">
                        <span contenteditable>10x PIZZA KARTON</span>
                        <span>RECYCLED</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; color:var(--gj-dark); font-weight:bold;">
                        <span contenteditable>1x NEW VIBE</span>
                        <span>PRICELESS</span>
                    </div>
                </div>

                <div style="border-top:2px dashed #aaa; margin-top:20px; padding-top:20px; text-align:center;">
                    <h1 style="font-family:var(--font-headline); font-size:60px; margin:0;" contenteditable>TOTAL: CLEAN</h1>
                    <div style="font-family:'Courier New'; font-size:25px; margin-top:10px;">THANKS FOR HELPING!</div>
                </div>

            </div>
        </div>
    `,

    // 4. THE EVIDENCE (Tatort Style)
    silvEvid: `
        <div class="tpl-sil-evi h-100 flex-col" style="background:#f4f4e8; position:relative;">
            
            <div style="height:60%; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1517048676732-d65bc937f952'); filter:grayscale(100%) contrast(1.2);"></div>
                 <div style="position:absolute; bottom:40px; left:40px; width:80px; height:80px; background:var(--gj-neon); color:black; font-weight:bold; font-size:40px; display:flex; justify-content:center; align-items:center; border:3px solid black; transform:rotate(-10deg);">A</div>
                 <div style="position:absolute; top:40px; right:40px; width:80px; height:80px; background:var(--gj-neon); color:black; font-weight:bold; font-size:40px; display:flex; justify-content:center; align-items:center; border:3px solid black; transform:rotate(10deg);">B</div>
            </div>

            <div style="flex:1; padding:30px; background:white; border-top:4px solid black; display:flex; flex-direction:column; justify-content:center;">
                <div style="font-family:'Courier New'; color:red; font-size:30px; font-weight:bold; margin-bottom:10px; border:2px solid red; display:inline-block; padding:5px 10px; transform:rotate(-2deg); width:fit-content;">CONFIDENTIAL</div>
                
                <h1 style="font-family:var(--font-headline); font-size:60px; margin:0;" contenteditable>BEWEISMITTEL<br>GESICHERT.</h1>
                
                <p style="font-size:30px; color:#555;" contenteditable>
                    Das Chaos ist beseitigt. Die Akte 2025 wird geschlossen.
                </p>
            </div>
        </div>
    `,

    // 5. THE FLASH (Brutalist / Bold)
    silvFlash: `
        <div class="tpl-sil-fla h-100 flex-col" style="background:var(--gj-neon); position:relative;">
            
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; position:absolute; inset:0; background-image:url('https://images.unsplash.com/photo-1605218427368-35b019b8e390'); filter:contrast(1.5) saturate(0);"></div>
            
            <div style="position:absolute; inset:0; background:var(--gj-neon); mix-blend-mode:multiply; opacity:0.8;"></div>

            <div style="position:relative; z-index:2; height:100%; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; padding:20px;">
                
                <h1 style="font-family:var(--font-headline); font-size:160px; line-height:0.8; color:white; mix-blend-mode:difference; margin:0;" contenteditable>
                    TRASH<br>ONLY.
                </h1>

                <div style="background:white; color:black; padding:10px 30px; font-size:30px; font-weight:bold; margin-top:30px; transform:rotate(2deg);" contenteditable>
                    BYE BYE OLD STUFF
                </div>

                <div style="position:absolute; bottom:40px; font-size:200px; line-height:0; color:white; opacity:0.5;">♻️</div>
            </div>
        </div>
    `,

    // --- V57 XMAS SPECIAL (Beautiful & Festive) ---

    // 1. THE CLASSIC CARD (Edel & Beige)
    xmasClassic: `
        <div class="tpl-xmas-cls h-100 flex-col" style="background:#f4f4e8; border:20px solid var(--gj-dark); padding:40px; justify-content:center; align-items:center; text-align:center;">
            
            <div style="border:2px solid var(--gj-dark); padding:40px; width:100%; height:100%; display:flex; flex-direction:column; justify-content:center; align-items:center; position:relative;">
                
                <div style="font-size:60px; color:var(--gj-neon); margin-bottom:20px;">✨ 🎄 ✨</div>

                <h1 style="font-family:var(--font-headline); font-size:90px; line-height:0.9; color:var(--gj-dark); margin:0 0 30px 0;" contenteditable>
                    FROHE<br>FEIERTAGE
                </h1>

                <div style="width:100px; height:4px; background:var(--gj-neon); margin-bottom:30px;"></div>

                <p style="font-size:30px; font-style:italic; color:#555; max-width:80%;" contenteditable>
                    Wir wünschen euch Zeit zum Durchatmen, gutes Essen und viel Kraft für 2026.
                </p>

                <div style="margin-top:50px; font-weight:bold; font-size:25px; color:var(--gj-dark);">
                    DEINE GRÜNE JUGEND LINZ
                </div>
            </div>
        </div>
    `,

    // 2. THE NEON TREE (Modern & Dark)
    xmasNeon: `
        <div class="tpl-xmas-neo h-100 flex-col" style="background:var(--gj-dark); color:white; justify-content:center; align-items:center; position:relative;">
            
            <div style="position:absolute; inset:0; background-image:radial-gradient(white 2px, transparent 2px); background-size:50px 50px; opacity:0.2;"></div>

            <div style="display:flex; flex-direction:column; align-items:center; gap:5px; margin-bottom:40px;">
                <div style="font-size:60px; color:var(--gj-neon); text-shadow:0 0 20px var(--gj-neon);">⭐</div>
                <div style="width:20px; height:20px; border-bottom:4px solid var(--gj-neon); border-radius:50%;"></div>
                <div style="width:60px; height:20px; border-bottom:4px solid var(--gj-neon); border-radius:50%;"></div>
                <div style="width:120px; height:20px; border-bottom:4px solid var(--gj-neon); border-radius:50%;"></div>
                <div style="width:180px; height:20px; border-bottom:4px solid var(--gj-neon); border-radius:50%;"></div>
                <div style="width:240px; height:20px; border-bottom:4px solid var(--gj-neon); border-radius:50%;"></div>
                <div style="width:300px; height:20px; border-bottom:4px solid var(--gj-neon); border-radius:50%;"></div>
            </div>

            <h1 style="font-family:var(--font-headline); font-size:80px; color:white; text-align:center;" contenteditable>
                MERRY<br><span style="color:var(--gj-neon);">X-MAS</span>
            </h1>
        </div>
    `,

    // 3. THE VALUES (Werte-Baum)
    xmasValues: `
        <div class="tpl-xmas-val h-100 flex-col" style="background:#0a3b1b; padding:40px; text-align:center; justify-content:center;">
            
            <div style="color:var(--gj-neon); font-size:40px; margin-bottom:20px;">★</div>

            <div style="font-family:var(--font-headline); color:white; line-height:1.2; display:flex; flex-direction:column; align-items:center;">
                <div style="font-size:40px; letter-spacing:2px;" contenteditable>MUT</div>
                <div style="font-size:50px; letter-spacing:2px;" contenteditable>LIEBE</div>
                <div style="font-size:60px; letter-spacing:2px;" contenteditable>HOFFNUNG</div>
                <div style="font-size:70px; letter-spacing:2px; color:var(--gj-neon);" contenteditable>SOLIDARITÄT</div>
                <div style="font-size:80px; letter-spacing:2px;" contenteditable>GERECHTIGKEIT</div>
            </div>

            <div style="margin-top:50px; background:white; color:#0a3b1b; padding:20px; font-weight:bold; font-size:30px; transform:rotate(-2deg);" contenteditable>
                DAS WÜNSCHEN WIR UNS.
            </div>
        </div>
    `,

    // 4. THE TEAM FRAME (Polaroid Style für Fotos)
    xmasPhoto: `
        <div class="tpl-xmas-pho h-100 flex-col" style="background:var(--gj-neon); padding:30px; position:relative;">
            
            <div style="background:#f4f4e8; flex:1; padding:30px 30px 100px 30px; display:flex; flex-direction:column; box-shadow:0 0 50px rgba(0,0,0,0.2);">
                
                <div style="flex:1; background:#ddd; position:relative; overflow:hidden; border:2px solid var(--gj-dark);">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1543362906-ac1b452601d8');"></div>
                </div>

                <div style="margin-top:30px; text-align:center;">
                    <h2 style="font-family:var(--font-headline); font-size:60px; color:var(--gj-dark); margin:0;" contenteditable>
                        DANKE AN ALLE!
                    </h2>
                    <p style="font-size:30px; color:#555; margin-top:10px;" contenteditable>
                        Eure GJ Linz ✨
                    </p>
                </div>
            </div>

            <div style="position:absolute; top:20px; right:20px; font-size:60px; transform:rotate(15deg);">🎁</div>
        </div>
    `,

    // 5. THE GOLDEN WISH (Typo Art)
    xmasWish: `
        <div class="tpl-xmas-wis h-100 flex-col" style="background:white; border:10px solid var(--gj-neon); padding:40px; justify-content:center; align-items:center;">
            
            <div style="position:absolute; top:40px; left:40px; font-size:40px; color:var(--gj-dark);">❄️</div>
            <div style="position:absolute; bottom:40px; right:40px; font-size:40px; color:var(--gj-dark);">❄️</div>

            <div style="text-align:center;">
                <h1 style="font-family:var(--font-headline); font-size:130px; line-height:0.8; color:var(--gj-dark); margin:0;" contenteditable>
                    ALLES<br>
                    <span style="color:transparent; -webkit-text-stroke: 3px var(--gj-dark);">GUTE</span><br>
                    UND<br>
                    <span style="background:var(--gj-neon); color:var(--gj-dark); padding:0 20px;">SCHÖNE</span><br>
                    TAGE.
                </h1>
            </div>

        </div>
    `,
    // --- V58 ULTIMATE XMAS (10x Creative Madness) ---

    // 1. RETRO OS (Windows 95 Style)
    xmasRetro: `
        <div class="tpl-xm-1 h-100 flex-col" style="background:#0a3b1b; padding:40px; justify-content:center; align-items:center;">
            
            <div style="background:#f4f4e8; width:100%; border:4px solid white; border-right-color:#888; border-bottom-color:#888; box-shadow:20px 20px 0 black;">
                <div style="background:var(--gj-neon); padding:10px 20px; display:flex; justify-content:space-between; align-items:center; border:2px solid white; border-right-color:#555; border-bottom-color:#555;">
                    <span style="font-weight:bold; font-family:'Courier New'; color:black;">XMAS_UPDATE_2025.EXE</span>
                    <span style="background:#f4f4e8; border:2px solid black; padding:0 10px; font-weight:bold;">X</span>
                </div>
                
                <div style="padding:40px; text-align:center;">
                    <div style="font-size:80px; margin-bottom:20px;">💾🎄</div>
                    <h1 style="font-family:var(--font-headline); font-size:50px; margin:0 0 20px 0; color:black;" contenteditable>
                        INSTALLING<br>HOLIDAY_SPIRIT...
                    </h1>
                    
                    <div style="border:4px solid black; height:50px; padding:4px; margin-bottom:10px;">
                        <div style="width:75%; height:100%; background:var(--gj-dark); display:flex; align-items:center; justify-content:center;">
                             <span style="color:var(--gj-neon); font-weight:bold;">75%</span>
                        </div>
                    </div>
                    
                    <p style="font-family:'Courier New'; font-size:25px;" contenteditable>
                        Please do not turn off your hope.
                    </p>

                    <div style="margin-top:30px; border:2px solid black; display:inline-block; padding:10px 40px; box-shadow:5px 5px 0 black; cursor:pointer; font-weight:bold;" contenteditable>
                        OK
                    </div>
                </div>
            </div>
        </div>
    `,

    // 2. THE VINYL (Music Vibe)
    xmasVinyl: `
        <div class="tpl-xm-2 h-100 flex-col" style="background:#f4f4e8; align-items:center; justify-content:center; position:relative; overflow:hidden;">
            
            <div style="width:90%; aspect-ratio:1/1; background:var(--gj-dark); border-radius:10px; position:relative; box-shadow:0 30px 60px rgba(0,0,0,0.3); display:flex; align-items:center; justify-content:center;">
                
                <div style="width:90%; height:90%; background:black; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid #333;">
                    <div style="width:90%; height:90%; border-radius:50%; border:2px solid #222;"></div>
                    <div style="width:80%; height:80%; border-radius:50%; border:2px solid #222; position:absolute;"></div>
                    <div style="width:70%; height:70%; border-radius:50%; border:2px solid #222; position:absolute;"></div>
                    
                    <div style="width:40%; height:40%; background:var(--gj-neon); border-radius:50%; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; transform:rotate(-15deg);">
                        <div style="font-weight:bold; font-size:20px;">GJ RECORDS</div>
                        <div style="font-family:var(--font-headline); font-size:40px; line-height:0.9;" contenteditable>XMAS<br>HITS</div>
                        <div style="font-size:15px; margin-top:5px;">SIDE A</div>
                    </div>
                </div>
            </div>

            <div style="margin-top:50px; text-align:center;">
                <h2 style="font-family:var(--font-headline); font-size:50px; margin:0;" contenteditable>NOW PLAYING:</h2>
                <div style="font-size:30px; border-bottom:4px solid var(--gj-neon);" contenteditable>
                    Last Christmas (Political Version)
                </div>
            </div>
        </div>
    `,

    // 3. THE RECEIPT (Kassenzettel)
    xmasReceipt: `
        <div class="tpl-xm-3 h-100 flex-col" style="background:#333; padding:40px; align-items:center; justify-content:center;">
            
            <div style="background:white; width:100%; padding:40px; position:relative; filter:drop-shadow(0 0 10px rgba(0,0,0,0.5)); clip-path: polygon(0 0, 100% 0, 100% 100%, 95% 98%, 90% 100%, 85% 98%, 80% 100%, 75% 98%, 70% 100%, 65% 98%, 60% 100%, 55% 98%, 50% 100%, 45% 98%, 40% 100%, 35% 98%, 30% 100%, 25% 98%, 20% 100%, 15% 98%, 10% 100%, 5% 98%, 0 100%); padding-bottom:60px;">
                
                <div style="text-align:center; margin-bottom:30px; border-bottom:2px dashed black; padding-bottom:20px;">
                    <div style="font-size:50px;">🎄</div>
                    <h2 style="font-family:'Courier New'; font-weight:bold; margin:0;">WISH LIST 2025</h2>
                </div>

                <div style="font-family:'Courier New'; font-size:28px; line-height:1.6; color:black;">
                    <div style="display:flex; justify-content:space-between;">
                        <span contenteditable>1x GERECHTIGKEIT</span>
                        <span>€0.00</span>
                    </div>
                    <div style="display:flex; justify-content:space-between;">
                        <span contenteditable>1x KLIMASCHUTZ</span>
                        <span>ASAP</span>
                    </div>
                    <div style="display:flex; justify-content:space-between;">
                        <span contenteditable>100x FREIE RÄUME</span>
                        <span>NOW</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; color:var(--gj-dark); font-weight:bold; margin-top:20px;">
                        <span contenteditable>TOTAL:</span>
                        <span>UNBEZAHLBAR</span>
                    </div>
                </div>

                <div style="margin-top:40px; text-align:center; font-family:'Courier New'; font-size:20px; color:#888;" contenteditable>
                    THANK YOU FOR FIGHTING<br>WITH US.
                </div>
                
                <div style="height:50px; background:repeating-linear-gradient(to right, black, black 2px, white 2px, white 4px); margin-top:30px;"></div>
            </div>
        </div>
    `,

    // 4. BRUTALIST STAR (Edgy)
    xmasBrutal: `
        <div class="tpl-xm-4 h-100 flex-col" style="background:var(--gj-neon); color:var(--gj-dark); justify-content:center; align-items:center; position:relative; overflow:hidden;">
            
            <div style="position:absolute; width:800px; height:800px; background:var(--gj-dark); clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);"></div>

            <div style="position:relative; z-index:2; text-align:center; transform:rotate(-5deg);">
                <h1 style="font-family:var(--font-headline); font-size:150px; line-height:0.8; color:var(--gj-neon); text-shadow:5px 5px 0 black; -webkit-text-stroke: 4px black;" contenteditable>
                    MAKE<br>A<br>WISH
                </h1>
                <div style="background:black; color:white; padding:10px 40px; font-size:40px; font-weight:bold; display:inline-block; margin-top:20px;" contenteditable>
                    NOW!
                </div>
            </div>
        </div>
    `,

    // 5. NOTIFICATION (iPhone Lockscreen)
    xmasNoti: `
        <div class="tpl-xm-5 h-100 flex-col" style="background:url('https://images.unsplash.com/photo-1543362906-ac1b452601d8'); background-size:cover; position:relative;">
            
            <div style="position:absolute; inset:0; background:rgba(0,0,0,0.6); backdrop-filter:blur(10px);"></div>

            <div style="position:relative; z-index:2; padding:40px; flex:1; display:flex; flex-direction:column;">
                
                <div style="text-align:center; font-size:120px; color:white; font-weight:200; font-family:sans-serif; margin-top:50px;" contenteditable>
                    24:00
                </div>
                <div style="text-align:center; color:white; font-size:30px; margin-bottom:50px;">Dienstag, 24. Dezember</div>

                <div style="background:rgba(255,255,255,0.9); border-radius:20px; padding:25px; margin-bottom:20px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
                        <span style="font-weight:bold; color:black;">🎄 WEIHNACHTEN</span>
                        <span style="color:#555;">jetzt</span>
                    </div>
                    <div style="font-size:28px; color:black;" contenteditable>
                        Erinnerung: Du hast dieses Jahr großartiges geleistet. Ruh dich aus!
                    </div>
                </div>

                <div style="background:rgba(255,255,255,0.9); border-radius:20px; padding:25px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
                        <span style="font-weight:bold; color:black;">💬 GRÜNE JUGEND</span>
                        <span style="color:#555;">2 min</span>
                    </div>
                    <div style="font-size:28px; color:black;" contenteditable>
                        Wir sehen uns 2026. 💚
                    </div>
                </div>

                <div style="margin-top:auto; display:flex; justify-content:space-between; padding:0 20px;">
                    <div style="width:60px; height:60px; background:rgba(255,255,255,0.3); border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:30px;">🔦</div>
                    <div style="width:60px; height:60px; background:rgba(255,255,255,0.3); border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:30px;">📷</div>
                </div>
            </div>
        </div>
    `,

    // 6. THE WRAPPING (Geschenk Optik)
    xmasWrap: `
        <div class="tpl-xm-6 h-100 flex-col" style="background:#0a3b1b; position:relative; justify-content:center; align-items:center;">
            
            <div style="position:absolute; width:150px; height:100%; background:var(--gj-neon); box-shadow:0 0 20px rgba(0,0,0,0.5);"></div>
            <div style="position:absolute; width:100%; height:150px; background:var(--gj-neon); box-shadow:0 0 20px rgba(0,0,0,0.5);"></div>

            <div style="background:white; padding:40px; border:4px solid black; transform:rotate(-5deg); position:relative; z-index:2; text-align:center; box-shadow:20px 20px 0 black;">
                <div style="font-family:'Courier New'; font-size:30px; color:#888;">FOR: YOU</div>
                <h1 style="font-family:var(--font-headline); font-size:80px; margin:10px 0; line-height:0.9;" contenteditable>
                    FROHE<br>X-MAS
                </h1>
                <div style="font-family:'Courier New'; font-size:30px; color:#888;">FROM: GJ LINZ</div>
            </div>
        </div>
    `,

    // 7. STICKER BOMB (Street Art)
    xmasSticker: `
        <div class="tpl-xm-7 h-100 flex-col" style="background:#222; position:relative; overflow:hidden;">
            <div style="position:absolute; inset:0; opacity:0.3; background-image:url('https://www.transparenttextures.com/patterns/concrete-wall.png');"></div>

            <div style="position:relative; z-index:2; flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center;">
                
                <div style="background:var(--gj-neon); padding:20px; color:black; font-weight:bold; font-size:40px; border:2px solid white; transform:rotate(-10deg); position:absolute; top:100px; left:50px;" contenteditable>
                    NO NAZIS
                </div>
                <div style="background:white; padding:30px; color:black; font-weight:bold; font-size:50px; border:2px solid black; transform:rotate(5deg); position:absolute; bottom:200px; right:50px;" contenteditable>
                    PEACE
                </div>
                <div style="background:#0a3b1b; padding:15px; color:white; font-family:'Courier New'; font-size:30px; transform:rotate(20deg); position:absolute; top:200px; right:100px;" contenteditable>
                    2026
                </div>

                <div style="background:#f4f4e8; padding:50px; border:10px solid black; transform:rotate(-2deg); text-align:center; box-shadow:0 20px 50px black;">
                    <div style="font-size:80px;">🎄✊</div>
                    <h1 style="font-family:var(--font-headline); font-size:80px; margin:0;" contenteditable>
                        HOLIDAYS<br>FOR ALL
                    </h1>
                </div>
            </div>
        </div>
    `,

    // 8. GLITCH TREE (Code Art)
    xmasGlitch: `
        <div class="tpl-xm-8 h-100 flex-col" style="background:black; color:var(--gj-neon); font-family:'Courier New'; justify-content:center; align-items:center; text-align:center;">
            
            <div style="font-size:30px; line-height:1.2; white-space:pre;" contenteditable>
      *
     /|\\
    /*|*\\
   /*/|\\*\\
  /*/ | \\*\\
 /_/__|__\\_\\
   [_____]
            </div>

            <h1 style="font-family:var(--font-headline); font-size:80px; color:white; text-shadow:4px 0 var(--gj-neon), -4px 0 #ff0055; margin-top:40px;" contenteditable>
                MERRY<br>GLITCHMAS
            </h1>
            
            <p style="font-size:25px; color:#888; margin-top:20px;" contenteditable>
                System rebooting for a better year...
            </p>
        </div>
    `,

    // 9. NAUGHTY LIST (Politik Check)
    xmasNaughty: `
        <div class="tpl-xm-9 h-100 flex-col" style="background:#f4f4e8; padding:40px; position:relative;">
            
            <div style="background:black; height:80px; width:60%; margin:0 auto; border-radius:0 0 20px 20px;"></div>

            <div style="flex:1; border:4px solid black; background:white; margin-top:-40px; padding:60px 40px; display:flex; flex-direction:column;">
                
                <h1 style="font-family:var(--font-headline); font-size:60px; text-align:center; border-bottom:4px solid black; padding-bottom:20px; margin-bottom:30px;" contenteditable>
                    OFFICIAL LIST
                </h1>

                <div style="font-size:35px; line-height:1.8;">
                    <div style="display:flex; align-items:center;">
                        <span style="color:red; margin-right:20px;">[❌]</span>
                        <span style="text-decoration:line-through; color:#aaa;" contenteditable>Autobahn Lobbys</span>
                    </div>
                    <div style="display:flex; align-items:center;">
                        <span style="color:red; margin-right:20px;">[❌]</span>
                        <span style="text-decoration:line-through; color:#aaa;" contenteditable>Rechte Hetzer</span>
                    </div>
                    <div style="display:flex; align-items:center; margin-top:20px; font-weight:bold;">
                        <span style="color:var(--gj-dark); margin-right:20px;">[✅]</span>
                        <span contenteditable>GJ Aktivist*innen</span>
                    </div>
                    <div style="display:flex; align-items:center; font-weight:bold;">
                        <span style="color:var(--gj-dark); margin-right:20px;">[✅]</span>
                        <span contenteditable>Klima Kämpfer*innen</span>
                    </div>
                </div>

                <div style="margin-top:auto; text-align:center;">
                    <div style="border:4px solid var(--gj-neon); color:var(--gj-dark); display:inline-block; padding:10px 30px; font-size:40px; font-weight:bold; transform:rotate(-5deg);">
                        APPROVED
                    </div>
                </div>

            </div>
        </div>
    `,

    // 10. MIDNIGHT THOUGHT (Emotional & Dark)
    xmasMidnight: `
        <div class="tpl-xm-10 h-100 flex-col" style="background:#051a0c; color:white; padding:50px; justify-content:center; text-align:center;">
            
            <div style="font-size:120px; margin-bottom:40px; opacity:0.8;">🕯️</div>

            <p style="font-size:45px; font-weight:bold; line-height:1.4; margin-bottom:40px;" contenteditable>
                "In einer lauten Welt ist Zusammenhalt das leiseste, aber stärkste Geschenk."
            </p>

            <div style="width:100px; height:2px; background:var(--gj-neon); margin:0 auto 40px auto;"></div>

            <div style="font-family:var(--font-headline); font-size:40px; color:var(--gj-neon);" contenteditable>
                DANKE DASS DU<br>DABEI BIST.
            </div>

        </div>
    `,

    // --- V59 PHILOSOPHY PACK (Deep & Quiet) ---

    // 1. THE SILENCE (Ruhe als Widerstand)
    philoSilence: `
        <div class="tpl-phi-sil h-100 flex-col" style="background:#080808; color:#e0e0e0; padding:50px; justify-content:center; align-items:center;">
            
            <div style="max-width:800px; text-align:center;">
                <div style="font-family:'Times New Roman', serif; font-size:25px; font-style:italic; margin-bottom:40px; color:#666;">
                    Gedanke zur Nacht
                </div>

                <h1 style="font-family:'Times New Roman', serif; font-size:70px; line-height:1.2; font-weight:normal;" contenteditable>
                    "In einer Welt, die auf Erschöpfung basiert,<br>
                    ist <span style="color:var(--gj-neon); border-bottom:1px solid var(--gj-neon);">Ausruhen</span><br>
                    politischer Widerstand."
                </h1>

                <div style="margin-top:60px; width:1px; height:100px; background:#333; margin-left:auto; margin-right:auto;"></div>

                <p style="font-family:sans-serif; font-size:25px; color:#888; margin-top:40px; line-height:1.5;" contenteditable>
                    Wir müssen nicht immer produktiv sein, um wertvoll zu sein.<br>
                    Die Revolution braucht dich wach, nicht ausgebrannt.
                </p>
            </div>
        </div>
    `,

    // 2. THE ANCHOR (Havel Zitat / Sinn)
    philoAnchor: `
        <div class="tpl-phi-anc h-100 flex-col" style="background:#f4f4e8; color:#111; padding:40px; position:relative;">
            
            <div style="position:absolute; top:-50px; left:20px; font-family:'Times New Roman'; font-size:400px; color:#e5e5d8; z-index:1;">“</div>

            <div style="position:relative; z-index:2; flex:1; display:flex; flex-direction:column; justify-content:center; padding:40px;">
                
                <h2 style="font-family:sans-serif; font-size:20px; letter-spacing:4px; text-transform:uppercase; margin-bottom:30px; color:var(--gj-dark);">
                    ÜBER HOFFNUNG
                </h2>

                <p style="font-family:'Times New Roman', serif; font-size:55px; line-height:1.3; margin-bottom:40px;" contenteditable>
                    Hoffnung ist nicht die Überzeugung, dass etwas gut ausgeht,<br>
                    sondern die Gewissheit, dass etwas <span style="background:var(--gj-neon); color:var(--gj-dark); padding:0 10px;">Sinn hat</span>,<br>
                    egal wie es ausgeht.
                </p>

                <div style="display:flex; align-items:center; gap:20px;">
                    <div style="width:50px; height:1px; background:black;"></div>
                    <div style="font-family:sans-serif; font-size:25px; font-weight:bold;" contenteditable>Václav Havel</div>
                </div>

            </div>
        </div>
    `,

    // 3. THE VOID (Die Utopie braucht Platz)
    philoVoid: `
        <div class="tpl-phi-voi h-100 flex-col" style="background:#0a3b1b; color:var(--gj-neon); padding:50px; text-align:center; justify-content:center;">
            
            <div style="width:300px; height:300px; border:2px solid var(--gj-neon); border-radius:50%; margin:0 auto 60px auto; display:flex; align-items:center; justify-content:center;">
                <div style="font-family:'Times New Roman'; font-size:40px; font-style:italic; opacity:0.5;">(Raum)</div>
            </div>

            <h1 style="font-family:var(--font-headline); font-size:60px; letter-spacing:2px; margin-bottom:40px; color:white;" contenteditable>
                LASS PLATZ FÜR DAS NEUE.
            </h1>

            <p style="font-family:'Times New Roman', serif; font-size:35px; line-height:1.4; color:#ccc; max-width:800px; margin:0 auto;" contenteditable>
                Wir füllen jede Stille mit Lärm und jede Leere mit Konsum.<br>
                Aber Utopien wachsen nur dort, wo wir den Mut haben,<br>
                etwas <span style="color:var(--gj-neon);">ungewiss</span> zu lassen.
            </p>

        </div>
    `,

              inDesignImport: `
        <div class="h-100 flex-col" style="position:relative; background:white; overflow:hidden;">
            
            <div style="position:absolute; top:0.037%; left:3.458%; width:96.495%; height:8.795%; background:#f4f4e8; border: 2px solid black; "></div>
            
            <div style="position:absolute; top:8.902%; left:3.38%; width:96.574%; height:26.1%; background:var(--gj-neon); border: 2px solid var(--gj-neon); "></div>
            
            <div style="position:absolute; top:11.191%; left:6.037%; width:89.043%; height:21.522%; z-index:10; display:flex; flex-direction:column; justify-content:center;">
                <div style="font-family:var(--font-body); font-size:124px; color:var(--gj-dark); text-align:left; line-height:1.09; text-transform:uppercase; font-weight:normal; font-style:normal; letter-spacing:0em; word-wrap:break-word;" contenteditable>JAHRES<br>PLANUNGS<br>TREFFEN<br></div>
            </div>
            
            <div style="position:absolute; top:2.667%; left:5.619%; width:89.043%; height:4.108%; z-index:10; display:flex; flex-direction:column; justify-content:center;">
                <div style="font-family:var(--font-body); font-size:59px; color:var(--gj-dark); text-align:left; line-height:1.11; text-transform:uppercase; font-weight:normal; font-style:normal; letter-spacing:0em; word-wrap:break-word;" contenteditable>BRAINSTORMEN & DISKUTIEREN</div>
            </div>
            
            <div style="position:absolute; top:84.598%; left:0%; width:100.282%; height:16.032%; z-index:10; background:#f4f4e8; display:flex; flex-direction:column; justify-content:center;">
                <div style="font-family:var(--font-body); font-size:20px; color:var(--gj-dark); text-align:left; line-height:1.2; text-transform:none; font-weight:normal; font-style:normal; letter-spacing:0em; word-wrap:break-word;" contenteditable></div>
            </div>
            
            <div style="position:absolute; top:88.179%; left:3.333%; width:93.333%; height:8.87%; z-index:10; display:flex; flex-direction:column; justify-content:center;">
                <div style="font-family:var(--font-body); font-size:90px; color:var(--gj-dark); text-align:left; line-height:1; text-transform:uppercase; font-weight:normal; font-style:normal; letter-spacing:0em; word-wrap:break-word;" contenteditable>3. JÄNNER, 18:00<br>Linz, Landgutstraße 17</div>
            </div>
            
            <div style="position:absolute; top:0.037%; left:-0.032%; width:3.398%; height:84.534%; background:#a89cc8; border: 2px solid black; "></div>
            
            <div style="position:absolute; top:34.941%; left:3.38%; width:96.574%; height:0.197%; background:var(--gj-dark); border: 2px solid black; "></div>
            
            <div style="position:absolute; top:8.827%; left:3.38%; width:96.574%; height:0.197%; background:var(--gj-dark); border: 2px solid black; "></div>
            
            <div style="position:absolute; top:0.037%; left:3.196%; width:0.174%; height:84.534%; background:var(--gj-dark); border: 2px solid black; "></div>
            
            <div style="position:absolute; top:84.419%; left:-0.085%; width:100.38%; height:0.197%; background:var(--gj-dark); border: 2px solid black; "></div>
            
            <div class="g-img-bg user-image-target" style="position:absolute; top:35.212%; left:3.463%; width:96.491%; height:49.133%; background-color:#eee; border:1px solid #ccc; display:flex; justify-content:center; align-items:center; color:#888;">IMG</div>
        </div>
    `,

    // --- V60 EVENT REMIX PACK (10 Variations of the Classic) ---

    // 1. THE INVERT (Bild oben, Text unten)
    evtInvert: `
        <div class="tpl-evt-1 h-100 flex-col" style="background:white; border:10px solid white;">
            <div style="height:55%; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1517048676732-d65bc937f952');"></div>
                 <div style="position:absolute; top:20px; right:20px; background:#ffed00; padding:10px 20px; font-weight:bold; font-size:30px; color:var(--gj-dark);">16.11.</div>
            </div>
            
            <div style="flex:1; background:#a89cc8; padding:40px; display:flex; flex-direction:column; justify-content:center;">
                <div style="font-size:25px; font-weight:bold; color:white; margin-bottom:10px; text-transform:uppercase;">THEMA: ARBEIT</div>
                <h1 style="font-family:var(--font-headline); font-size:80px; line-height:0.9; color:#ffed00; text-shadow:2px 2px 0 var(--gj-dark); margin:0;" contenteditable>
                    LEBEN<br>STATT<br>HACKELN
                </h1>
                <div style="margin-top:20px; font-size:30px; color:white;" contenteditable>
                    Workshop zur Kritik der Arbeit.
                </div>
                <div style="margin-top:auto; background:white; color:var(--gj-dark); padding:15px; font-weight:bold; display:flex; justify-content:space-between; font-size:25px;">
                    <span contenteditable>Grünes Haus</span>
                    <span contenteditable>17:00 Uhr</span>
                </div>
            </div>
        </div>
    `,

    // 2. THE DIAGONAL (Schräger Split)
    evtDiag: `
        <div class="tpl-evt-2 h-100 flex-col" style="background:#a89cc8; position:relative; overflow:hidden;">
            
            <div style="position:absolute; top:0; left:0; width:100%; height:70%; clip-path: polygon(0 0, 100% 0, 100% 50%, 0 80%);">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1523240795612-9a054b0db644');"></div>
            </div>

            <div style="position:absolute; bottom:0; left:0; width:100%; height:50%; padding:40px; display:flex; flex-direction:column; justify-content:flex-end;">
                <h1 style="font-family:var(--font-headline); font-size:85px; line-height:0.9; color:#ffed00; text-shadow:4px 4px 0 var(--gj-dark); transform:rotate(-2deg);" contenteditable>
                    LEBEN<br>STATT<br>HACKELN
                </h1>
                
                <div style="display:flex; gap:20px; margin-top:20px;">
                    <div style="background:var(--gj-dark); color:white; padding:10px 20px; font-weight:bold;">16.11.</div>
                    <div style="background:var(--gj-dark); color:white; padding:10px 20px; font-weight:bold;">17:00</div>
                </div>
            </div>
        </div>
    `,

    // 3. THE FRAME (Bild im Rahmen)
    evtFrame: `
        <div class="tpl-evt-3 h-100 flex-col" style="background:white; padding:30px; justify-content:center;">
            
            <div style="border:4px solid var(--gj-dark); height:100%; display:flex; flex-direction:column;">
                
                <div style="border-bottom:4px solid var(--gj-dark); padding:20px; display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:bold; font-size:25px; color:#a89cc8;">WORKSHOP</span>
                    <span style="background:#ffed00; padding:5px 15px; font-weight:bold; border:2px solid var(--gj-dark);">16.11.</span>
                </div>

                <div style="flex:1; padding:20px;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8'); filter:grayscale(100%);"></div>
                </div>

                <div style="background:#a89cc8; padding:20px; margin:-40px 40px 20px 40px; position:relative; z-index:2; border:4px solid var(--gj-dark);">
                    <h1 style="font-family:var(--font-headline); font-size:60px; line-height:0.9; color:#ffed00; text-shadow:2px 2px 0 black; margin:0; text-align:center;" contenteditable>
                        LEBEN STATT<br>HACKELN
                    </h1>
                </div>

                <div style="padding:20px; text-align:center; font-weight:bold; font-size:25px;">
                    GRÜNES HAUS • 17:00 UHR
                </div>

            </div>
        </div>
    `,

    // 4. THE OVERLAP (Text über Bild)
    evtOverlap: `
        <div class="tpl-evt-4 h-100 flex-col" style="background:var(--gj-dark); position:relative;">
            
            <div class="g-img-bg user-image-target" style="width:100%; height:70%; background-image:url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f'); opacity:0.8;"></div>

            <div style="position:absolute; bottom:0; left:0; width:100%; padding:40px; background:#a89cc8; border-top:10px solid #ffed00;">
                
                <div style="position:absolute; top:-40px; right:40px; background:white; padding:15px 25px; font-size:30px; font-weight:bold; border:4px solid var(--gj-dark);">
                    16. NOV
                </div>

                <h1 style="font-family:var(--font-headline); font-size:80px; line-height:0.9; color:#ffed00; text-shadow:3px 3px 0 var(--gj-dark); margin:0 0 20px 0;" contenteditable>
                    ARBEIT<br>NEU DENKEN
                </h1>
                
                <p style="font-size:30px; color:var(--gj-dark); font-weight:bold;" contenteditable>
                    Warum wir weniger arbeiten sollten.
                </p>
            </div>
        </div>
    `,

    // 5. THE VERTICAL (Seitlicher Split)
    evtVert: `
        <div class="tpl-evt-5 h-100 flex-col" style="background:white; border:10px solid white; display:flex; flex-direction:row;">
            
            <div style="width:40%; position:relative; border-right:10px solid white;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7');"></div>
            </div>

            <div style="flex:1; background:#a89cc8; padding:30px; display:flex; flex-direction:column; justify-content:center;">
                
                <div style="font-size:25px; font-weight:bold; color:white; margin-bottom:20px; border-bottom:2px solid white; display:inline-block;">WORKSHOP</div>

                <h1 style="font-family:var(--font-headline); font-size:70px; line-height:0.9; color:#ffed00; margin:0 0 30px 0; text-shadow:2px 2px 0 var(--gj-dark);" contenteditable>
                    LEBEN<br>STATT<br>HACKELN
                </h1>

                <div style="background:white; padding:20px; color:var(--gj-dark);">
                    <div style="font-weight:bold; font-size:25px; margin-bottom:5px;">📅 16.11.</div>
                    <div style="font-weight:bold; font-size:25px; margin-bottom:5px;">⏰ 17:00</div>
                    <div style="font-weight:bold; font-size:25px;">📍 Grünes Haus</div>
                </div>

            </div>
        </div>
    `,

    // 6. THE STICKER (Wilder Look)
    evtSticker: `
        <div class="tpl-evt-6 h-100 flex-col" style="background:#e0e0e0; padding:40px; position:relative; overflow:hidden;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; position:absolute; inset:0; opacity:0.1; background-image:url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0');"></div>

            <div style="position:relative; z-index:2; height:100%; display:flex; flex-direction:column; justify-content:center; align-items:center;">
                
                <div style="background:#ffed00; border-radius:50%; width:150px; height:150px; display:flex; justify-content:center; align-items:center; font-weight:bold; font-size:40px; border:4px solid var(--gj-dark); transform:rotate(-10deg); position:absolute; top:20px; right:20px;">
                    16.11.
                </div>

                <div style="background:#a89cc8; padding:40px; border:4px solid var(--gj-dark); transform:rotate(2deg); box-shadow:20px 20px 0 rgba(0,0,0,0.2);">
                    <h1 style="font-family:var(--font-headline); font-size:80px; line-height:0.85; color:white; -webkit-text-stroke: 2px var(--gj-dark); margin:0;" contenteditable>
                        KEIN BOCK<br>AUF<br>ARBEIT?
                    </h1>
                </div>

                <div style="background:white; padding:20px 40px; border:2px solid var(--gj-dark); transform:rotate(-2deg); margin-top:40px;">
                    <span style="font-size:30px; font-weight:bold;" contenteditable>Grünes Haus @ 17h</span>
                </div>

            </div>
        </div>
    `,

    // 7. THE TYPO (Nur Text Fokus)
    evtTypo: `
        <div class="tpl-evt-7 h-100 flex-col" style="background:#a89cc8; border:20px solid #ffed00; padding:40px;">
            
            <div style="flex:1; display:flex; flex-direction:column; justify-content:space-between;">
                
                <div style="border-bottom:4px solid white; padding-bottom:20px; display:flex; justify-content:space-between; color:white; font-size:30px; font-weight:bold;">
                    <span>WORKSHOP</span>
                    <span>16.11.</span>
                </div>

                <h1 style="font-family:var(--font-headline); font-size:110px; line-height:0.8; color:var(--gj-dark); margin:0;" contenteditable>
                    LEBEN<br>
                    <span style="color:white;">STATT</span><br>
                    HACKELN
                </h1>

                <div style="height:250px; border:4px solid white; position:relative;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d');"></div>
                     <div style="position:absolute; bottom:0; right:0; background:#ffed00; padding:10px 20px; font-weight:bold; font-size:25px;">
                        17:00 UHR
                     </div>
                </div>

            </div>
        </div>
    `,

    // 8. THE STRIPE (Balken Design)
    evtStripe: `
        <div class="tpl-evt-8 h-100 flex-col" style="background:white;">
            
            <div style="height:40%; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1497366216548-37526070297c');"></div>
            </div>

            <div style="background:#ffed00; padding:20px; font-weight:bold; font-size:30px; text-align:center; border-top:4px solid var(--gj-dark); border-bottom:4px solid var(--gj-dark);">
                SAMSTAG • 16. NOVEMBER • 17 UHR
            </div>

            <div style="flex:1; background:#a89cc8; padding:40px; display:flex; align-items:center; justify-content:center; text-align:center;">
                <div>
                    <h1 style="font-family:var(--font-headline); font-size:70px; line-height:1; color:white; text-shadow:3px 3px 0 var(--gj-dark); margin:0 0 20px 0;" contenteditable>
                        LEBEN STATT<br>HACKELN
                    </h1>
                    <p style="font-size:25px; color:var(--gj-dark); background:white; padding:10px; display:inline-block;" contenteditable>
                        Komm zum Workshop ins Grüne Haus!
                    </p>
                </div>
            </div>
        </div>
    `,

    // 9. THE CIRCLE (Runder Bildausschnitt)
    evtCircle: `
        <div class="tpl-evt-9 h-100 flex-col" style="background:#a89cc8; padding:30px; align-items:center; justify-content:center;">
            
            <div style="width:100%; text-align:center; color:white; font-size:25px; font-weight:bold; margin-bottom:20px;">
                THEMA: SOZIALES & ARBEIT
            </div>

            <div style="width:450px; height:450px; border-radius:50%; border:10px solid #ffed00; overflow:hidden; margin-bottom:30px; position:relative; box-shadow:0 20px 40px rgba(0,0,0,0.2);">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4');"></div>
            </div>

            <h1 style="font-family:var(--font-headline); font-size:70px; color:#ffed00; text-shadow:3px 3px 0 var(--gj-dark); margin:0; text-align:center; line-height:0.9;" contenteditable>
                LEBEN STATT<br>HACKELN
            </h1>

            <div style="margin-top:30px; background:white; color:var(--gj-dark); padding:10px 30px; border-radius:50px; font-size:25px; font-weight:bold;">
                16.11. | 17:00 | Grünes Haus
            </div>
        </div>
    `,

    // 10. THE MINIMAL (Clean & Weiß)
    evtMin: `
        <div class="tpl-evt-10 h-100 flex-col" style="background:white; padding:40px; border:10px solid #a89cc8;">
            
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:40px;">
                <h1 style="font-family:var(--font-headline); font-size:70px; line-height:0.9; color:var(--gj-dark); margin:0;" contenteditable>
                    LEBEN<br>
                    <span style="background:#ffed00; padding:0 10px;">STATT</span><br>
                    HACKELN
                </h1>
                <div style="background:#a89cc8; color:white; padding:15px; text-align:center; font-weight:bold;">
                    <div style="font-size:30px;">16</div>
                    <div style="font-size:20px;">NOV</div>
                </div>
            </div>

            <div style="flex:1; background:#eee; position:relative; margin-bottom:30px;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1552664730-d307ca884978');"></div>
            </div>

            <div style="border-top:2px solid #ddd; padding-top:20px; font-size:25px; color:#666; display:flex; justify-content:space-between;">
                <span contenteditable>📍 Grünes Haus, Linz</span>
                <span contenteditable>⏰ 17:00 Uhr</span>
            </div>
        </div>
    `,

    // --- V61 EVENT MEGA PACK (20 Variations) ---

    // 1. CLASSIC NEON (Neon Header, White Body)
    evt20_1: `
        <div class="h-100 flex-col" style="background:white; border:10px solid var(--gj-dark);">
            <div style="background:var(--gj-neon); padding:30px; border-bottom:5px solid var(--gj-dark);">
                <div style="font-weight:bold; font-size:25px; margin-bottom:10px;">WORKSHOP</div>
                <h1 style="font-family:var(--font-headline); font-size:70px; line-height:0.9; margin:0; color:var(--gj-dark);" contenteditable>TITEL HIER<br>EINGEBEN</h1>
            </div>
            <div style="flex:1; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4'); background-color:#eee;"></div>
            </div>
            <div style="padding:20px; font-weight:bold; font-size:30px; border-top:5px solid var(--gj-dark); display:flex; justify-content:space-between;">
                <span contenteditable>📅 24.10.</span>
                <span contenteditable>📍 Grünes Haus</span>
            </div>
        </div>
    `,

    // 2. CLASSIC LAVENDER (Flieder Header)
    evt20_2: `
        <div class="h-100 flex-col" style="background:white; border:10px solid #a89cc8;">
            <div style="background:#a89cc8; padding:30px; color:white;">
                <h1 style="font-family:var(--font-headline); font-size:70px; line-height:0.9; margin:0; color:var(--gj-dark);" contenteditable>AN KÜNDI<br>GUNG</h1>
            </div>
            <div style="flex:1; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1523240795612-9a054b0db644'); background-color:#eee;"></div>
            </div>
            <div style="background:var(--gj-dark); color:var(--gj-neon); padding:20px; font-weight:bold; font-size:30px;">
                <span contenteditable>>> JETZT ANMELDEN</span>
            </div>
        </div>
    `,

    // 3. DARK MODE (Dunkel Header, Neon Text)
    evt20_3: `
        <div class="h-100 flex-col" style="background:var(--gj-neon); border:10px solid var(--gj-dark);">
            <div style="background:var(--gj-dark); padding:30px;">
                <h1 style="font-family:var(--font-headline); font-size:75px; line-height:0.9; margin:0; color:var(--gj-neon);" contenteditable>NACHT<br>TREFFEN</h1>
            </div>
            <div style="flex:1; border-top:5px solid var(--gj-neon); border-bottom:5px solid var(--gj-neon);">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30'); background-color:#333; filter:grayscale(100%);"></div>
            </div>
            <div style="padding:20px; font-weight:bold; font-size:30px; color:var(--gj-dark);">
                <span contenteditable>18:00 UHR • STADTWERKSTATT</span>
            </div>
        </div>
    `,

    // 4. YELLOW ALERT (Gelb Header)
    evt20_4: `
        <div class="h-100 flex-col" style="background:white;">
            <div style="background:#ffed00; padding:40px; border-bottom:4px solid black;">
                <h1 style="font-family:var(--font-headline); font-size:80px; line-height:0.85; margin:0; color:black; text-transform:uppercase;" contenteditable>ACHTUNG<br>TERMIN</h1>
            </div>
            <div style="flex:1;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8'); background-color:#eee;"></div>
            </div>
            <div style="background:black; color:#ffed00; padding:15px; text-align:center; font-size:25px; font-weight:bold;">
                <span contenteditable>MITTWOCH, 15. APRIL</span>
            </div>
        </div>
    `,

    // 5. SIDEBAR LEFT (Balken Links statt Oben)
    evt20_5: `
        <div class="h-100 flex-row" style="background:white; display:flex;">
            <div style="width:30%; background:var(--gj-neon); border-right:5px solid var(--gj-dark); display:flex; align-items:center; justify-content:center;">
                <h1 style="font-family:var(--font-headline); font-size:80px; writing-mode:vertical-rl; transform:rotate(180deg); margin:0; color:var(--gj-dark);" contenteditable>EVENT</h1>
            </div>
            <div style="flex:1; display:flex; flex-direction:column;">
                <div style="flex:1;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f'); background-color:#eee;"></div>
                </div>
                <div style="padding:30px;">
                    <h2 style="font-size:40px; font-weight:bold; margin:0 0 10px 0;" contenteditable>THEMA</h2>
                    <p style="font-size:25px;" contenteditable>Kurze Beschreibung hier.</p>
                </div>
            </div>
        </div>
    `,

    // 6. THE BOX (Bild Hintergrund, weiße Box)
    evt20_6: `
        <div class="h-100 flex-col" style="position:relative; background:var(--gj-dark);">
            <div class="g-img-bg user-image-target" style="position:absolute; inset:0; width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1543269865-cbf427effbad'); opacity:0.6;"></div>
            <div style="position:relative; z-index:2; margin:auto; background:white; padding:40px; width:80%; border:5px solid var(--gj-neon); box-shadow:20px 20px 0 var(--gj-dark);">
                <div style="background:var(--gj-neon); color:var(--gj-dark); display:inline-block; padding:5px 15px; font-weight:bold; margin-bottom:20px;">NEU</div>
                <h1 style="font-family:var(--font-headline); font-size:60px; line-height:1; margin:0 0 20px 0;" contenteditable>JAHRES<br>PLANUNG</h1>
                <div style="font-size:25px; border-top:2px solid #ccc; padding-top:10px;" contenteditable>12.01. @ Büro</div>
            </div>
        </div>
    `,

    // 7. BEIGE VIBES (Sehr clean)
    evt20_7: `
        <div class="h-100 flex-col" style="background:#f4f4e8; padding:20px;">
            <div style="border:2px solid var(--gj-dark); height:100%; display:flex; flex-direction:column;">
                <div style="padding:30px; border-bottom:2px solid var(--gj-dark);">
                    <h1 style="font-family:var(--font-headline); font-size:60px; margin:0; color:var(--gj-dark);" contenteditable>DISKUSSION</h1>
                </div>
                <div style="flex:1;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1517048676732-d65bc937f952'); filter:sepia(20%);"></div>
                </div>
                <div style="padding:20px; display:flex; gap:20px; font-weight:bold; font-size:25px;">
                    <span style="background:var(--gj-neon); padding:5px 10px;">DO</span>
                    <span contenteditable>19:00 UHR</span>
                </div>
            </div>
        </div>
    `,

    // 8. HEADER BOTTOM (Titel unten)
    evt20_8: `
        <div class="h-100 flex-col" style="background:white;">
            <div style="flex:1;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7');"></div>
            </div>
            <div style="background:var(--gj-neon); padding:40px; border-top:10px solid white;">
                <div style="font-size:25px; font-weight:bold; margin-bottom:10px;">KOMM VORBEI!</div>
                <h1 style="font-family:var(--font-headline); font-size:80px; line-height:0.9; margin:0; color:var(--gj-dark);" contenteditable>OFFENES<br>TREFFEN</h1>
            </div>
        </div>
    `,

    // 9. THE TICKET (Gestrichelte Linie)
    evt20_9: `
        <div class="h-100 flex-col" style="background:#a89cc8; padding:40px;">
            <div style="background:white; flex:1; border-radius:20px; overflow:hidden; display:flex; flex-direction:column;">
                <div style="padding:40px; background:var(--gj-dark); color:white;">
                    <h1 style="font-family:var(--font-headline); font-size:60px; margin:0;" contenteditable>EVENT TICKET</h1>
                </div>
                <div style="flex:1; border-bottom:4px dashed #ccc;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1459749411177-287ce3288b49');"></div>
                </div>
                <div style="padding:30px; display:flex; justify-content:space-between; align-items:center;">
                    <div style="font-size:40px; font-weight:bold; color:var(--gj-neon);" contenteditable>FREE</div>
                    <div style="text-align:right; font-size:25px;" contenteditable>Landstraße 12<br>Linz</div>
                </div>
            </div>
        </div>
    `,

    // 10. DIAGONAL SPLIT
    evt20_10: `
        <div class="h-100 flex-col" style="background:white; position:relative; overflow:hidden;">
            <div style="position:absolute; top:0; left:0; width:100%; height:60%; background:var(--gj-neon); clip-path: polygon(0 0, 100% 0, 100% 80%, 0 100%); z-index:1;">
                <div style="padding:40px;">
                    <h1 style="font-family:var(--font-headline); font-size:90px; color:var(--gj-dark); line-height:0.85;" contenteditable>SUPER<br>WICHTIG</h1>
                </div>
            </div>
            <div style="position:absolute; bottom:0; left:0; width:100%; height:50%; z-index:0;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4');"></div>
            </div>
        </div>
    `,

    // 11. BRUTALIST GRID (Kästchen)
    evt20_11: `
        <div class="h-100 flex-col" style="background:white; border:5px solid black;">
            <div style="display:grid; grid-template-columns: 1fr 1fr; height:100%;">
                <div style="border-right:5px solid black; border-bottom:5px solid black; background:var(--gj-neon); padding:20px; display:flex; align-items:center; justify-content:center;">
                    <h1 style="font-family:var(--font-headline); font-size:50px; text-align:center;" contenteditable>WHAT?</h1>
                </div>
                <div style="border-bottom:5px solid black; padding:20px; display:flex; align-items:center; justify-content:center;">
                    <span style="font-size:30px; font-weight:bold;" contenteditable>Plenum</span>
                </div>
                <div style="border-right:5px solid black; padding:20px; display:flex; align-items:center; justify-content:center;">
                    <span style="font-size:30px; font-weight:bold;" contenteditable>Freitag<br>18h</span>
                </div>
                <div style="background:var(--gj-dark); color:white; padding:20px; display:flex; align-items:center; justify-content:center;">
                    <h1 style="font-family:var(--font-headline); font-size:50px; text-align:center;" contenteditable>JOIN!</h1>
                </div>
                <div style="grid-column: 1 / 3; height:400px; border-top:5px solid black;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8');"></div>
                </div>
            </div>
        </div>
    `,

    // 12. CIRCLE DATE (Großer Kreis)
    evt20_12: `
        <div class="h-100 flex-col" style="background:#f4f4e8;">
            <div style="flex:1; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1544005313-94ddf0286df2');"></div>
                 
                 <div style="position:absolute; bottom:-50px; right:30px; width:200px; height:200px; background:var(--gj-neon); border-radius:50%; border:5px solid var(--gj-dark); display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
                    <div style="font-size:50px; font-weight:bold;">24</div>
                    <div style="font-size:30px;">OKT</div>
                 </div>
            </div>
            <div style="height:35%; background:white; padding:40px 40px 40px 20px;">
                <h1 style="font-family:var(--font-headline); font-size:60px; margin:0 0 10px 0; color:var(--gj-dark);" contenteditable>FEMINIST<br>BRUNCH</h1>
            </div>
        </div>
    `,

    // 13. TEXT OVERLAY CENTER
    evt20_13: `
        <div class="h-100 flex-col" style="position:relative;">
            <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1497366216548-37526070297c'); filter:brightness(50%);"></div>
            <div style="position:absolute; inset:0; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; padding:20px;">
                <div style="background:var(--gj-neon); color:black; padding:10px 30px; font-size:30px; font-weight:bold; margin-bottom:20px;">EINLADUNG</div>
                <h1 style="font-family:var(--font-headline); font-size:90px; line-height:0.9; color:white; text-shadow:0 0 20px black;" contenteditable>SOMMER<br>FEST</h1>
                <div style="margin-top:20px; color:white; font-size:30px;" contenteditable>Donaulände • 14:00 Uhr</div>
            </div>
        </div>
    `,

    // 14. THE NOTE (Zettel Optik)
    evt20_14: `
        <div class="h-100 flex-col" style="background:var(--gj-dark); padding:50px; justify-content:center; align-items:center;">
            <div style="background:#ffed00; padding:40px; width:90%; transform:rotate(-2deg); box-shadow:0 10px 30px rgba(0,0,0,0.5);">
                <div style="width:50px; height:50px; background:rgba(0,0,0,0.1); border-radius:50%; margin:0 auto 20px auto;"></div>
                <h1 style="font-family:var(--font-headline); font-size:70px; text-align:center; color:black; line-height:0.9;" contenteditable>NICHT<br>VERGESSEN!</h1>
                <p style="font-size:30px; text-align:center; margin-top:20px;" contenteditable>Plenum ist verschoben auf<br><strong>Mittwoch!</strong></p>
            </div>
        </div>
    `,

    // 15. TRICOLOR STRIPES (3 Streifen)
    evt20_15: `
        <div class="h-100 flex-col">
            <div style="height:33%; background:var(--gj-neon); padding:30px; display:flex; align-items:center;">
                <h1 style="font-family:var(--font-headline); font-size:80px; margin:0; color:var(--gj-dark);" contenteditable>AKTIONS</h1>
            </div>
            <div style="height:33%; background:var(--gj-dark); padding:30px; display:flex; align-items:center; justify-content:flex-end;">
                <h1 style="font-family:var(--font-headline); font-size:80px; margin:0; color:white;" contenteditable>PLANUNG</h1>
            </div>
            <div style="height:34%; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1517048676732-d65bc937f952');"></div>
            </div>
        </div>
    `,

    // 16. THE FRAME (Dicker Rand)
    evt20_16: `
        <div class="h-100 flex-col" style="background:#a89cc8; padding:30px;">
            <div style="background:white; height:100%; border:4px solid var(--gj-dark); display:flex; flex-direction:column;">
                <div style="flex:1; padding:20px;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f'); border:2px solid var(--gj-dark);"></div>
                </div>
                <div style="padding:0 30px 30px 30px;">
                    <h1 style="font-family:var(--font-headline); font-size:60px; margin:0; color:var(--gj-dark);" contenteditable>WORKSHOP</h1>
                    <div style="width:50px; height:5px; background:var(--gj-neon); margin:10px 0;"></div>
                    <p style="font-size:25px;" contenteditable>Komm und lern was neues.</p>
                </div>
            </div>
        </div>
    `,

    // 17. BIG NUMBER (Datum riesig)
    evt20_17: `
        <div class="h-100 flex-col" style="background:white; border-left:20px solid var(--gj-neon);">
            <div style="padding:40px;">
                <div style="font-family:var(--font-headline); font-size:180px; line-height:0.8; color:#eee; position:absolute; right:20px; top:20px; z-index:0;">03</div>
                <div style="position:relative; z-index:1;">
                    <h1 style="font-family:var(--font-headline); font-size:70px; color:var(--gj-dark); margin:0;" contenteditable>TAG DER<br>JUGEND</h1>
                    <div style="font-size:30px; background:var(--gj-dark); color:white; display:inline-block; padding:5px 15px; margin-top:10px;">03. AUGUST</div>
                </div>
            </div>
            <div style="flex:1; margin-top:20px;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1523240795612-9a054b0db644');"></div>
            </div>
        </div>
    `,

    // 18. CHECKERBOARD (Schachbrett 2x2)
    evt20_18: `
        <div class="h-100 flex-col" style="background:white;">
            <div style="height:50%; display:flex;">
                <div style="width:50%; background:var(--gj-neon); padding:20px; display:flex; align-items:center; justify-content:center;">
                    <h1 style="font-family:var(--font-headline); font-size:50px; text-align:center;" contenteditable>SAVE<br>THE<br>DATE</h1>
                </div>
                <div style="width:50%; position:relative;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1497366216548-37526070297c');"></div>
                </div>
            </div>
            <div style="height:50%; display:flex;">
                <div style="width:50%; background:var(--gj-dark); color:white; padding:20px; display:flex; align-items:center; justify-content:center; text-align:center; font-size:25px;" contenteditable>
                    Wir gehen auf die Straße!
                </div>
                <div style="width:50%; background:#f4f4e8; padding:20px; display:flex; flex-direction:column; justify-content:center; align-items:center;">
                    <div style="font-size:60px; font-weight:bold;">12.</div>
                    <div style="font-size:30px;">MAI</div>
                </div>
            </div>
        </div>
    `,

    // 19. THE FOLDER (Reiter oben)
    evt20_19: `
        <div class="h-100 flex-col" style="background:var(--gj-dark); padding:30px 20px 0 20px;">
            <div style="width:40%; height:40px; background:#f4f4e8; border-radius:20px 20px 0 0;"></div>
            <div style="flex:1; background:#f4f4e8; border-radius:0 20px 0 0; padding:40px; display:flex; flex-direction:column;">
                <h1 style="font-family:var(--font-headline); font-size:70px; margin:0 0 20px 0; color:var(--gj-dark);" contenteditable>INTERNES<br>TREFFEN</h1>
                <div style="flex:1; border:2px solid #ccc;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1552664730-d307ca884978');"></div>
                </div>
            </div>
        </div>
    `,

    // 20. CLEAN SPLIT (Bild 70%, Text 30%)
    evt20_20: `
        <div class="h-100 flex-col" style="background:white;">
            <div style="height:70%; position:relative;">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-image:url('https://images.unsplash.com/photo-1543362906-ac1b452601d8');"></div>
                 <div style="position:absolute; bottom:0; left:0; background:var(--gj-neon); padding:10px 20px; font-weight:bold; font-size:30px;">
                    NEUE KAMPAGNE
                 </div>
            </div>
            <div style="flex:1; padding:30px; display:flex; flex-direction:column; justify-content:center;">
                <h1 style="font-family:var(--font-headline); font-size:60px; margin:0; line-height:0.9;" contenteditable>START<br>SCHUSS</h1>
            </div>
        </div>
    `,

    // --- V42 BOOK CLUB (Cover Focus) ---

    // 1. THE HERO (Buch im Fokus)
    bookHero: `
        <div class="tpl-bk-1 h-100 flex-col" style="background:#f4f4e8; padding:40px; display:flex; flex-direction:column; align-items:center; justify-content:center;">
            
            <div style="font-family:var(--font-headline); font-size:30px; letter-spacing:2px; color:var(--gj-dark); margin-bottom:30px; border-bottom:2px solid var(--gj-neon); padding-bottom:5px;" contenteditable>
                BUCH DES MONATS
            </div>

            <div style="width:400px; height:600px; position:relative; box-shadow:10px 10px 30px rgba(0,0,0,0.3); transform:rotate(-2deg);">
                 <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-color:#ddd; background-image:url('https://images.unsplash.com/photo-1544947950-fa07a98d237f'); background-size:cover;"></div>
                 <div style="position:absolute; top:0; left:0; width:10px; height:100%; background:linear-gradient(to right, rgba(255,255,255,0.4), transparent);"></div>
            </div>

            <h1 style="font-family:var(--font-headline); font-size:50px; margin:40px 0 10px 0; color:var(--gj-dark); text-align:center;" contenteditable>
                TITEL DES BUCHES
            </h1>
            <p style="font-size:25px; color:#666;" contenteditable>
                von Autor*in Name
            </p>
        </div>
    `,

    // 2. THE MEETING (Einladung)
    bookMeet: `
        <div class="tpl-bk-2 h-100 flex-col" style="background:var(--gj-dark); display:flex; flex-direction:row;">
            
            <div style="width:45%; background:#222; display:flex; align-items:center; justify-content:center; position:relative; overflow:hidden;">
                <div style="position:absolute; width:500px; height:500px; background:var(--gj-neon); border-radius:50%; opacity:0.1;"></div>
                
                <div style="width:320px; height:480px; position:relative; box-shadow:0 20px 40px rgba(0,0,0,0.5); z-index:2;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-color:#555; background-image:url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73'); background-size:cover;"></div>
                </div>
            </div>

            <div style="flex:1; padding:40px; display:flex; flex-direction:column; justify-content:center; color:white;">
                <div style="background:var(--gj-neon); color:var(--gj-dark); display:inline-block; padding:5px 15px; font-weight:bold; align-self:flex-start; margin-bottom:20px;">
                    LESEKREIS
                </div>
                
                <h1 style="font-family:var(--font-headline); font-size:60px; line-height:1; margin:0 0 30px 0;" contenteditable>
                    WIR LESEN<br>GEMEINSAM.
                </h1>

                <div style="margin-top:auto; font-size:28px; line-height:1.6;">
                    <div style="border-bottom:1px solid #555; padding-bottom:10px; margin-bottom:10px;">
                        📅 <span contenteditable>Dienstag, 12.10.</span>
                    </div>
                    <div style="border-bottom:1px solid #555; padding-bottom:10px; margin-bottom:10px;">
                        ⏰ <span contenteditable>18:00 Uhr</span>
                    </div>
                    <div>
                        📍 <span contenteditable>Grünes Haus Linz</span>
                    </div>
                </div>
            </div>
        </div>
    `,

    // 3. THE REVIEW (Bewertung)
    bookReview: `
        <div class="tpl-bk-3 h-100 flex-col" style="background:white; padding:40px;">
            
            <div style="display:flex; gap:40px; height:100%;">
                <div style="width:40%; display:flex; align-items:center;">
                    <div style="width:100%; aspect-ratio:2/3; position:relative; box-shadow:10px 10px 0 var(--gj-neon); border:2px solid var(--gj-dark);">
                         <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-color:#eee; background-image:url('https://images.unsplash.com/photo-1543002588-bfa74002ed7e'); background-size:cover;"></div>
                    </div>
                </div>

                <div style="flex:1; display:flex; flex-direction:column; justify-content:center;">
                    <div style="font-size:40px; color:#ffed00; margin-bottom:10px; text-shadow:1px 1px 0 black;">
                        ⭐️⭐️⭐️⭐️⭐️
                    </div>
                    <h1 style="font-family:var(--font-headline); font-size:50px; line-height:1; margin:0 0 20px 0; color:var(--gj-dark);" contenteditable>
                        "EIN ABSOLUTES<br>MUSS FÜR ALLE."
                    </h1>
                    <p style="font-size:25px; color:#555; line-height:1.4;" contenteditable>
                        Dieses Buch erklärt komplexe Zusammenhänge einfach und verständlich. Große Empfehlung!
                    </p>
                    <div style="margin-top:30px; font-weight:bold; color:var(--gj-neon); background:var(--gj-dark); padding:10px; display:inline-block; text-align:center;">
                        REZENSION
                    </div>
                </div>
            </div>
        </div>
    `,

    // 4. THEORY (Politisch)
    bookTheory: `
        <div class="tpl-bk-4 h-100 flex-col" style="background:var(--gj-neon); padding:30px; border:10px solid var(--gj-dark);">
            
            <div style="position:absolute; top:40px; right:40px; border:4px solid var(--gj-dark); padding:10px; font-weight:900; font-size:30px; transform:rotate(15deg); color:var(--gj-dark); z-index:10;">
                MUST READ
            </div>

            <div style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center;">
                <h1 style="font-family:var(--font-headline); font-size:90px; margin:0 0 20px 0; color:var(--gj-dark); text-align:center; line-height:0.8;" contenteditable>
                    READ<br>THEORY.
                </h1>
                
                <div style="width:350px; height:520px; position:relative; border:4px solid var(--gj-dark); background:white;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-color:#fff; background-image:url('https://images.unsplash.com/photo-1512820790803-83ca734da794'); background-size:cover;"></div>
                </div>
            </div>

            <div style="text-align:center; margin-top:20px; font-weight:bold; font-size:25px;">
                BILDUNG IST EINE WAFFE.
            </div>
        </div>
    `,

    // 5. COZY (Gemütlich)
    bookCozy: `
        <div class="tpl-bk-5 h-100 flex-col" style="background:#e6e2d3; padding:40px; position:relative;">
            <div style="position:absolute; top:-50px; left:-50px; width:200px; height:200px; border:10px solid rgba(87, 59, 43, 0.1); border-radius:50%;"></div>
            <div style="position:absolute; top:-50px; left:-50px; width:180px; height:180px; border:5px solid rgba(87, 59, 43, 0.05); border-radius:50%;"></div>

            <div style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center;">
                
                <div style="font-family:'Times New Roman', serif; font-style:italic; font-size:35px; color:#555; margin-bottom:30px;">
                    Sunday Reading Club
                </div>

                <div style="width:380px; height:570px; position:relative; box-shadow:0 15px 30px rgba(0,0,0,0.15); border-radius:5px; overflow:hidden;">
                     <div class="g-img-bg user-image-target" style="width:100%; height:100%; background-color:#fff; background-image:url('https://images.unsplash.com/photo-1541963463532-d68292c34b19'); background-size:cover;"></div>
                </div>

                <div style="margin-top:40px; text-align:center;">
                    <h2 style="font-family:var(--font-headline); font-size:40px; margin:0; color:var(--gj-dark);" contenteditable>NÄCHSTES TREFFEN</h2>
                    <p style="font-size:25px; color:#777;" contenteditable>Sonntag, 10:00 Uhr @ Cafe Traxlmayr</p>
                </div>
            </div>
        </div>
    `,
};