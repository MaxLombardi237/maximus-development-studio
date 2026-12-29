const railShots={
  "v11_campo2": {
    "src": "assets/v11/campo2.webp",
    "it": "Campagna lombarda al tramonto",
    "en": "Lombardy countryside at sunset"
  },
  "v11_centrale": {
    "src": "assets/v11/centrale.webp",
    "it": "Milano Centrale · Le arcate",
    "en": "Milano Centrale · The arches"
  },
  "v11_gente_centrale": {
    "src": "assets/v11/gente_centrale.webp",
    "it": "Milano Centrale · Passeggeri in banchina",
    "en": "Milano Centrale · Passengers on the platform"
  },
  "v11_centrale_cab": {
    "src": "assets/v11/centrale_cab.webp",
    "it": "Milano Centrale · Vista dal convoglio",
    "en": "Milano Centrale · Train view"
  },
  "v11_treno": {
    "src": "assets/v11/treno.webp",
    "it": "Convoglio FM MAXIMUS",
    "en": "FM MAXIMUS train"
  },
  "v11_incrocio": {
    "src": "assets/v11/incrocio.webp",
    "it": "Incrocio con un treno NPC",
    "en": "Passing an NPC train"
  },
  "v11_folla": {
    "src": "assets/v11/folla.webp",
    "it": "Passeggeri in stazione",
    "en": "Passengers at the station"
  },
  "v11_lodi": {
    "src": "assets/v11/lodi.webp",
    "it": "Lodi · Binari nella foschia",
    "en": "Lodi · Tracks in the mist"
  },
  "v11_campo1": {
    "src": "assets/v11/campo1.webp",
    "it": "Tra i campi nella foschia",
    "en": "Farmland in the mist"
  },
  "v11_adda": {
    "src": "assets/v11/adda.webp",
    "it": "Il ponte sull’Adda",
    "en": "Bridge over the Adda"
  },
  "v11_pl2": {
    "src": "assets/v11/pl2.webp",
    "it": "Passaggio a livello",
    "en": "Level crossing"
  },
  "v11_gall2": {
    "src": "assets/v11/gall2.webp",
    "it": "In galleria",
    "en": "Inside the tunnel"
  },
  "v11_incrocio_cab": {
    "src": "assets/v11/incrocio_cab.webp",
    "it": "Cabina e HUD FM MAXIMUS",
    "en": "Cab and FM MAXIMUS HUD"
  },
  "v11_notte": {"src": "assets/v11/notte.webp", "it": "Banchina di notte", "en": "Platform at night"},
  "v11_pioggia": {"src": "assets/v11/pioggia.webp", "it": "Pioggia in stazione", "en": "Rain at the station"},
  "v11_cabina": {"src": "assets/v11/cabina.webp", "it": "Verso Lodi di notte", "en": "Approaching Lodi at night"}
};
const railCopy=[
  [
    "MAXIMUS TRAIN SIMULATOR ITALIA è un ambizioso progetto indipendente dedicato alla simulazione ferroviaria italiana, sviluppato da MAXLOMAX237 DEVELOPMENT STUDIO.",
    "L'obiettivo è ricostruire il territorio italiano in scala geografica 1:1, utilizzando dati geografici reali, infrastrutture ferroviarie, stazioni, città, campagne, montagne e corsi d'acqua.",
    "La prima grande area di sviluppo è la Lombardia, con particolare attenzione alla rete ferroviaria di Milano e ai collegamenti regionali.",
    "Il progetto nasce per offrire un'esperienza ferroviaria immersiva, nella quale il giocatore possa esplorare liberamente il territorio oppure condurre servizi ferroviari basati sugli orari ufficiali.",
    "Il mondo di gioco è progettato per essere dinamico, con traffico ferroviario, passeggeri, traffico stradale, condizioni meteorologiche variabili e un ciclo completo giorno/notte.",
    "Il simulatore utilizza Godot Engine 4 e una libreria di modelli tridimensionali originali realizzati con Blender.",
    "MAXIMUS TRAIN SIMULATOR ITALIA è attualmente in fase di sviluppo attivo. Le immagini pubblicate mostrano direttamente il simulatore e rappresentano lo stato effettivo del progetto.",
    "Questo è soltanto l'inizio di un viaggio attraverso le ferrovie italiane."
  ],
  [
    "MAXIMUS TRAIN SIMULATOR ITALIA is an ambitious independent railway simulation project developed by MAXLOMAX237 DEVELOPMENT STUDIO.",
    "Its goal is to recreate Italy at a real-world 1:1 geographical scale, using authentic geographical data, railway infrastructure, stations, cities, countryside, mountains and waterways.",
    "The first major development area is Lombardy, with particular attention to Milan's railway network and regional connections.",
    "The project aims to deliver an immersive railway experience, allowing players to freely explore the world or operate railway services based on official timetables.",
    "The simulation is designed around a dynamic world featuring railway traffic, passengers, road traffic, changing weather conditions and a complete day-night cycle.",
    "The simulator is powered by Godot Engine 4 and supported by an original 3D asset library created with Blender.",
    "MAXIMUS TRAIN SIMULATOR ITALIA is currently under active development. All published screenshots are captured directly from the simulator and represent the actual state of the project.",
    "This is only the beginning of a journey through the Italian railway network."
  ]
];
const railFeatures=[
  "Geografia 1:1 e rilievi da dati reali|1:1 geography and elevation from real data",
  "Rete italiana · tratta Milano Centrale–Cremona|Italian network · Milano Centrale–Cremona route",
  "Stazioni e infrastrutture reali|Real stations and infrastructure",
  "Paesaggi agricoli lombardi|Lombardy farmland",
  "Ponti, viadotti e gallerie|Bridges, viaducts and tunnels",
  "FREE ROAM · guida libera|FREE ROAM · free driving",
  "FM MAXIMUS RAILWAY SERVICE MANAGER",
  "Traffico ferroviario NPC|NPC rail traffic",
  "Passeggeri e passaggi a livello|Passengers and level crossings",
  "HUD originale FM MAXIMUS|Original FM MAXIMUS HUD",
  "Convogli bidirezionali|Bidirectional trains",
  "Libreria di asset originali MAXIMUS|Original MAXIMUS asset library",
  "Estensione della rete ferroviaria italiana|Extending the Italian rail network",
  "Servizi basati sugli orari ufficiali|Services based on official timetables",
  "Traffico stradale dinamico|Dynamic road traffic",
  "Personale ferroviario|Railway staff",
  "Ciclo completo giorno/notte|Full day-night cycle",
  "Meteo dinamico|Dynamic weather",
  "Supporto multimonitor|Multi-monitor support",
  "Architettura modulare per future espansioni|Modular architecture for future expansion"
];

function renderRail(){
  const en=lang==='en', paragraphs=railCopy[+en];
  const keys=Object.keys(railShots);
  const list=rows=>'<ul>'+rows.map(row=>'<li>'+(row.split('|')[+en]||row)+'</li>').join('')+'</ul>';
  const rail=document.getElementById('train-simulator-italia');
  const expanded=rail.querySelector('details')?.open;
  rail.innerHTML=`
    <div class="eyebrow"><span class="line"></span>World Premiere · V11</div>
    <h2>MAXIMUS TRAIN SIMULATOR <span class="red">ITALIA</span></h2>
    <div class="rail-meta"><strong>Real Geography. Real Railways. Real Timetables.</strong><span class="status work">WORK IN PROGRESS — ALPHA DEVELOPMENT</span></div>
    <div class="rail-cover">${galleryButton(keys[0])}</div>
    <div class="rail-story"><p>${paragraphs[0]}</p><p>${paragraphs[1]}</p>
    <details ${expanded?'open':''}><summary>${en?'Explore the project':'Scopri il progetto'}</summary>
    ${paragraphs.slice(2).map(p=>'<p>'+p+'</p>').join('')}</details></div>
    <div class="rail-cols">
    <div><h3>${en?'Present in the V11 alpha':'Già presenti nella V11 alpha'}</h3>${list(railFeatures.slice(0,12))}</div>
    <div><h3>${en?'In development or planned':'In sviluppo o previste'}</h3>${list(railFeatures.slice(12))}</div>
    </div>
    <h3>${en?'From the simulator':'Dal simulatore'} · V11</h3>
    <div class="gallery-grid">${keys.slice(1).map(galleryButton).join('')}</div>
    <p class="rail-meta"><strong>Developed by MAXLOMAX237 DEVELOPMENT STUDIO</strong><span>Godot Engine 4 · Blender</span></p>`;
}
