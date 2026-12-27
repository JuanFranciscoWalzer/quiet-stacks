/* Quiet Stacks oscuro, libros todos del mismo tamaño.
   Solo dificultad Difícil: 20 salas, 1500 libros, sin números
   en los espacios, sin categoría en la info, sin progreso en
   el mapa ni en la guía. Arranca mostrando todo el lugar.
   El botón Más reúne mapa, guía, colección y logros.
   Cada categoría tiene su barra de progreso que se va
   cargando al poner libros en su categoría correcta.
   Lo no desbloqueado se ve más oscuro y se puede filtrar
   para mostrar solo lo desbloqueado.
   Coleccionables mejorados: brillo, borde por rareza, borla,
   dorso con información, favoritos y filtro por rareza.
   Música: 4 temas que rotan con el botón; al apagar se
   corta de una.
   Celular: arrastrar con el dedo (el libro se levanta para
   que el dedo no lo tape), pellizcar para zoom, doble toque
   para ir a la estantería.
   App (PWA): se puede instalar y anda sin internet.
   Al completar la fila de un tipo se desbloquea su información
   y se gana su marcapáginas coleccionable. */
const SS=2;
const BOOK_W=26,BOOK_H=42;
const SLOT_W=26,SLOT_H=42;
const UNIT_W=28;
const LABEL_H=22;
const ROW_H=[68,68,112,68];
const INNER_W=15*UNIT_W;
const INNER_H=ROW_H.reduce((a,b)=>a+b,0);
const SHELF_W=INNER_W+12,SHELF_H=INNER_H+26;
const COLS=4,GAP_X=190,GAP_Y=170,MARGIN=110;
const TYPE_LETTERS=["A","B","C","D","E","F","G","H","I"];
const EMOJI_FONT='"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
const TEMPLATE=[
  [0, 0, 5, 1, 5 ],
  [5, 0, 8, 1, 8 ],
  [0, 1, 10,1, 10],
  [10,1, 3, 1, 3 ],
  [0, 2, 13,1, 26],
  [0, 3, 13,1, 13],
  [13,0, 2, 2, 4 ],
  [13,2, 2, 1, 4 ],
  [13,3, 2, 1, 2 ],
];
const CATS=[
"OLD ARCHIVES|#8a7355|Pergaminos,Crónicas,Sellos,Memorias,Cartas,Registros,Diarios,Actas,Testamentos|📜,📖,🔖,💭,✉️,📂,📓,📰,📄",
"BOTANICAL FOLIOS|#43a047|Hierbas,Flores,Raíces,Árboles,Hongos,Semillas,Helechos,Suculentas,Enredaderas|🍀,🌷,🌰,🌳,🍄,🌱,🌾,🌵,🍃",
"CELESTIAL RECORDS|#3f51b5|Estrellas,Lunas,Cometas,Órbitas,Eclipses,Constelaciones,Meteoros,Planetas,Asteroides|⭐,🌙,☄️,💫,🌑,🔯,🌠,🌎,🌕",
"EASTERN RECORDS|#c94f3a|Templos,Ríos,Dragones del Este,Bambúes,Torres,Monzones,Santuarios,Faroles,Kimonos|⛩️,🏞️,🐲,🎋,🗼,🌧️,🏯,🏮,👘",
"ARCANE STUDIES|#8e24aa|Grimorios,Hechizos,Runas,Pociones,Varitas,Cristales,Calderos,Amuletos,Encantamientos|🔮,🌟,🔣,🍶,✒️,💎,🍲,🎐,✨",
"HISTORY & MYTH|#c98a2e|Reyes,Guerras,Mitos,Imperios,Héroes,Leyendas,Batallas,Dinastías,Conquistas|👑,⚔️,🔱,🏛️,🏅,📚,💥,🏺,🚩",
"NATURAL PHILOSOPHY|#43a57c|Elementos,Tierra,Agua,Fuego,Viento,Éter,Volcanes,Tormentas,Praderas|🌀,🌍,💧,🔥,💨,🌫️,🌋,⛈️,🌼",
"VOYAGER CHRONICLES|#00a0b0|Mapas,Mares,Islas,Puertos,Brújulas,Travesías,Barcos,Tesoros,Rutas|🗺️,🚢,🏝️,⚓,🌐,🎒,⛵,💰,🛣️",
"WEST ALCOVE|#d09a3e|Ocaso,Vientos del Oeste,Oro,Desiertos,Cañones,Poniente,Vaqueros,Saloons,Trenes|🌇,🌬️,💵,🏜️,⛰️,🌆,🤠,🍺,🚂",
"ASTRAL CHARTS|#4a5fc0|Sueños,Zodíaco,Noches,Auroras Boreales,Nebulosas,Galaxias,Telescopios,Horóscopos,Astros|💤,♓,🌃,🎇,☁️,🌌,🔭,♈,🔆",
"LUMINARA TALES|#d4af37|Hadas,Faros,Luces,Bosques,Canciones,Auroras,Luciérnagas,Linternas,Velas|👼,🚨,💡,🌲,🎵,🌈,🐞,🔦,🕯️",
"EAST ALCOVE|#b05a96|Amanecer,Puertas,Soles,Jardines,Cerezos,Albas,Rosas,Mariposas,Abejas|🌄,🚪,☀️,🌺,🍒,🌅,🌹,🦋,🐝",
"FORGOTTEN REALMS|#7e57c2|Ruinas,Dragones,Coronas,Tumbas,Reinos,Maldiciones,Mazmorras,Cofres,Fantasmas|🏚️,🐉,👸,⚰️,🏰,☠️,🕳️,📦,👻",
"CLOCKWORK LORE|#c62828|Engranajes,Relojes,Vapor,Autómatas,Llaves,Mecanismos,Tuercas,Palancas,Calderas|⚙️,🕰️,♨️,🤖,🗝️,🔩,🔧,🕹️,🏭",
"MOON TOWER|#5c76b8|Fases,Mareas,Lobos,Plata,Insomnios,Eclipses Lunares,Búhos,Murciélagos,Medianoche|🌗,🌊,🐺,🥈,😴,🌚,🦉,🦇,🕛",
"SUN TOWER|#e08a30|Rayos,Sombras del Sol,Mediodías,Girasoles,Veranos,Siestas,Días,Tardes,Calores|⚡,⛱️,🕐,🌻,🏖️,🛏️,📅,🌥️,🌡️",
"OCEAN DEPTHS|#0277bd|Corales,Peces,Perlas,Abismos,Medusas,Ballenas,Tiburones,Cangrejos,Pulpos|🐚,🐠,⚪,🦑,🎈,🐋,🦈,🦀,🐙",
"DESERT SANDS|#d4a94e|Dunas,Oasis,Camellos,Mirajismos,Escorpiones,Caravanas,Pirámides,Esfinges,Momias|🐪,🌴,🐫,👁️,🦂,🐎,🔺,🦁,⚱️",
"FROZEN NORTH|#5e93b8|Hielos,Auroras del Norte,Osos,Trineos,Iglúes,Ventiscas,Nieve,Pingüinos,Renos|❄️,🎆,🐻,🏂,🏠,🌨️,⛄,🐧,🦌",
"JUNGLE SECRETS|#26a65b|Lianas,Tucanes,Templos Perdidos,Orquídeas,Jaguares,Cascadas,Monos,Serpientes,Ranas|🌿,🐦,🗿,🌸,🐆,💦,🐒,🐍,🐸",
];
const SHADES=[1,.8,.62,1.2,.9,1.35,.72,1.1,.55];
function shade(hex,f){
  const n=parseInt(hex.slice(1),16);
  const c=v=>Math.max(0,Math.min(255,Math.round(v*f)));
  return `rgb(${c(n>>16)},${c(n>>8&255)},${c(n&255)})`;
}
function seeded(seed){
  let s=seed%2147483647;if(s<=0)s+=2147483646;
  return()=>{s=(s*16807)%2147483647;return s/2147483647;};
}
const shuffle=a=>a.sort(()=>Math.random()-.5);
function seededShuffle(a,rnd){
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(rnd()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

/* ===== INFORMACIÓN DESBLOQUEABLE Y COLECCIÓN ===== */
let unlocked=new Set();
let favorites=new Set();
let achievements=new Set();
let onlyUnlocked=false;
let collRarity='todas';
const unlockKey=(cat,type)=>cat+'|'+type;
const isUnlocked=(cat,type)=>unlocked.has(unlockKey(cat,type));
function rarityOf(count){
  if(count>=26)return['Legendario','legendario'];
  if(count>=13)return['Raro','raro'];
  if(count>=8)return['Poco común','poco'];
  return['Común','comun'];
}
const LORE=[
 (t,c,n)=>`La colección completa de ${t} reúne ${n} tomos de ${c}. Dicen que quien los lee en orden escucha, muy bajito, el ruido de la sala donde fueron escritos.`,
 (t,c,n)=>`Estos ${n} volúmenes de ${t} tardaron generaciones en juntarse. El último llegó envuelto en tela, sin remitente, una noche de lluvia.`,
 (t,c,n)=>`En ${c}, los ${t} son los libros que más se prestan y menos vuelven. Por eso la fila completa, los ${n}, vale tanto.`,
 (t,c,n)=>`Cada tomo de ${t} guarda una nota al margen de un lector distinto. Leyendo los ${n} en fila se arma una conversación de cien años.`,
 (t,c,n)=>`Los ${t} huelen a papel viejo y a algo más, imposible de nombrar. El bibliotecario jura que ese olor cambia según el tomo.`,
 (t,c,n)=>`Nadie sabe quién encuadernó los ${n} tomos de ${t}, pero todos tienen la misma puntada escondida en la última página.`,
 (t,c,n)=>`De los ${t} se dice que el tomo del medio nunca es el mismo dos veces. Con los ${n} en su lugar, por fin se queda quieto.`,
 (t,c,n)=>`La fila de ${t} es la favorita de los que se quedan hasta tarde en ${c}. A cierta hora, los lomos brillan apenas.`,
 (t,c,n)=>`Estos ${n} libros de ${t} sobrevivieron a una mudanza, dos inundaciones y un gato. Merecen su fila perfecta.`,
 (t,c,n)=>`Quien completa los ${t} descubre que las primeras letras de cada capítulo forman una frase. Nadie la repite en voz alta.`,
 (t,c,n)=>`Los ${t} llegaron a ${c} en cajas sin rotular. Ordenarlos llevó años; hoy, con los ${n} juntos, la sala se siente en paz.`,
 (t,c,n)=>`Hay quien asegura que los ${t} se leen mejor de noche, con la biblioteca vacía. Los ${n} tomos, eso sí, siempre en orden.`,
];
function loreOf(shelf,type){
  const [typeName,count]=shelf.types[type];
  const i=(shelf.index*9+type)%LORE.length;
  return LORE[i](typeName.toLowerCase(),shelf.name,count);
}
function updateCollCount(){
  document.getElementById('collCount').textContent=
    '🔖 '+unlocked.size+'/'+(SHELVES.length*9);
}
function unlockType(shelf,type){
  const key=unlockKey(shelf.id,type);
  if(unlocked.has(key))return false;
  unlocked.add(key);
  updateCollCount();
  return true;
}

/* ===== LOGROS ===== */
const ACHIEVEMENTS=[
 ['p1','📖','Primer libro','Poné tu primer libro en su lugar exacto.',s=>s.perfect>=1],
 ['p10','📚','Agarrando ritmo','10 libros en su lugar exacto.',s=>s.perfect>=10],
 ['p50','🗂️','Ordenando en serio','50 libros en su lugar exacto.',s=>s.perfect>=50],
 ['p100','🏅','Centenario','100 libros en su lugar exacto.',s=>s.perfect>=100],
 ['p250','🎖️','Bibliotecario','250 libros en su lugar exacto.',s=>s.perfect>=250],
 ['p500','🏆','Maestro de salas','500 libros en su lugar exacto.',s=>s.perfect>=500],
 ['p1000','👑','Leyenda viva','1000 libros en su lugar exacto.',s=>s.perfect>=1000],
 ['p1500','🌟','Todo en su lugar','Los 1500 libros perfectos.',s=>s.perfect>=1500],
 ['s5','🔥','Racha x5','5 libros perfectos seguidos sin errar.',s=>s.streak>=5],
 ['s10','⚡','Racha x10','10 libros perfectos seguidos sin errar.',s=>s.streak>=10],
 ['s20','💥','Imparable','20 libros perfectos seguidos sin errar.',s=>s.streak>=20],
 ['u1','🔖','Primer marcapáginas','Completá tu primera fila.',s=>s.unlocked>=1],
 ['u10','🎀','Coleccionista','10 marcapáginas desbloqueados.',s=>s.unlocked>=10],
 ['u50','💎','Vitrina llena','50 marcapáginas desbloqueados.',s=>s.unlocked>=50],
 ['u100','✨','Cien tesoros','100 marcapáginas desbloqueados.',s=>s.unlocked>=100],
 ['u180','🌈','Colección completa','Los 180 marcapáginas.',s=>s.unlocked>=180],
 ['c1','🏰','Primera sala','Completá una categoría entera.',s=>s.categories>=1],
 ['c5','🗺️','Cinco salas','Completá 5 categorías enteras.',s=>s.categories>=5],
 ['c20','🎉','La biblioteca entera','Completá las 20 categorías.',s=>s.categories>=20],
];
function completedCategories(){
  return SHELVES.filter(shelf=>
    books.every(b=>b.cat!==shelf.id||isPerfect(b))).length;
}
function checkAchievements(silent){
  const state={perfect:perfect,streak:streak,
    unlocked:unlocked.size,categories:completedCategories()};
  ACHIEVEMENTS.forEach(([id,icon,name,desc,test])=>{
    if(!achievements.has(id)&&test(state)){
      achievements.add(id);
      if(!silent){
        setTimeout(()=>{
          showBanner('🏆 Logro: '+name);
          fanfare(false);
        },700);
        saveGame();
      }
    }
  });
}

/* ===== ESTADO ===== */
let SHELVES=[],W=0,H=0,TOTAL=0;
let books=[],slots=[],counts={},perfect=0,selected=null;
let catProgress={},catShown={};
let camX=0,camY=0,scale=1,dirty=true,flashShelf=null,startedAt=null;
let dragged=null,overSlot=null,pan=null,start=null;
let streak=0;
let particles=[],pops=[],floaters=[],flashComps=[];
let dust=[];
const canvas=document.getElementById('game'),g=canvas.getContext('2d');
const view=document.getElementById('view');
const guideEl=document.getElementById('guide');
const bannerEl=document.getElementById('banner');
const requestDraw=()=>{dirty=true;};
const bg=document.createElement('canvas');
const bgx=bg.getContext('2d');
const labelLayer=document.createElement('canvas');
const lgx=labelLayer.getContext('2d');
const shelfById=id=>SHELVES.find(s=>s.id===id);

/* ===== PROGRESO POR CATEGORÍA ===== */
function updateCategoryProgress(){
  const before={...catProgress};
  SHELVES.forEach(shelf=>{
    const inCat=books.filter(b=>b.cat===shelf.id&&b.slot&&b.slot.cat===shelf.id).length;
    catProgress[shelf.id]=inCat/shelf.total;
    if(catShown[shelf.id]===undefined)catShown[shelf.id]=catProgress[shelf.id];
    const prev=before[shelf.id]||0,now=catProgress[shelf.id];
    [0.25,0.5,0.75].forEach(mark=>{
      if(prev<mark&&now>=mark){
        showBanner(shelf.name+': '+Math.round(mark*100)+'% de la categoría');
        const r=shelf.rect;
        burst(r.x+r.w/2,r.y+r.h+16,26,[shelf.color,'#eee'],3,3.6);
        note(784,0,.6,.1);note(1046,.12,.7,.1);
      }
    });
  });
  drawLabels();
  requestDraw();
}

/* ===== MAPA (dentro de Más) ===== */
const mapCanvas=document.getElementById('minimap');
const mg=mapCanvas.getContext('2d');
const mapLabel=document.getElementById('mapLabel');
const MAP_W=260;
let MAP_H=260,mapHover=null;
function sizeMinimap(){
  MAP_H=Math.round(MAP_W*H/W);
  mapCanvas.width=MAP_W*SS;mapCanvas.height=MAP_H*SS;
  mapCanvas.style.width=MAP_W+'px';mapCanvas.style.height=MAP_H+'px';
}
function drawMinimap(){
  const k=MAP_W/W;
  mg.setTransform(SS,0,0,SS,0,0);
  mg.fillStyle='#141311';mg.fillRect(0,0,MAP_W,MAP_H);
  SHELVES.forEach(shelf=>{
    const r=shelf.rect;
    const x=r.x*k,y=r.y*k,w=r.w*k,h=r.h*k;
    mg.fillStyle=shade(shelf.color,.55);
    mg.fillRect(x,y,w,h);
    mg.fillStyle='rgba(255,255,255,.85)';
    mg.fillRect(x,y+h-3,w*(catProgress[shelf.id]||0),3);
    if(shelf===mapHover){
      mg.strokeStyle='#fff';mg.lineWidth=1.4;
      mg.strokeRect(x,y,w,h);
    }
  });
  mg.strokeStyle='#fff';mg.lineWidth=1.6;
  mg.strokeRect(-camX/scale*k,-camY/scale*k,
    view.clientWidth/scale*k,view.clientHeight/scale*k);
  if(mapHover){
    mapLabel.textContent=mapHover.name+' · '+
      Math.round((catProgress[mapHover.id]||0)*100)+'%';
  }else{
    const cx=(view.clientWidth/2-camX)/scale;
    const cy=(view.clientHeight/2-camY)/scale;
    let best=null,bestD=1e18;
    SHELVES.forEach(shelf=>{
      const dx=cx-(shelf.rect.x+shelf.rect.w/2);
      const dy=cy-(shelf.rect.y+shelf.rect.h/2);
      const d=dx*dx+dy*dy;
      if(d<bestD){bestD=d;best=shelf;}
    });
    mapLabel.textContent='Estás en: '+best.name;
  }
}
function mapPoint(e){
  const r=mapCanvas.getBoundingClientRect();
  return{x:(e.clientX-r.left)/r.width*W,
         y:(e.clientY-r.top)/r.height*H};
}
function shelfAtMap(p){
  return SHELVES.find(s=>{
    const r=s.rect;
    return p.x>r.x-40&&p.x<r.x+r.w+40&&p.y>r.y-40&&p.y<r.y+r.h+40;
  })||null;
}
mapCanvas.addEventListener('pointermove',e=>{
  mapHover=shelfAtMap(mapPoint(e));
  drawMinimap();
});
mapCanvas.addEventListener('pointerleave',()=>{
  mapHover=null;drawMinimap();
});
mapCanvas.addEventListener('click',e=>{
  const shelf=shelfAtMap(mapPoint(e));
  if(shelf){
    guideEl.classList.add('hidden');
    goRoom(shelf.index);
  }
});

/* ===== MUNDO ===== */
function buildWorld(){
  SHELVES=CATS.map((line,i)=>{
    const [name,color,types,icons]=line.split('|');
    const names=types.split(',');
    const rnd=seeded(4242+i*97);
    const cellOfType=seededShuffle([0,1,2,3,4,5,6,7,8],rnd);
    const col=i%COLS,row=Math.floor(i/COLS);
    return {
      id:'cat'+i,index:i,name:name,color:color,
      types:names.map((t,j)=>[t,TEMPLATE[cellOfType[j]][4]]),
      cellOfType:cellOfType,
      mirror:(i%2===1),
      icons:icons.split(','),
      total:75,
      rect:{x:MARGIN+col*(SHELF_W+GAP_X),
            y:MARGIN+row*(SHELF_H+GAP_Y),
            w:SHELF_W,h:SHELF_H},
      comps:[]
    };
  });
  const rows=Math.ceil(SHELVES.length/COLS);
  W=MARGIN*2+COLS*SHELF_W+(COLS-1)*GAP_X;
  H=MARGIN*2+rows*SHELF_H+(rows-1)*GAP_Y;
  TOTAL=SHELVES.reduce((a,s)=>a+s.total,0);
  document.getElementById('total').textContent=TOTAL;
  bg.width=W*SS;bg.height=H*SS;
  labelLayer.width=W*SS;labelLayer.height=H*SS;
  catProgress={};catShown={};
  dust=Array.from({length:130},()=>({
    x:Math.random()*W,y:Math.random()*H,
    r:.8+Math.random()*1.8,ph:Math.random()*Math.PI*2,
    sp:.12+Math.random()*.3
  }));
  sizeMinimap();
  updateCollCount();
}

/* ===== ESPACIOS ===== */
function buildSlots(){
  slots=[];counts={};
  const rowY=[0];
  for(let i=0;i<ROW_H.length;i++)rowY.push(rowY[i]+ROW_H[i]);
  SHELVES.forEach(shelf=>{
    const r=shelf.rect;
    counts[shelf.id]=0;
    const innerX=r.x+6,innerY=r.y+20;
    shelf.comps=shelf.types.map((_,t)=>{
      const c=TEMPLATE[shelf.cellOfType[t]];
      const col=shelf.mirror?15-c[0]-c[2]:c[0];
      let h=0;
      for(let k=0;k<c[3];k++)h+=ROW_H[c[1]+k];
      return {x:innerX+col*UNIT_W,y:innerY+rowY[c[1]],
              w:c[2]*UNIT_W,h:h,cols:c[2]};
    });
    shelf.types.forEach(([typeName,count],t)=>{
      const c=shelf.comps[t];
      for(let n=1;n<=count;n++){
        const col=(n-1)%c.cols,row=Math.floor((n-1)/c.cols);
        slots.push({cat:shelf.id,type:t,num:n,
          x:c.x+1+col*UNIT_W,
          y:c.y+LABEL_H+2+row*(SLOT_H+2),
          w:SLOT_W,h:SLOT_H,book:null});
      }
    });
  });
}
function overShelf(x,y){
  return SHELVES.some(s=>{const r=s.rect;
    return x+28>r.x&&x+6<r.x+r.w&&y+28>r.y&&y+22<r.y+r.h;});
}
function pilePositions(){
  const pts=[];
  for(let y=46;y<H-30;y+=47){
    for(let x=36;x<W-20;x+=33){
      if(overShelf(x-17,y-25))continue;
      const onLabel=SHELVES.some(s=>
        x>s.rect.x-10&&x<s.rect.x+s.rect.w+10&&
        y>s.rect.y-34&&y<s.rect.y+6);
      if(onLabel)continue;
      pts.push({x:x+(Math.random()*8-4),y:y+(Math.random()*8-4)});
    }
  }
  return shuffle(pts);
}
let piles=[];
function scatter(b){
  const p=piles.length?piles[Math.floor(Math.random()*piles.length)]
                     :{x:W/2,y:H/2};
  b.x=p.x;b.y=p.y;
  b.rot=(Math.random()*20-10)*Math.PI/180;
}
function placeAllInPiles(){
  piles=pilePositions();
  books.forEach((b,i)=>{
    const p=piles[i%piles.length];
    b.x=p.x;b.y=p.y;
    b.rot=(Math.random()*20-10)*Math.PI/180;
  });
}
function bringFront(b){
  const i=books.indexOf(b);
  if(i>=0){books.splice(i,1);books.push(b);}
}

/* ===== GUARDADO ===== */
const SAVE_KEY='quietStacksSave_dificil';
let saveTimer=null;
function saveData(){
  return JSON.stringify({
    startedAt:startedAt,
    unlocked:[...unlocked],
    favorites:[...favorites],
    achievements:[...achievements],
    books:books.map(b=>[b.cat,b.type,b.num,
      Math.round(b.x),Math.round(b.y),+b.rot.toFixed(2),
      b.slot?slots.indexOf(b.slot):-1])
  });
}
function saveGame(){
  clearTimeout(saveTimer);
  saveTimer=setTimeout(()=>{
    try{
      localStorage.setItem(SAVE_KEY,saveData());
      const el=document.getElementById('saved');
      el.textContent='guardado ✓';
      setTimeout(()=>el.textContent='guardado',1500);
    }catch(e){}
  },300);
}
function loadSave(){
  const keys=[SAVE_KEY,'quietStacksSave_normal',
              'quietStacksSave_experto','quietStacksSave_facil'];
  for(const key of keys){
    try{
      const save=JSON.parse(localStorage.getItem(key));
      if(save&&save.books&&save.books.length===1500)return save;
    }catch(e){}
  }
  return null;
}

/* ===== SPRITE ===== */
function makeSprite(b){
  const shelf=shelfById(b.cat);
  const w=BOOK_W,h=BOOK_H;
  const c=document.createElement('canvas');
  c.width=w*SS;c.height=h*SS;
  const x=c.getContext('2d');x.scale(SS,SS);
  x.fillStyle=shade(shelf.color,SHADES[b.type]*(0.92+(b.num%4)*0.05));
  x.beginPath();x.roundRect(0,0,w,h,2);x.fill();
  const s=5+(b.num%4)*2;
  x.save();x.beginPath();x.roundRect(0,0,w,h,2);x.clip();
  const pat=b.type%6;
  if(pat===0){x.fillStyle='rgba(255,255,255,.18)';
    for(let i=4;i<w;i+=s+3)x.fillRect(i,0,2,h);}
  else if(pat===1){x.fillStyle='rgba(0,0,0,.25)';
    for(let i=0;i<h;i+=s+5)x.fillRect(0,i,w,3);}
  else if(pat===2){x.strokeStyle='rgba(255,255,255,.16)';x.lineWidth=3;
    for(let i=-h;i<h;i+=s+4){
      x.beginPath();x.moveTo(0,i);x.lineTo(w,i+w);x.stroke();
      x.beginPath();x.moveTo(w,i);x.lineTo(0,i+w);x.stroke();}}
  else if(pat===3){x.fillStyle='rgba(255,255,255,.3)';const gap=7+(b.num%3)*3;
    for(let i=5;i<w;i+=gap)for(let j=4;j<h;j+=gap){
      x.beginPath();x.arc(i,j,1.6,0,Math.PI*2);x.fill();}}
  else if(pat===4){x.strokeStyle='rgba(0,0,0,.22)';x.lineWidth=4;
    for(let i=-h;i<h;i+=s+6){x.beginPath();x.moveTo(0,i);x.lineTo(w,i+w);x.stroke();}}
  else{x.fillStyle='rgba(255,255,255,.22)';x.fillRect(w*.62,0,w*.2,h);}
  x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,0,3,h);
  x.fillStyle='rgba(255,255,255,.25)';x.fillRect(3,0,1,h);
  x.restore();
  x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=1;
  x.beginPath();x.roundRect(.5,.5,w-1,h-1,2);x.stroke();
  x.textAlign='center';x.textBaseline='middle';
  x.font='14px '+EMOJI_FONT;
  x.fillText(shelf.icons[b.type],w/2+1,h/2-9);
  x.font='bold 11px sans-serif';
  const tw=x.measureText(String(b.num)).width+7;
  x.fillStyle='rgba(0,0,0,.5)';
  x.beginPath();x.roundRect(w/2+1-tw/2,h/2+3,tw,14,4);x.fill();
  x.fillStyle='#fff';
  x.fillText(String(b.num),w/2+1,h/2+10);
  b.sprite=c;b.sw=w;b.sh=h;
}

/* ===== FONDO ===== */
function drawStatic(){
  const x=bgx;
  x.setTransform(SS,0,0,SS,0,0);
  x.fillStyle='#141311';x.fillRect(0,0,W,H);
  SHELVES.forEach(shelf=>{
    const r=shelf.rect;
    x.fillStyle='rgba(255,255,255,.025)';
    x.beginPath();
    x.roundRect(r.x-GAP_X/2+14,r.y-GAP_Y/2+14,
      r.w+GAP_X-28,r.h+GAP_Y-28,18);
    x.fill();
  });
  SHELVES.forEach(shelf=>{
    const r=shelf.rect;
    x.fillStyle='#211f1c';
    x.beginPath();x.roundRect(r.x,r.y,r.w,r.h,6);x.fill();
    x.strokeStyle=(flashShelf===shelf.id)?'#7ee787':'#57534a';
    x.lineWidth=(flashShelf===shelf.id)?3:2;
    x.beginPath();x.roundRect(r.x,r.y,r.w,r.h,6);x.stroke();
    x.fillStyle=shelf.color;
    x.beginPath();x.roundRect(r.x,r.y,r.w,7,[6,6,0,0]);x.fill();
    shelf.comps.forEach(c=>{
      x.fillStyle=shade(shelf.color,.22);
      x.fillRect(c.x,c.y,c.w,c.h);
      x.strokeStyle='rgba(255,255,255,.16)';x.lineWidth=1.5;
      x.strokeRect(c.x,c.y,c.w,c.h);
    });
  });
  slots.forEach(s=>{
    if(s.book){
      x.drawImage(s.book.sprite,s.x,s.y,s.w,s.h);
    }else{
      x.fillStyle='rgba(255,255,255,.07)';
      x.beginPath();x.roundRect(s.x,s.y,s.w,s.h,2);x.fill();
      x.strokeStyle='rgba(255,255,255,.2)';x.lineWidth=1;
      x.beginPath();x.roundRect(s.x,s.y,s.w,s.h,2);x.stroke();
    }
  });
  drawLabels();
  requestDraw();
}
function drawLabels(){
  const x=lgx;
  x.setTransform(SS,0,0,SS,0,0);
  x.clearRect(0,0,W,H);
  SHELVES.forEach(shelf=>{
    shelf.types.forEach(([typeName],t)=>{
      const c=shelf.comps[t];if(!c)return;
      const text=shelf.icons[t]+' '+typeName;
      x.font='11px '+EMOJI_FONT;
      const tw=Math.min(x.measureText(text).width,c.w-14);
      x.fillStyle='rgba(0,0,0,.55)';
      x.beginPath();x.roundRect(c.x+3,c.y+3,tw+10,16,8);x.fill();
      x.fillStyle='#eee';x.textAlign='left';x.textBaseline='middle';
      x.fillText(text,c.x+8,c.y+11,Math.max(10,c.w-14));
    });
  });
  SHELVES.forEach(shelf=>{
    const r=shelf.rect;
    x.font='bold 16px sans-serif';
    x.fillStyle='#f2efe8';x.textAlign='left';x.textBaseline='bottom';
    x.fillText(shelf.name,r.x+2,r.y-7);
    const nameW=x.measureText(shelf.name).width;
    x.font='12px sans-serif';x.fillStyle='#999';
    x.fillText('  '+(counts[shelf.id]||0)+'/'+shelf.total,r.x+2+nameW,r.y-8);
    const shown=catShown[shelf.id]||0;
    const barY=r.y+r.h+10,barH=10;
    x.fillStyle='rgba(0,0,0,.6)';
    x.beginPath();x.roundRect(r.x-2,barY-2,r.w+4,barH+4,7);x.fill();
    x.fillStyle='#2c2a26';
    x.beginPath();x.roundRect(r.x,barY,r.w,barH,5);x.fill();
    if(shown>0){
      const grad=x.createLinearGradient(r.x,0,r.x+r.w,0);
      grad.addColorStop(0,shade(shelf.color,.75));
      grad.addColorStop(1,shade(shelf.color,1.45));
      x.fillStyle=grad;
      x.beginPath();
      x.roundRect(r.x,barY,Math.max(barH,r.w*shown),barH,5);
      x.fill();
      x.fillStyle='rgba(255,255,255,.35)';
      x.beginPath();
      x.roundRect(r.x,barY,Math.max(barH,r.w*shown),barH/2,[5,5,0,0]);
      x.fill();
    }
    [0.25,0.5,0.75].forEach(mark=>{
      x.fillStyle='rgba(255,255,255,.35)';
      x.fillRect(r.x+r.w*mark-1,barY+1,2,barH-2);
    });
    x.font='bold 12px sans-serif';
    x.fillStyle=shown>=1?'#7ee787':'#ddd';
    x.textAlign='center';x.textBaseline='middle';
    x.fillText(Math.round(shown*100)+'%',r.x+r.w/2,barY+barH/2+.5);
  });
}

/* ===== EFECTOS ===== */
function burst(cx,cy,n,colors,speed,size){
  for(let i=0;i<n;i++){
    const a=Math.random()*Math.PI*2,v=(.4+Math.random())*speed;
    particles.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.2,
      life:1,decay:.014+Math.random()*.02,
      color:colors[Math.floor(Math.random()*colors.length)],
      size:size*(.6+Math.random()*.9),rot:Math.random()*Math.PI,
      vr:(Math.random()-.5)*.3,rect:Math.random()>.5});
  }
}
function celebrateSlot(b,slot){
  const cx=slot.x+slot.w/2,cy=slot.y+slot.h/2;
  pops.push({book:b,slot:slot,t0:performance.now()});
  burst(cx,cy,10,[shelfById(b.cat).color,'#ccc'],2.2,2.8);
  if(streak>=3)
    floaters.push({x:cx,y:slot.y-6,t0:performance.now(),text:'x'+streak});
}
function celebrateSection(shelf,type,newUnlock){
  const c=shelf.comps[type];
  flashComps.push({comp:c,t0:performance.now()});
  for(let i=0;i<4;i++)
    burst(c.x+c.w*(.15+.7*Math.random()),c.y+c.h*.4,18,
      [shelf.color,'#eee','#999'],3.2,4);
  showBanner(newUnlock
    ?'🔖 Marcapáginas obtenido: '+shelf.types[type][0]
    :'Sección completa: '+shelf.types[type][0]);
  fanfare(false);
}
function celebrateCategory(shelf){
  const r=shelf.rect;
  flashComps.push({comp:r,t0:performance.now()});
  for(let i=0;i<10;i++)
    burst(r.x+r.w*Math.random(),r.y+r.h*Math.random(),22,
      [shelf.color,'#eee','#999'],4,4.5);
  showBanner('Categoría completa: '+shelf.name);
  fanfare(true);
}
let bannerTimer=null;
function showBanner(text){
  bannerEl.textContent=text;
  bannerEl.classList.remove('hidden');
  bannerEl.style.animation='none';
  void bannerEl.offsetWidth;
  bannerEl.style.animation='';
  clearTimeout(bannerTimer);
  bannerTimer=setTimeout(()=>bannerEl.classList.add('hidden'),3200);
}

/* ===== DIBUJO ===== */
function resize(){
  const dpr=Math.min(window.devicePixelRatio||1,2);
  canvas.width=Math.max(1,view.clientWidth)*dpr;
  canvas.height=Math.max(1,view.clientHeight)*dpr;
  g.setTransform(dpr,0,0,dpr,0,0);
  requestDraw();
}
function drawEffects(now){
  flashComps=flashComps.filter(f=>now-f.t0<1400);
  flashComps.forEach(f=>{
    const k=1-(now-f.t0)/1400;
    g.fillStyle='rgba(126,231,135,'+(.16*k)+')';
    g.fillRect(f.comp.x,f.comp.y,f.comp.w,f.comp.h);
    g.strokeStyle='rgba(126,231,135,'+k+')';g.lineWidth=2.5;
    g.strokeRect(f.comp.x,f.comp.y,f.comp.w,f.comp.h);
  });
  pops=pops.filter(p=>now-p.t0<420);
  pops.forEach(p=>{
    const k=(now-p.t0)/420;
    const s=1+Math.sin(k*Math.PI)*.38*(1-k*.4);
    const cx=p.slot.x+p.slot.w/2,cy=p.slot.y+p.slot.h/2;
    g.save();g.translate(cx,cy);g.scale(s,s);
    g.drawImage(p.book.sprite,-p.slot.w/2,-p.slot.h/2,p.slot.w,p.slot.h);
    g.restore();
    g.strokeStyle='rgba(238,238,238,'+(.7*(1-k))+')';g.lineWidth=2;
    g.beginPath();g.arc(cx,cy,14+k*44,0,Math.PI*2);g.stroke();
  });
  particles=particles.filter(p=>p.life>0);
  particles.forEach(p=>{
    p.x+=p.vx;p.y+=p.vy;p.vy+=.07;p.vx*=.985;p.rot+=p.vr;p.life-=p.decay;
    g.save();g.translate(p.x,p.y);g.rotate(p.rot);
    g.globalAlpha=Math.max(0,p.life);
    g.fillStyle=p.color;
    if(p.rect)g.fillRect(-p.size/2,-p.size/4,p.size,p.size/2);
    else{g.beginPath();g.arc(0,0,p.size/2,0,Math.PI*2);g.fill();}
    g.restore();
  });
  g.globalAlpha=1;
  floaters=floaters.filter(f=>now-f.t0<900);
  floaters.forEach(f=>{
    const k=(now-f.t0)/900;
    g.globalAlpha=1-k;
    g.font='bold 16px sans-serif';
    g.textAlign='center';g.textBaseline='middle';
    g.fillStyle='#eee';
    g.fillText(f.text,f.x,f.y-k*38);
  });
  g.globalAlpha=1;
}
function draw(){
  g.fillStyle='#141311';g.fillRect(0,0,view.clientWidth,view.clientHeight);
  g.save();g.translate(Math.round(camX),Math.round(camY));g.scale(scale,scale);
  g.drawImage(bg,0,0,W,H);
  if(overSlot){g.fillStyle='rgba(255,255,255,.18)';
    g.fillRect(overSlot.x,overSlot.y,overSlot.w,overSlot.h);}
  const vx=-camX/scale-60,vy=-camY/scale-60;
  const vw=view.clientWidth/scale+120,vh=view.clientHeight/scale+120;
  for(const b of books){
    if(b.slot)continue;
    if(b.x<vx||b.x>vx+vw||b.y<vy||b.y>vy+vh)continue;
    g.save();g.translate(b.x,b.y);g.rotate(b.rot);
    g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=4;g.shadowOffsetY=2;
    g.drawImage(b.sprite,-b.sw/2,-b.sh/2,b.sw,b.sh);
    g.shadowBlur=0;g.shadowOffsetY=0;
    if(b===selected){
      g.strokeStyle='#fff';g.lineWidth=2;
      g.strokeRect(-b.sw/2-1,-b.sh/2-1,b.sw+2,b.sh+2);
    }
    g.restore();
  }
  g.drawImage(labelLayer,0,0,W,H);
  const now=performance.now();
  g.fillStyle='rgba(255,240,200,.5)';
  dust.forEach(d=>{
    if(d.x<vx||d.x>vx+vw||d.y<vy||d.y>vy+vh)return;
    const dx=d.x+Math.sin(now*.0004*d.sp+d.ph)*14;
    const dy=d.y+Math.cos(now*.0003*d.sp+d.ph)*10-((now*.008*d.sp)%40);
    g.globalAlpha=.12+.14*Math.abs(Math.sin(now*.001+d.ph));
    g.beginPath();g.arc(dx,dy,d.r,0,Math.PI*2);g.fill();
  });
  g.globalAlpha=1;
  drawEffects(now);
  g.restore();
}
let lastDustDraw=0;
function loop(now){
  let animating=particles.length||pops.length||floaters.length||flashComps.length;
  let progressMoving=false;
  SHELVES.forEach(shelf=>{
    const target=catProgress[shelf.id]||0;
    const shown=catShown[shelf.id]||0;
    if(Math.abs(target-shown)>.0005){
      catShown[shelf.id]=shown+(target-shown)*.09;
      progressMoving=true;
    }else if(shown!==target){
      catShown[shelf.id]=target;
      progressMoving=true;
    }
  });
  if(progressMoving)drawLabels();
  if(now-lastDustDraw>90){lastDustDraw=now;dirty=true;}
  if(dirty||animating||progressMoving){
    dirty=false;
    try{draw();}
    catch(err){
      g.fillStyle='#300';g.fillRect(0,0,view.clientWidth,60);
      g.fillStyle='#fff';g.font='14px sans-serif';g.textAlign='left';
      g.fillText('Error: '+err.message,10,30);
    }
  }
  requestAnimationFrame(loop);
}

/* ===== SONIDOS ===== */
let actx=null;
function audio(){
  actx=actx||new (window.AudioContext||window.webkitAudioContext)();
  if(actx.state==='suspended')actx.resume();
  return actx;
}
function note(f,t,d,vol,type){
  const a=audio(),o=a.createOscillator(),gn=a.createGain(),s=a.currentTime+t;
  o.type=type||'sine';o.frequency.value=f;
  gn.gain.setValueAtTime(0,s);
  gn.gain.linearRampToValueAtTime(vol||.12,s+.015);
  gn.gain.exponentialRampToValueAtTime(.001,s+d);
  o.connect(gn);gn.connect(a.destination);o.start(s);o.stop(s+d+.05);
}
function thunk(){
  const a=audio(),o=a.createOscillator(),gn=a.createGain(),t=a.currentTime;
  o.type='sine';
  o.frequency.setValueAtTime(180,t);
  o.frequency.exponentialRampToValueAtTime(70,t+.09);
  gn.gain.setValueAtTime(.16,t);
  gn.gain.exponentialRampToValueAtTime(.001,t+.12);
  o.connect(gn);gn.connect(a.destination);o.start(t);o.stop(t+.14);
}
const SCALE_NOTES=[523.25,587.33,659.25,783.99,880,1046.5,1174.7,1318.5,1568,1760];
function soundPerfect(){
  thunk();
  const f=SCALE_NOTES[Math.min(streak-1,SCALE_NOTES.length-1)];
  note(f,0,.55,.13);
  note(f*2,.03,.4,.05);
  note(f*1.5,.07,.45,.06);
}
const soundGood=()=>{thunk();note(659,0,.4,.09);note(880,.1,.5,.09);};
function fanfare(big){
  const seq=big?[523,659,784,1046,784,1046,1318]:[523,659,784,1046];
  seq.forEach((f,i)=>{note(f,i*.11,.8,.13);note(f/2,i*.11,.8,.05,'triangle');});
  if(big)note(1568,seq.length*.11,1.4,.12);
}

/* ===== MÚSICA: 4 TEMAS ===== */
const TRACKS=[
 {name:'Calma',tempo:7000,padDur:9,wave:'triangle',filter:900,drops:3,
  chords:[[220,261.63,329.63,440],[174.61,220,261.63,349.23],
          [196,261.63,329.63,392],[196,246.94,293.66,392]],
  melody:[440,523.25,587.33,659.25,783.99,880]},
 {name:'Bosque',tempo:5600,padDur:7.5,wave:'sine',filter:1400,drops:5,
  chords:[[293.66,369.99,440,587.33],[246.94,293.66,369.99,493.88],
          [261.63,329.63,392,523.25],[220,277.18,329.63,440]],
  melody:[587.33,739.99,880,987.77,1174.66,880]},
 {name:'Noche',tempo:8500,padDur:11,wave:'sine',filter:650,drops:2,
  chords:[[164.81,196,246.94,329.63],[146.83,174.61,220,293.66],
          [130.81,164.81,196,261.63],[146.83,185,220,293.66]],
  melody:[329.63,392,493.88,587.33,659.25]},
 {name:'Biblioteca',tempo:6200,padDur:8,wave:'triangle',filter:1100,drops:4,
  chords:[[261.63,329.63,392,523.25],[220,261.63,329.63,440],
          [174.61,220,261.63,349.23],[196,246.94,293.66,392]],
  melody:[523.25,659.25,783.99,659.25,587.33,783.99,1046.5]},
];
let musicMode=0,musicTimer=null,musicGain=null,chordIndex=0;
let musicTimeouts=[];
const musicOn=()=>musicMode>0;
const track=()=>TRACKS[musicMode-1];
function padNote(f,dur){
  const a=audio(),o=a.createOscillator(),o2=a.createOscillator(),gn=a.createGain();
  const filter=a.createBiquadFilter();
  filter.type='lowpass';filter.frequency.value=track().filter;
  o.type='sine';o.frequency.value=f;
  o2.type=track().wave;o2.frequency.value=f*2;
  const t=a.currentTime;
  gn.gain.setValueAtTime(0,t);
  gn.gain.linearRampToValueAtTime(.045,t+dur*.35);
  gn.gain.linearRampToValueAtTime(0,t+dur);
  const g2=a.createGain();g2.gain.value=.25;
  o.connect(filter);o2.connect(g2);g2.connect(filter);
  filter.connect(gn);gn.connect(musicGain);
  o.start(t);o2.start(t);o.stop(t+dur+.1);o2.stop(t+dur+.1);
}
function pluck(f){
  const a=audio(),o=a.createOscillator(),gn=a.createGain(),t=a.currentTime;
  o.type='sine';o.frequency.value=f;
  gn.gain.setValueAtTime(0,t);
  gn.gain.linearRampToValueAtTime(.05,t+.02);
  gn.gain.exponentialRampToValueAtTime(.001,t+2.8);
  o.connect(gn);gn.connect(musicGain);
  const delay=a.createDelay();delay.delayTime.value=.45;
  const fb=a.createGain();fb.gain.value=.35;
  const wet=a.createGain();wet.gain.value=.4;
  gn.connect(delay);delay.connect(fb);fb.connect(delay);
  delay.connect(wet);wet.connect(musicGain);
  o.start(t);o.stop(t+3);
}
function playChord(){
  if(!musicOn())return;
  const tr=track();
  const chord=tr.chords[chordIndex%tr.chords.length];chordIndex++;
  chord.forEach(f=>padNote(f,tr.padDur));
  const drops=1+Math.floor(Math.random()*tr.drops);
  for(let i=0;i<drops;i++){
    const id=setTimeout(()=>{
      if(musicOn())pluck(tr.melody[Math.floor(Math.random()*tr.melody.length)]);
    },700+Math.random()*(tr.tempo-1200));
    musicTimeouts.push(id);
  }
  musicTimer=setTimeout(playChord,tr.tempo);
}
function stopMusicNow(){
  clearTimeout(musicTimer);
  musicTimeouts.forEach(clearTimeout);
  musicTimeouts=[];
  if(musicGain){
    const a=audio();
    musicGain.gain.cancelScheduledValues(a.currentTime);
    musicGain.gain.setValueAtTime(0,a.currentTime);
    musicGain.disconnect();
    musicGain=null;
  }
}
document.getElementById('musicBtn').onclick=function(){
  stopMusicNow();
  musicMode=(musicMode+1)%(TRACKS.length+1);
  chordIndex=0;
  this.classList.toggle('on',musicOn());
  this.textContent=musicOn()?'♪ '+track().name:'Música';
  if(musicOn()){
    const a=audio();
    musicGain=a.createGain();
    musicGain.gain.value=.9;
    musicGain.connect(a.destination);
    playChord();
  }
};

/* ===== CÁMARA ===== */
function fitRect(x,y,w,h){
  scale=Math.min(view.clientWidth/w,view.clientHeight/h);
  camX=view.clientWidth/2-(x+w/2)*scale;
  camY=view.clientHeight/2-(y+h/2)*scale;
  requestDraw();
}
function goRoom(i){
  const r=SHELVES[i].rect;
  fitRect(r.x-GAP_X/2,r.y-GAP_Y/2-16,r.w+GAP_X,r.h+GAP_Y+16);
}
function resetCamera(){fitRect(0,0,W,H);}
function minScale(){
  return Math.min(view.clientWidth/W,view.clientHeight/H)*.92;
}
function zoomAt(mx,my,factor){
  const old=scale;
  scale=Math.max(minScale(),Math.min(4,scale*factor));
  camX=mx-(mx-camX)*scale/old;camY=my-(my-camY)*scale/old;requestDraw();
}
canvas.addEventListener('wheel',e=>{
  e.preventDefault();
  const r=canvas.getBoundingClientRect();
  zoomAt(e.clientX-r.left,e.clientY-r.top,e.deltaY<0?1.12:.89);
},{passive:false});
document.getElementById('zoomIn').onclick=()=>zoomAt(view.clientWidth/2,view.clientHeight/2,1.25);
document.getElementById('zoomOut').onclick=()=>zoomAt(view.clientWidth/2,view.clientHeight/2,.8);
const toWorld=(x,y)=>{const r=canvas.getBoundingClientRect();
  return{x:(x-r.left-camX)/scale,y:(y-r.top-camY)/scale};};

/* ===== INTERACCIÓN (mouse y dedo) ===== */
function bookAt(p){
  for(let i=books.length-1;i>=0;i--){
    const b=books[i];
    if(b.slot)continue;
    const dx=p.x-b.x,dy=p.y-b.y,cos=Math.cos(-b.rot),sin=Math.sin(-b.rot);
    if(Math.abs(dx*cos-dy*sin)<=b.sw/2&&Math.abs(dx*sin+dy*cos)<=b.sh/2)return b;
  }
  for(const s of slots)
    if(s.book&&p.x>s.x&&p.x<s.x+s.w&&p.y>s.y&&p.y<s.y+s.h)return s.book;
  return null;
}
const slotAt=p=>slots.find(s=>!s.book&&p.x>s.x&&p.x<s.x+s.w&&p.y>s.y&&p.y<s.y+s.h)||null;
const isPerfect=b=>!!b.slot&&b.slot.cat===b.cat&&b.slot.type===b.type&&b.slot.num===b.num;

function deselect(){
  selected=null;
  document.getElementById('info').classList.add('hidden');
  requestDraw();
}
function showInfo(b){
  selected=b;
  const cat=shelfById(b.cat);
  document.getElementById('iName').textContent=
    cat.icons[b.type]+' '+cat.types[b.type][0];
  document.getElementById('iNum').textContent=
    'Tipo '+TYPE_LETTERS[b.type]+' · Número: '+b.num+' de '+cat.types[b.type][1];
  document.getElementById('iCat').textContent='';
  const loreEl=document.getElementById('iLore');
  if(isUnlocked(b.cat,b.type)){
    loreEl.textContent=loreOf(cat,b.type);
    loreEl.classList.remove('locked');
  }else{
    loreEl.textContent='🔒 Información bloqueada. Completá la fila de '+
      cat.types[b.type][0]+' para desbloquearla y ganar su marcapáginas.';
    loreEl.classList.add('locked');
  }
  document.getElementById('info').classList.remove('hidden');
  requestDraw();
}
function updateScore(){
  document.getElementById('score').textContent=perfect;
  const pct=Math.round(perfect/TOTAL*100);
  document.getElementById('pct').textContent=pct+'%';
  document.getElementById('progressFill').style.width=pct+'%';
  if(perfect===TOTAL){
    const days=startedAt?Math.max(1,Math.round((Date.now()-startedAt)/86400000)):1;
    document.getElementById('winText').textContent=
      'Los '+TOTAL+' libros, cada uno en su lugar exacto, y los '+
      unlocked.size+' marcapáginas en tu colección. Te llevó '+
      (days===1?'un día':days+' días')+'.';
    document.getElementById('win').classList.remove('hidden');
  }
}
function removeFromSlot(b){
  if(isPerfect(b))perfect--;
  counts[b.slot.cat]--;b.slot.book=null;b.slot=null;updateScore();
  updateCategoryProgress();
}
function placeInSlot(b,slot,withSound){
  b.slot=slot;slot.book=b;counts[slot.cat]++;
  const shelf=shelfById(b.cat);
  if(isPerfect(b)){
    perfect++;
    if(withSound){
      streak++;
      soundPerfect();
      celebrateSlot(b,slot);
      flashShelf=b.cat;
      const sectionDone=books.every(o=>
        o.cat!==b.cat||o.type!==b.type||isPerfect(o));
      const categoryDone=sectionDone&&books.every(o=>
        o.cat!==b.cat||isPerfect(o));
      if(sectionDone){
        const newUnlock=unlockType(shelf,b.type);
        if(categoryDone)setTimeout(()=>celebrateCategory(shelf),260);
        else setTimeout(()=>celebrateSection(shelf,b.type,newUnlock),260);
      }
    }
  }else if(withSound){
    streak=0;
    if(slot.cat===b.cat){soundGood();flashShelf=b.cat;}
    else thunk();
  }
  updateScore();drawStatic();updateCategoryProgress();
  if(withSound)checkAchievements(false);
  saveGame();
  if(withSound)setTimeout(()=>{flashShelf=null;drawStatic();},500);
}
function restoreDragged(){
  if(!dragged)return;
  const b=dragged;dragged=null;overSlot=null;
  if(start&&start.slot&&!start.slot.book)placeInSlot(b,start.slot,false);
  else if(start&&start.x!==undefined){b.x=start.x;b.y=start.y;b.rot=start.rot;}
  else scatter(b);
  requestDraw();
}
const pointers=new Map();
let pinch=null,downInfo=null,lastTap=null,dragLift=0;
canvas.addEventListener('contextmenu',e=>e.preventDefault());
canvas.addEventListener('pointerdown',e=>{
  e.preventDefault();
  if(canvas.setPointerCapture){
    try{canvas.setPointerCapture(e.pointerId);}catch(err){}
  }
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size===2){
    restoreDragged();
    pan=null;
    const pts=[...pointers.values()];
    pinch={
      dist:Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y),
      mid:{x:(pts[0].x+pts[1].x)/2,y:(pts[0].y+pts[1].y)/2},
      camX:camX,camY:camY,scale:scale
    };
    return;
  }
  if(pointers.size>2)return;
  const p=toWorld(e.clientX,e.clientY);
  const b=bookAt(p);
  downInfo={x:e.clientX,y:e.clientY,t:performance.now(),book:b};
  if(!b){deselect();pan={x:e.clientX-camX,y:e.clientY-camY};return;}
  dragged=b;showInfo(b);bringFront(b);
  start=b.slot?{slot:b.slot}:{x:b.x,y:b.y,rot:b.rot};
  if(b.slot){removeFromSlot(b);drawStatic();}
  dragLift=(e.pointerType==='touch')?64/scale:0;
  b.x=p.x;b.y=p.y-dragLift;b.rot=0;
  overSlot=slotAt({x:b.x,y:b.y});
  requestDraw();
});
canvas.addEventListener('pointermove',e=>{
  if(pointers.has(e.pointerId))
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pinch&&pointers.size>=2){
    const pts=[...pointers.values()];
    const dist=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);
    const mid={x:(pts[0].x+pts[1].x)/2,y:(pts[0].y+pts[1].y)/2};
    const r=canvas.getBoundingClientRect();
    const newScale=Math.max(minScale(),
      Math.min(4,pinch.scale*dist/Math.max(1,pinch.dist)));
    const worldX=(pinch.mid.x-r.left-pinch.camX)/pinch.scale;
    const worldY=(pinch.mid.y-r.top-pinch.camY)/pinch.scale;
    scale=newScale;
    camX=(mid.x-r.left)-worldX*scale;
    camY=(mid.y-r.top)-worldY*scale;
    requestDraw();
    return;
  }
  if(pan){camX=e.clientX-pan.x;camY=e.clientY-pan.y;requestDraw();return;}
  if(!dragged)return;
  const p=toWorld(e.clientX,e.clientY);
  dragged.x=p.x;dragged.y=p.y-dragLift;
  overSlot=slotAt({x:dragged.x,y:dragged.y});
  requestDraw();
});
function endPointer(e,cancelled){
  const wasPinching=!!pinch;
  pointers.delete(e.pointerId);
  if(pointers.size<2)pinch=null;
  if(wasPinching){pan=null;downInfo=null;return;}
  pan=null;
  if(cancelled){restoreDragged();downInfo=null;return;}
  const now=performance.now();
  const isTap=downInfo&&now-downInfo.t<350&&
    Math.hypot(e.clientX-downInfo.x,e.clientY-downInfo.y)<12;
  if(dragged){
    const b=dragged;dragged=null;
    const slot=slotAt({x:b.x,y:b.y});
    overSlot=null;
    if(isTap&&start&&start.slot&&!start.slot.book){
      placeInSlot(b,start.slot,false);
    }else if(isTap&&start&&start.x!==undefined){
      b.x=start.x;b.y=start.y;b.rot=start.rot;
    }else if(slot)placeInSlot(b,slot,true);
    else if(overShelf(b.x-17,b.y-25)){
      if(start&&start.slot&&!start.slot.book)placeInSlot(b,start.slot,false);
      else if(start&&start.x!==undefined){b.x=start.x;b.y=start.y;b.rot=start.rot;}
      else scatter(b);
    }else{
      b.rot=(Math.random()*16-8)*Math.PI/180;
    }
    saveGame();
    requestDraw();
  }
  if(isTap&&downInfo.book){
    if(lastTap&&lastTap.book===downInfo.book&&now-lastTap.t<400){
      goRoom(SHELVES.findIndex(s=>s.id===downInfo.book.cat));
      lastTap=null;
    }else{
      lastTap={book:downInfo.book,t:now};
    }
  }
  downInfo=null;
}
canvas.addEventListener('pointerup',e=>endPointer(e,false));
canvas.addEventListener('pointercancel',e=>endPointer(e,true));
canvas.addEventListener('dblclick',e=>{
  const b=bookAt(toWorld(e.clientX,e.clientY));
  if(b)goRoom(SHELVES.findIndex(s=>s.id===b.cat));
});

/* ===== MÁS: GUÍA, COLECCIÓN Y LOGROS ===== */
function patternCSS(type){
  const s=7;
  return [
    'repeating-linear-gradient(90deg,rgba(255,255,255,.18) 0 2px,transparent 2px '+(s+3)+'px)',
    'repeating-linear-gradient(0deg,rgba(0,0,0,.25) 0 3px,transparent 3px '+(s+5)+'px)',
    'repeating-linear-gradient(45deg,rgba(255,255,255,.16) 0 3px,transparent 3px '+(s+4)+'px)',
    'radial-gradient(circle,rgba(255,255,255,.3) 1.6px,transparent 1.7px)',
    'repeating-linear-gradient(45deg,rgba(0,0,0,.22) 0 4px,transparent 4px '+(s+6)+'px)',
    'linear-gradient(90deg,transparent 0 62%,rgba(255,255,255,.22) 62% 82%,transparent 82%)'
  ][type%6];
}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function visibleItems(shelf,filter){
  return shelf.types.map(([typeName,count],t)=>({typeName,count,t}))
    .filter(it=>
      (!onlyUnlocked||isUnlocked(shelf.id,it.t))&&
      (!filter||norm(it.typeName+' '+shelf.name).includes(filter)));
}
function buildGuide(filter){
  filter=norm(filter||'');
  const list=document.getElementById('guideList');
  list.innerHTML='';
  SHELVES.forEach(shelf=>{
    const items=visibleItems(shelf,filter);
    if(!items.length)return;
    const h=document.createElement('div');
    h.className='guideCat';
    h.textContent=shelf.name+' · '+shelf.total+' libros · '+
      Math.round((catProgress[shelf.id]||0)*100)+'%';
    list.appendChild(h);
    const grid=document.createElement('div');grid.className='guideGrid';
    items.forEach(({typeName,count,t})=>{
      const open=isUnlocked(shelf.id,t);
      const btn=document.createElement('button');
      btn.className='guideItem'+(open?'':' locked');
      btn.innerHTML=
        '<span class="guideBook" style="background-color:'+
          shade(shelf.color,open?SHADES[t]:SHADES[t]*.35)+
        ';background-image:'+patternCSS(t)+'">'+shelf.icons[t]+'</span>'+
        '<span><span class="guideName">'+typeName+'</span>'+
        '<div class="guideMeta">Tipo '+TYPE_LETTERS[t]+' · del 1 al '+count+'</div>'+
        (open
          ?'<div class="guideLore">'+loreOf(shelf,t)+'</div>'
          :'<div class="guideLore locked">🔒 Información bloqueada: completá su fila.</div>')+
        '</span>';
      btn.onclick=()=>{
        guideEl.classList.add('hidden');
        goRoom(shelf.index);
      };
      grid.appendChild(btn);
    });
    list.appendChild(grid);
  });
  if(!list.children.length)
    list.innerHTML='<p class="emptyMsg">'+
      (onlyUnlocked?'Todavía no desbloqueaste nada acá.':'No hay ningún libro con ese nombre.')+
      '</p>';
}
function buildCollection(filter){
  filter=norm(filter||'');
  const list=document.getElementById('collList');
  list.innerHTML='';
  const head=document.createElement('div');
  head.id='collHead';
  head.textContent='🔖 Marcapáginas: '+unlocked.size+' de '+(SHELVES.length*9)+
    ' · ⭐ Favoritos: '+favorites.size+
    '. Tocá uno desbloqueado para darlo vuelta.';
  list.appendChild(head);
  const filters=document.createElement('div');
  filters.id='rarityFilters';
  [['todas','Todas'],['comun','Común'],['poco','Poco común'],
   ['raro','Raro'],['legendario','Legendario'],['favoritos','⭐ Favoritos']]
  .forEach(([value,label])=>{
    const btn=document.createElement('button');
    btn.className='rarityBtn'+(collRarity===value?' on':'');
    btn.textContent=label;
    btn.onclick=()=>{
      collRarity=value;
      buildCollection(document.getElementById('guideSearch').value);
    };
    filters.appendChild(btn);
  });
  list.appendChild(filters);
  let shown=0;
  SHELVES.forEach(shelf=>{
    const items=visibleItems(shelf,filter).filter(it=>{
      const key=unlockKey(shelf.id,it.t);
      if(collRarity==='todas')return true;
      if(collRarity==='favoritos')return favorites.has(key);
      return rarityOf(it.count)[1]===collRarity;
    });
    if(!items.length)return;
    shown+=items.length;
    const h=document.createElement('div');
    h.className='guideCat';h.textContent=shelf.name;
    list.appendChild(h);
    const grid=document.createElement('div');grid.className='collGrid';
    items.forEach(({typeName,count,t})=>{
      const open=isUnlocked(shelf.id,t);
      const key=unlockKey(shelf.id,t);
      const fav=favorites.has(key);
      const [rarity,rarityClass]=rarityOf(count);
      const card=document.createElement('div');
      card.className='collCard r-'+rarityClass+(open?'':' locked');
      card.innerHTML=
        '<div class="collInner">'+
          '<div class="collFace">'+
            '<div class="bookmarkWrap"><div class="tassel"></div>'+
              '<div class="bookmark" style="background-color:'+
                shade(shelf.color,open?SHADES[t]:.16)+
              ';background-image:'+patternCSS(t)+'">'+
                '<span class="bmIcon">'+(open?shelf.icons[t]:'🔒')+'</span>'+
                '<span class="bmDots">• • •</span>'+
              '</div></div>'+
            '<div class="collName">'+(open?typeName:'???')+'</div>'+
            '<span class="rarityTag rarity-'+rarityClass+'">'+rarity+'</span>'+
            '<div class="collMeta">'+(open?shelf.name:'Fila de '+count+' libros')+'</div>'+
          '</div>'+
          '<div class="collFace collBack">'+
            '<div class="collName">'+shelf.icons[t]+' '+typeName+'</div>'+
            '<div class="collBackLore">'+(open?loreOf(shelf,t):'')+'</div>'+
            '<div class="collBackBtns">'+
              '<button class="goBtn">Ir a la sala</button>'+
            '</div>'+
          '</div>'+
        '</div>';
      if(open){
        const favBtn=document.createElement('button');
        favBtn.className='favBtn'+(fav?' on':'');
        favBtn.textContent='⭐';
        favBtn.title=fav?'Quitar de favoritos':'Marcar favorito';
        favBtn.onclick=e=>{
          e.stopPropagation();
          if(favorites.has(key))favorites.delete(key);
          else favorites.add(key);
          saveGame();
          buildCollection(document.getElementById('guideSearch').value);
        };
        card.appendChild(favBtn);
        card.onclick=()=>card.classList.toggle('flipped');
        card.querySelector('.goBtn').onclick=e=>{
          e.stopPropagation();
          guideEl.classList.add('hidden');
          goRoom(shelf.index);
        };
      }
      grid.appendChild(card);
    });
    list.appendChild(grid);
  });
  if(!shown){
    const p=document.createElement('p');
    p.className='emptyMsg';
    p.textContent=collRarity==='favoritos'
      ?'Todavía no marcaste ningún favorito. Tocá la ⭐ de un marcapáginas desbloqueado.'
      :onlyUnlocked
        ?'Todavía no desbloqueaste ningún marcapáginas de esta rareza.'
        :'No hay ningún marcapáginas con ese nombre.';
    list.appendChild(p);
  }
}
function buildAchievements(){
  const list=document.getElementById('achList');
  list.innerHTML='';
  const head=document.createElement('div');
  head.id='collHead';
  head.textContent='🏆 Logros: '+achievements.size+' de '+ACHIEVEMENTS.length;
  list.appendChild(head);
  const grid=document.createElement('div');grid.className='achGrid';
  ACHIEVEMENTS.forEach(([id,icon,name,desc])=>{
    const open=achievements.has(id);
    if(onlyUnlocked&&!open)return;
    const card=document.createElement('div');
    card.className='achCard'+(open?'':' locked');
    card.innerHTML=
      '<div class="achIcon">'+(open?icon:'🔒')+'</div>'+
      '<div><div class="achName">'+(open?name:'???')+'</div>'+
      '<div class="achDesc">'+desc+'</div></div>';
    grid.appendChild(card);
  });
  list.appendChild(grid);
  if(!grid.children.length){
    const p=document.createElement('p');
    p.className='emptyMsg';
    p.textContent='Todavía no desbloqueaste ningún logro.';
    list.appendChild(p);
  }
}
let guideTab='guia';
function refreshGuide(){
  const filter=document.getElementById('guideSearch').value;
  if(guideTab==='guia')buildGuide(filter);
  else if(guideTab==='coleccion')buildCollection(filter);
  else buildAchievements();
}
function setTab(tab){
  guideTab=tab;
  document.getElementById('tabGuide').classList.toggle('on',tab==='guia');
  document.getElementById('tabColl').classList.toggle('on',tab==='coleccion');
  document.getElementById('tabAch').classList.toggle('on',tab==='logros');
  document.getElementById('guideList').classList.toggle('hidden',tab!=='guia');
  document.getElementById('collList').classList.toggle('hidden',tab!=='coleccion');
  document.getElementById('achList').classList.toggle('hidden',tab!=='logros');
  refreshGuide();
}
document.getElementById('tabGuide').onclick=()=>setTab('guia');
document.getElementById('tabColl').onclick=()=>setTab('coleccion');
document.getElementById('tabAch').onclick=()=>setTab('logros');
document.getElementById('onlyUnlockedBtn').onclick=function(){
  onlyUnlocked=!onlyUnlocked;
  this.classList.toggle('on',onlyUnlocked);
  refreshGuide();
};
function toggleGuide(){
  const opening=guideEl.classList.contains('hidden');
  guideEl.classList.toggle('hidden');
  if(opening){
    setTab(guideTab);
    drawMinimap();
  }
}
document.getElementById('guideBtn').onclick=toggleGuide;
document.getElementById('guideClose').onclick=()=>guideEl.classList.add('hidden');
document.getElementById('guideSearch').oninput=refreshGuide;
addEventListener('keydown',e=>{
  if(e.key==='Escape'){guideEl.classList.add('hidden');deselect();}
  if((e.key==='g'||e.key==='G')&&document.activeElement.id!=='guideSearch')toggleGuide();
});

/* ===== INICIO ===== */
function createBooks(){
  buildSlots();books=[];perfect=0;
  SHELVES.forEach(shelf=>{
    shelf.types.forEach(([typeName,count],type)=>{
      for(let n=1;n<=count;n++){
        const b={cat:shelf.id,type:type,num:n,x:0,y:0,rot:0,slot:null};
        makeSprite(b);books.push(b);
      }
    });
  });
}
function deriveUnlocked(){
  SHELVES.forEach(shelf=>{
    shelf.types.forEach((_,t)=>{
      const done=books.every(b=>
        b.cat!==shelf.id||b.type!==t||isPerfect(b));
      if(done)unlocked.add(unlockKey(shelf.id,t));
    });
  });
  updateCollCount();
}
function resetState(){
  streak=0;flashShelf=null;
  particles=[];pops=[];floaters=[];flashComps=[];
  selected=null;dragged=null;overSlot=null;pan=null;
  pointers.clear();pinch=null;downInfo=null;lastTap=null;
  guideEl.classList.add('hidden');
  bannerEl.classList.add('hidden');
  document.getElementById('info').classList.add('hidden');
  document.getElementById('win').classList.add('hidden');
}
function newGame(){
  if(!confirm('¿Empezar de cero? Se borra la partida, la colección y los logros.'))return;
  localStorage.removeItem(SAVE_KEY);
  resetState();
  unlocked=new Set();
  favorites=new Set();
  achievements=new Set();
  startedAt=Date.now();
  createBooks();
  shuffle(books);
  placeAllInPiles();
  catProgress={};catShown={};
  updateScore();updateCollCount();drawStatic();updateCategoryProgress();saveGame();
  resetCamera();
}
function startGame(){
  resetState();
  unlocked=new Set();
  favorites=new Set();
  achievements=new Set();
  buildWorld();
  createBooks();
  piles=pilePositions();
  const save=loadSave();
  if(save){
    startedAt=save.startedAt||Date.now();
    if(Array.isArray(save.unlocked))unlocked=new Set(save.unlocked);
    if(Array.isArray(save.favorites))favorites=new Set(save.favorites);
    if(Array.isArray(save.achievements))achievements=new Set(save.achievements);
    const byKey={};
    books.forEach(b=>byKey[b.cat+'|'+b.type+'|'+b.num]=b);
    const ordered=[];
    save.books.forEach(([cat,type,num,x,y,rot,slotIndex])=>{
      const b=byKey[cat+'|'+type+'|'+num];
      if(!b)return;
      b.x=Math.min(x,W-20);b.y=Math.min(y,H-30);b.rot=rot;
      if(slotIndex>=0&&slots[slotIndex]&&!slots[slotIndex].book){
        b.slot=slots[slotIndex];slots[slotIndex].book=b;
        counts[b.slot.cat]++;
        if(isPerfect(b))perfect++;
      }
      ordered.push(b);
    });
    books=ordered;
    deriveUnlocked();
    checkAchievements(true);
  }else{
    startedAt=Date.now();
    shuffle(books);
    placeAllInPiles();
    saveGame();
  }
  updateScore();updateCollCount();drawStatic();updateCategoryProgress();
  SHELVES.forEach(shelf=>catShown[shelf.id]=catProgress[shelf.id]||0);
  drawLabels();
  resetCamera();
}
resize();
startGame();
requestAnimationFrame(loop);
addEventListener('resize',resize);
addEventListener('orientationchange',()=>setTimeout(resize,120));
if(window.visualViewport)
  visualViewport.addEventListener('resize',resize);
addEventListener('beforeunload',()=>{
  clearTimeout(saveTimer);
  try{localStorage.setItem(SAVE_KEY,saveData());}catch(e){}
});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
    clearTimeout(saveTimer);
    try{localStorage.setItem(SAVE_KEY,saveData());}catch(e){}
  }
});

/* ===== APP (PWA) ===== */
if ('serviceWorker' in navigator) {
  addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
let installPrompt = null;
const installBtn = document.getElementById('installBtn');
addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  installPrompt = e;
  installBtn.classList.remove('hidden');
});
installBtn.onclick = async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installBtn.classList.add('hidden');
};
addEventListener('appinstalled', () => {
  installBtn.classList.add('hidden');
});