/* Hop On Pals - karakter ve arac cizimleri (SVG). Kaynak: tasarim dokumani. */
const ink='#2A2140';
const C=[
 {id:'ugur',n:'Doti',g:'İngilizce "dot" (benek) kelimesinden. Benekli uğur böceğini anlatır.',s:'Uğur böceği',t:'Kırmızı',c:'#FF4D5E',d:'#C9303F',l:'#FFE3E6',p:'Aceleci ve neşeli. Araca ilk binen hep o, herkese "hadi hadi!" der.'},
 {id:'tilki',n:'Kito',g:'Kısa ve her dilde aynı okunur. Svahilicede "değerli taş" anlamına gelir.',s:'Tilki',t:'Turuncu',c:'#FF9A2E',d:'#D46B12',l:'#FFF3E4',p:'Meraklı bir kâşif. Sırt çantası hep atıştırmalıkla dolu.'},
 {id:'civciv',n:'Pio',g:'İspanyolca, İtalyanca ve Portekizcede civciv sesi ("pio pio").',s:'Civciv',t:'Sarı',c:'#FFD23F',d:'#D9A200',l:'#FFF8D6',p:'Grubun en küçüğü. Yürümez, zıplar.'},
 {id:'kurbaga',n:'Tobi',g:'Japoncada "zıplama" anlamına gelen kelimeden. Zıplayan kurbağaya uyar.',s:'Kurbağa',t:'Yeşil',c:'#4CCB6A',d:'#2E9A4A',l:'#E3F9E8',p:'Şakacı. Her binişte araçta bir hoplama yapar.'},
 {id:'penguen',n:'Sumi',g:'Yumuşak sesli, kolay okunan nötr bir isim.',s:'Penguen',t:'Mavi',c:'#3FA2F5',d:'#1F70BE',l:'#FFFFFF',p:'Sakin ve düzenli. Sırasını hiç kaçırmaz, herkese yol verir.'},
 {id:'ahtapot',n:'Ola',g:'İspanyolca ve Portekizcede "dalga". Dalga gibi el sallayan ahtapota uyar.',s:'Ahtapot',t:'Mor',c:'#9B6BFF',d:'#6B41D4',l:'#EFE7FF',p:'Sekiz koluyla herkese aynı anda el sallar.'},
 {id:'kedi',n:'Mimi',g:'Dünyanın en yaygın kedi isimlerinden. Fransızcada "sevimli" anlamında kullanılır.',s:'Kedi',t:'Pembe',c:'#FF86BD',d:'#DB5590',l:'#FFE6F1',p:'Sevecen ve uykucu. Araç kalkar kalkmaz pencere kenarında kıvrılıp uyur.'},
 {id:'kopek',n:'Bomi',g:'Kısa ve yumuşak. Korecede "bahar" çağrışımlı bir isim.',s:'Köpek',t:'Gri',c:'#A3ACC0',d:'#6B7489',l:'#F4F6FA',p:'Herkesin en iyi arkadaşı. Kuyruğunu sallayarak yolcuları karşılar.'},
 {id:'maymun',n:'Mango',g:'Neredeyse bütün dillerde aynı kelime. Meyve seven maymuna uyar.',s:'Maymun',t:'Kahverengi',c:'#B97F4E',d:'#7E5230',l:'#F7DFC4',p:'Yerinde duramaz. Otobüsün tutunma demirinde sallanmayı sever.'},
 {id:'aslan',n:'Lumi',g:'Fincede "kar". Beyaz aslana uyar.',s:'Beyaz aslan',t:'Beyaz',c:'#FFF7E8',d:'#C9A46A',l:'#FFFFFF',m:'#F5B85A',md:'#D9913A',p:'Kocaman yelesine rağmen çok yumuşak kalpli. Kükremesi bir hapşırık kadar tatlı.'}];
const K=Object.fromEntries(C.map(o=>[o.id,o]));
const st=(d,w=3)=>`stroke="${d}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

function ch(o,e=''){
 const {c,d,l,id}=o;
 const my={tilki:77,kurbaga:72,kedi:75,kopek:79,maymun:79,aslan:79}[id]||74,beakSp=id==='civciv'||id==='penguen';
 let back='',front='',ey=60,ex=[47,73],belly=`<ellipse cx="60" cy="86" rx="22" ry="13" fill="${l}"/>`;
 let mouth=`<path d="M53 74 Q60 81 67 74" fill="none" ${st(ink)}/>`;
 let feet=`<ellipse cx="45" cy="102" rx="11" ry="6" fill="${d}"/><ellipse cx="75" cy="102" rx="11" ry="6" fill="${d}"/>`;
 const beak=`<path d="M53 71 L67 71 L60 80Z" fill="#FF9A2E" ${st('#D46B12',2)}/>`;
 if(id==='ugur'){
  back=`<path d="M50 38 Q44 20 36 13" fill="none" ${st(ink)}/><path d="M70 38 Q76 20 84 13" fill="none" ${st(ink)}/><circle cx="36" cy="13" r="5" fill="${ink}"/><circle cx="84" cy="13" r="5" fill="${ink}"/>`;
  front=`<circle cx="40" cy="45" r="6" fill="${ink}"/><circle cx="80" cy="45" r="6" fill="${ink}"/><circle cx="60" cy="40" r="4.5" fill="${ink}"/><circle cx="29" cy="86" r="5" fill="${ink}"/><circle cx="91" cy="86" r="5" fill="${ink}"/>`;
 }
 if(id==='tilki'){
  back=`<path d="M30 54 L25 14 L57 40Z" fill="${c}" ${st(d)}/><path d="M90 54 L95 14 L63 40Z" fill="${c}" ${st(d)}/><path d="M33 45 L30 24 L47 38Z" fill="${l}"/><path d="M87 45 L90 24 L73 38Z" fill="${l}"/><path d="M90 92 Q122 86 114 54 Q108 74 88 76Z" fill="${c}" ${st(d)}/><path d="M114 54 Q119 65 112 71 Q106 64 114 54Z" fill="#fff"/>`;
  front=`<ellipse cx="60" cy="77" rx="19" ry="12" fill="${l}"/><ellipse cx="60" cy="69" rx="5" ry="3.6" fill="${ink}"/>`;
  mouth=`<path d="M54 77 Q60 83 66 77" fill="none" ${st(ink)}/>`;
 }
 if(id==='civciv'){
  back=`<path d="M57 36 Q48 16 57 21 Q59 7 66 22 Q75 15 67 37Z" fill="${c}" ${st(d)}/><ellipse cx="22" cy="78" rx="9" ry="14" fill="${c}" ${st(d)} transform="rotate(20 22 78)"/><ellipse cx="98" cy="78" rx="9" ry="14" fill="${c}" ${st(d)} transform="rotate(-20 98 78)"/>`;
  mouth=beak;feet=`<ellipse cx="47" cy="103" rx="9" ry="5" fill="#FF9A2E"/><ellipse cx="73" cy="103" rx="9" ry="5" fill="#FF9A2E"/>`;
 }
 if(id==='kurbaga'){
  back=`<circle cx="41" cy="40" r="17" fill="${c}" ${st(d)}/><circle cx="79" cy="40" r="17" fill="${c}" ${st(d)}/>`;
  ey=39;ex=[41,79];mouth=`<path d="M42 70 Q60 88 78 70" fill="none" ${st(ink)}/>`;
 }
 if(id==='penguen'){
  back=`<ellipse cx="22" cy="76" rx="9" ry="17" fill="${d}" transform="rotate(18 22 76)"/><ellipse cx="98" cy="76" rx="9" ry="17" fill="${d}" transform="rotate(-18 98 76)"/>`;
  front=`<path d="M60 46 C42 38 28 54 31 75 C34 96 50 102 60 102 C70 102 86 96 89 75 C92 54 78 38 60 46Z" fill="#fff"/>`;
  belly='';mouth=beak;feet=`<ellipse cx="46" cy="103" rx="10" ry="5" fill="#FF9A2E"/><ellipse cx="74" cy="103" rx="10" ry="5" fill="#FF9A2E"/>`;
 }
 if(id==='ahtapot'){
  feet='';belly='';
  back=[30,45,60,75,90].map(x=>`<circle cx="${x}" cy="97" r="10" fill="${c}" ${st(d)}/>`).join('');
  front=`<circle cx="44" cy="42" r="4" fill="${l}"/><circle cx="76" cy="44" r="5" fill="${l}"/><circle cx="61" cy="36" r="3" fill="${l}"/>`;
 }
 if(id==='kedi'){
  back=`<path d="M94 94 Q122 92 113 64 Q110 56 103 61" fill="none" ${st(d,11)}/><path d="M94 94 Q122 92 113 64 Q110 56 103 61" fill="none" ${st(c,6)}/><path d="M31 52 L29 18 L55 39Z" fill="${c}" ${st(d)}/><path d="M89 52 L91 18 L65 39Z" fill="${c}" ${st(d)}/><path d="M34 44 L33 26 L48 38Z" fill="${l}"/><path d="M86 44 L87 26 L72 38Z" fill="${l}"/>`;
  front=`<path d="M57 69 L63 69 L60 73Z" fill="${d}" ${st(d,2)}/><path d="M29 71 L14 67 M29 76 L14 78 M91 71 L106 67 M91 76 L106 78" ${st(d,2.2)}/>`;
  mouth=`<path d="M53 75 Q56.5 80 60 75 Q63.5 80 67 75" fill="none" ${st(ink,2.6)}/>`;
 }
 if(id==='kopek'){
  front=`<ellipse cx="74" cy="59" rx="14" ry="13" fill="${d}" opacity=".45"/><ellipse cx="27" cy="60" rx="10" ry="20" fill="${d}" transform="rotate(22 27 60)"/><ellipse cx="93" cy="60" rx="10" ry="20" fill="${d}" transform="rotate(-22 93 60)"/><ellipse cx="60" cy="78" rx="17" ry="11" fill="${l}"/><ellipse cx="60" cy="71" rx="6" ry="4.5" fill="${ink}"/><path d="M57.5 83 Q60 91 62.5 83Z" fill="#FF6F91"/>`;
  belly='';mouth=`<path d="M53 79 Q60 85 67 79" fill="none" ${st(ink,2.6)}/>`;
  back=`<path d="M94 84 Q112 76 108 60" fill="none" ${st(d,9)}/><path d="M94 84 Q112 76 108 60" fill="none" ${st(c,4)}/>`;
 }
 if(id==='maymun'){
  back=`<path d="M92 92 Q120 98 114 70 Q110 58 100 64" fill="none" ${st(d,9)}/><path d="M92 92 Q120 98 114 70 Q110 58 100 64" fill="none" ${st(c,4)}/><circle cx="22" cy="64" r="12" fill="${c}" ${st(d)}/><circle cx="98" cy="64" r="12" fill="${c}" ${st(d)}/><circle cx="22" cy="64" r="6.5" fill="${l}"/><circle cx="98" cy="64" r="6.5" fill="${l}"/><path d="M52 38 Q55 24 60 34 Q64 22 69 37" fill="${c}" ${st(d)}/>`;
  front=`<circle cx="48" cy="59" r="14" fill="${l}"/><circle cx="72" cy="59" r="14" fill="${l}"/><ellipse cx="60" cy="78" rx="21" ry="13" fill="${l}"/><ellipse cx="56" cy="72" rx="1.8" ry="2.4" fill="${d}"/><ellipse cx="64" cy="72" rx="1.8" ry="2.4" fill="${d}"/>`;
  belly='';mouth=`<path d="M52 79 Q60 87 68 79" fill="none" ${st(ink,2.8)}/>`;
 }
 if(id==='aslan'){
  back=Array.from({length:14},(_,i)=>{const a=i/14*Math.PI*2;return `<circle cx="${(60+41*Math.cos(a)).toFixed(1)}" cy="${(66+40*Math.sin(a)).toFixed(1)}" r="14" fill="${o.m}" ${st(o.md)}/>`}).join('')+`<circle cx="60" cy="66" r="40" fill="${o.m}"/><circle cx="37" cy="37" r="10" fill="${c}" ${st(d)}/><circle cx="83" cy="37" r="10" fill="${c}" ${st(d)}/><circle cx="37" cy="37" r="5" fill="#FFC9A8"/><circle cx="83" cy="37" r="5" fill="#FFC9A8"/>`;
  front=`<ellipse cx="60" cy="78" rx="17" ry="11" fill="${l}" ${st(d,2)}/><path d="M55 70 L65 70 L60 76Z" fill="#8E5A2B" ${st('#8E5A2B',2)}/>`;
  belly='';feet=`<ellipse cx="45" cy="102" rx="11" ry="6" fill="${o.m}" ${st(o.md,2)}/><ellipse cx="75" cy="102" rx="11" ry="6" fill="${o.m}" ${st(o.md,2)}/>`;
  mouth=`<path d="M54 79 Q60 85 66 79" fill="none" ${st(ink,2.6)}/>`;
 }
 const body=`<ellipse cx="60" cy="70" rx="38" ry="35" fill="${c}" ${st(d)}/>`;
 let eyes=ex.map(x=>`<ellipse cx="${x}" cy="${ey}" rx="8.5" ry="9.5" fill="#fff"/><circle cx="${x+1}" cy="${ey+1.5}" r="5.8" fill="${ink}"/><circle cx="${x+3}" cy="${ey-1.5}" r="2.2" fill="#fff"/><circle cx="${x-2}" cy="${ey+4}" r="1" fill="#fff"/>`).join('');
 const cheeks=`<ellipse cx="33" cy="76" rx="6" ry="4" fill="#FF5A7A" opacity=".4"/><ellipse cx="87" cy="76" rx="6" ry="4" fill="#FF5A7A" opacity=".4"/>`;
 const shade=`<ellipse cx="60" cy="70" rx="38" ry="35" fill="url(#shade)"/><ellipse cx="44" cy="49" rx="13" ry="6.5" fill="#fff" opacity=".38" transform="rotate(-32 44 49)"/>`;
 let extra='';
 if(e==='sevincli'){eyes=ex.map(x=>`<path d="M${x-7} ${ey+3} Q${x} ${ey-8} ${x+7} ${ey+3}" fill="none" ${st(ink,3.6)}/>`).join('');
  if(!beakSp)mouth=`<path d="M51 ${my-2} Q60 ${my+15} 69 ${my-2}Z" fill="#7A2E3A" ${st(ink,2.5)}/><path d="M55 ${my+6} Q60 ${my+2} 65 ${my+6} Q60 ${my+10} 55 ${my+6}Z" fill="#FF6F91"/>`;
  extra=`<path d="M14 30 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3Z" fill="#FFD23F"/><path d="M104 22 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2Z" fill="#FFD23F"/>`;}
 if(e==='uykulu'){eyes=ex.map(x=>`<path d="M${x-7} ${ey} Q${x} ${ey+6} ${x+7} ${ey}" fill="none" ${st(ink,3.2)}/>`).join('');
  if(!beakSp)mouth=`<ellipse cx="60" cy="${my+2}" rx="3.2" ry="4" fill="#7A2E3A"/>`;
  extra=`<text x="90" y="32" font-family="Baloo 2,sans-serif" font-weight="800" font-size="20" fill="#6B8CFF">z</text><text x="103" y="18" font-family="Baloo 2,sans-serif" font-weight="800" font-size="14" fill="#6B8CFF">z</text>`;}
 if(e==='sabirsiz'){eyes+=`<path d="M${ex[0]-9} ${ey-16} L${ex[0]+7} ${ey-11}" ${st(ink,3.2)}/><path d="M${ex[1]-7} ${ey-11} L${ex[1]+9} ${ey-16}" ${st(ink,3.2)}/>`;
  if(!beakSp)mouth=`<path d="M52 ${my+1} Q56 ${my-3} 60 ${my+1} Q64 ${my+5} 68 ${my+1}" fill="none" ${st(ink,2.8)}/>`;
  extra=`<path d="M100 36 Q107 47 100 52 Q93 47 100 36Z" fill="#9FDcFF" stroke="#3FA2F5" stroke-width="1.5"/>`;}
 if(e==='uzgun'){
  // Ic uclari kalkik kaslar, asagi bakan gozler, ters gulumseme ve bir damla gozyasi
  eyes=ex.map(x=>`<ellipse cx="${x}" cy="${ey+1}" rx="8" ry="8.5" fill="#fff"/><circle cx="${x}" cy="${ey+3.5}" r="5.4" fill="${ink}"/><circle cx="${x+2}" cy="${ey+1.5}" r="2" fill="#fff"/>`).join('')+
   `<path d="M${ex[0]-8} ${ey-10} Q${ex[0]} ${ey-12} ${ex[0]+7} ${ey-17}" fill="none" ${st(ink,3)}/><path d="M${ex[1]-7} ${ey-17} Q${ex[1]} ${ey-12} ${ex[1]+8} ${ey-10}" fill="none" ${st(ink,3)}/>`;
  if(!beakSp)mouth=`<path d="M53 ${my+5} Q60 ${my-3} 67 ${my+5}" fill="none" ${st(ink,2.8)}/>`;
  extra=`<path d="M${ex[0]-6} ${ey+9} Q${ex[0]-1} ${ey+17} ${ex[0]-6} ${ey+20} Q${ex[0]-11} ${ey+17} ${ex[0]-6} ${ey+9}Z" fill="#9FDCFF" stroke="#3FA2F5" stroke-width="1.5"/>`;}
 return `<ellipse cx="60" cy="109" rx="32" ry="5" fill="#000" opacity=".12"/>${back}${feet}${body}${shade}${belly}${front}${eyes}${cheeks}${mouth}${extra}`;
}
const EX=[['','Mutlu','Sırada beklerken'],['sevincli','Sevinçli','Araç gelince ve binince'],['sabirsiz','Sabırsız','Sıra çok uzayınca'],['uykulu','Uykulu','Mola ve uzun bekleme'],['uzgun','Üzgün','Bölüm bitirilemeyince']];
const DEFS=`<defs><radialGradient id="shade" cx=".38" cy=".3" r=".78"><stop offset=".55" stop-color="#2A2140" stop-opacity="0"/><stop offset="1" stop-color="#2A2140" stop-opacity=".24"/></radialGradient></defs>`+
 C.map(o=>`<symbol id="c-${o.id}" viewBox="0 0 120 120">${ch(o)}</symbol>`).join('')+
 C.map(o=>o.id).map(id=>EX.slice(1).map(([e])=>`<symbol id="c-${id}-${e}" viewBox="0 0 120 120">${ch(K[id],e)}</symbol>`).join('')).join('');

const head=(id,x,y,s)=>id?`<use href="#c-${id}" x="${x}" y="${y}" width="${s}" height="${s}"/>`:'';
const wheel=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${ink}"/><circle cx="${x}" cy="${y}" r="${r*.4}" fill="#C9CCE0"/>`;
const V={
 bus(o,h){return `<rect x="22" y="8" width="156" height="14" rx="7" fill="${o.d}"/><rect x="8" y="16" width="184" height="82" rx="22" fill="${o.c}" ${st(o.d,4)}/>`+
  [28,82,136].map((x,i)=>`<rect x="${x}" y="28" width="46" height="38" rx="10" fill="#D8F0FF" ${st(o.d)}/>${head(h[i],x+1,24,44)}`).join('')+
  `<path d="M8 62 H192 V76 Q192 98 170 98 H30 Q8 98 8 76Z" fill="${o.c}" ${st(o.d,4)}/><rect x="11" y="76" width="178" height="7" fill="#fff" opacity=".45"/><circle cx="181" cy="69" r="6" fill="#FFF3A8" ${st(o.d,2)}/>${wheel(52,98,16)}${wheel(148,98,16)}`},
 // Butun araclarda uc koltuk var; koltuk yerleri oyundaki ui/Worlds.kt ile ayni olmali.
 train(o,h){return `<circle cx="172" cy="8" r="7" fill="#fff" opacity=".85"/><circle cx="158" cy="4" r="5" fill="#fff" opacity=".7"/><rect x="136" y="80" width="16" height="7" fill="${ink}"/><rect x="170" y="16" width="15" height="26" rx="4" fill="${ink}"/><path d="M190 78 L199 96 H184Z" fill="${ink}"/><rect x="146" y="36" width="49" height="58" rx="13" fill="${o.d}"/><rect x="152" y="45" width="22" height="20" rx="6" fill="#D8F0FF"/><circle cx="187" cy="60" r="6" fill="#FFF3A8" ${st(ink,2)}/><rect x="4" y="18" width="138" height="76" rx="17" fill="${o.c}" ${st(o.d,4)}/>`+
  [10,53,96].map((x,i)=>`<rect x="${x}" y="28" width="40" height="38" rx="10" fill="#D8F0FF" ${st(o.d)}/>${head(h[i],x-1,25,42)}`).join('')+
  `<path d="M4 64 H142 V78 Q142 94 126 94 H20 Q4 94 4 78Z" fill="${o.c}" ${st(o.d,4)}/><rect x="7" y="76" width="132" height="6" fill="#fff" opacity=".45"/>${wheel(30,98,13)}${wheel(73,98,13)}${wheel(116,98,13)}${wheel(172,98,13)}`},
 boat(o,h){return `<path d="M100 2 V14" ${st(ink)}/><path d="M100 2 L124 7 L100 13Z" fill="${o.d}"/><rect x="18" y="14" width="164" height="56" rx="17" fill="#fff" ${st(o.d,4)}/>`+
  [50,100,150].map((x,i)=>`<circle cx="${x}" cy="40" r="21" fill="#D8F0FF" ${st(o.d)}/>${head(h[i],x-21,18,42)}`).join('')+
  `<path d="M3 62 H197 L176 101 Q100 111 24 101Z" fill="${o.c}" ${st(o.d,4)}/><path d="M11 75 H189 L185 83 H15Z" fill="#fff" opacity=".5"/><path d="M0 108 Q12.500 99 25 108 T50 108 T75 108 T100 108 T125 108 T150 108 T175 108 T200 108 V120 H0Z" fill="#9FDCFF"/>`},
 balloon(o,h){return `<path d="M38 48 L34 68 M100 54 V68 M162 48 L166 68" ${st(ink,2.5)}/><ellipse cx="100" cy="31" rx="90" ry="28" fill="${o.c}" ${st(o.d,4)}/><path d="M74 4.500 Q52 31 74 57.500 M126 4.500 Q148 31 126 57.500 M38 12 Q18 31 38 50 M162 12 Q182 31 162 50" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/><rect x="20" y="65" width="160" height="49" rx="15" fill="#D69A5B" ${st('#8E5A2B',4)}/>`+
  [30,80,130].map((x,i)=>`<rect x="${x}" y="71" width="40" height="32" rx="10" fill="#FFF1D6" ${st('#8E5A2B')}/>${head(h[i],x,65,40)}`).join('')+
  `<path d="M23 103 H177 M50 103 V112 M75 103 V112 M100 103 V112 M125 103 V112 M150 103 V112" ${st('#8E5A2B',2.5)}/>`},
 rocket(o,h){return `<path d="M20 44 L1 60 L20 76Z" fill="#FF9A2E"/><path d="M20 51 L9 60 L20 69Z" fill="#FFF3A8"/><path d="M28 32 L10 5 Q50 8 74 32Z" fill="${o.d}"/><path d="M28 88 L10 115 Q50 112 74 88Z" fill="${o.d}"/><path d="M22 29 H146 Q184 36 198 60 Q184 84 146 91 H22 Q12 60 22 29Z" fill="${o.c}" ${st(o.d,4)}/><path d="M170 41 Q189 48 198 60 Q189 72 170 79 Q178 60 170 41Z" fill="${o.d}"/>`+
  [47,94,141].map((x,i)=>`<circle cx="${x}" cy="60" r="21" fill="#D8F0FF" stroke="#fff" stroke-width="4"/>${head(h[i],x-21,38,42)}`).join('')}
};
// Ustten gorunen araclar (saga bakar, 200x100). Otoparkta iki hucre kaplar.
const TOP={
 train:o=>`<path d="M178 18 L198 50 L178 82Z" fill="${ink}"/><rect x="142" y="20" width="48" height="60" rx="16" fill="${o.d}"/><circle cx="157" cy="50" r="9" fill="${ink}"/><circle cx="157" cy="50" r="4.500" fill="#8A86A0"/><rect x="134" y="42" width="12" height="16" fill="${ink}"/><rect x="4" y="11" width="132" height="78" rx="16" fill="${o.c}" ${st(o.d,4)}/><rect x="16" y="21" width="108" height="58" rx="11" fill="#fff" opacity=".28"/><path d="M14 11 V89 M126 11 V89" stroke="${o.d}" stroke-width="3" opacity=".5"/>`,
 boat:o=>`<path d="M10 20 Q4 50 10 80 Q14 91 30 92 H118 Q168 86 197 50 Q168 14 118 8 H30 Q14 9 10 20Z" fill="${o.c}" ${st(o.d,4)}/><path d="M22 27 Q18 50 22 73 Q25 80 34 80 H114 Q146 76 166 50 Q146 24 114 20 H34 Q25 20 22 27Z" fill="#fff" opacity=".55"/><path d="M34 33 V67" ${st(o.d,5)}/><circle cx="64" cy="8" r="6" fill="#fff" ${st('#FF5A5F',3)}/><circle cx="64" cy="92" r="6" fill="#fff" ${st('#FF5A5F',3)}/>`,
 balloon:o=>`<path d="M30 40 L4 12 H30 L54 30Z" fill="${o.d}"/><path d="M30 60 L4 88 H30 L54 70Z" fill="${o.d}"/><ellipse cx="105" cy="50" rx="91" ry="41" fill="${o.c}" ${st(o.d,4)}/><path d="M28 33 Q105 8 182 33 M16 50 H40 M28 67 Q105 92 182 67" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/>`,
 rocket:o=>`<path d="M22 34 L2 50 L22 66Z" fill="#FF9A2E"/><path d="M22 41 L10 50 L22 59Z" fill="#FFF3A8"/><path d="M26 26 L12 4 Q54 4 76 22Z" fill="${o.d}"/><path d="M26 74 L12 96 Q54 96 76 78Z" fill="${o.d}"/><path d="M24 19 H128 Q176 24 197 50 Q176 76 128 81 H24 Q14 50 24 19Z" fill="${o.c}" ${st(o.d,4)}/><path d="M152 27 Q180 34 197 50 Q180 66 152 73 Q162 50 152 27Z" fill="${o.d}"/><rect x="34" y="28" width="104" height="44" rx="20" fill="#fff" opacity=".28"/>`
};
const veh=(t,id,h,attrs='')=>`<svg ${attrs} viewBox="0 0 200 120">${V[t](K[id],h)}</svg>`;

function topV(x,y,w,h,id,dir){
 const o=K[id],cx=x+w/2,cy=y+h/2;
 let ws=dir==='r'?[x+w-17,y+7,10,h-14]:dir==='l'?[x+7,y+7,10,h-14]:dir==='u'?[x+7,y+7,w-14,10]:[x+7,y+h-17,w-14,10];
 return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${o.c}" ${st(o.d)}/><rect x="${x+5}" y="${y+5}" width="${w-10}" height="${h-10}" rx="8" fill="#fff" opacity=".18"/><rect x="${ws[0]}" y="${ws[1]}" width="${ws[2]}" height="${ws[3]}" rx="4" fill="#D8F0FF" ${st(o.d,2)}/>${head(id,cx-15,cy-16,30)}</g>`;
}
function star(cx,cy,r,f){let p='';for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,rr=i%2?r*.45:r;p+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1)}return `<path d="${p}Z" fill="${f}" stroke="#E0A800" stroke-width="2" stroke-linejoin="round"/>`}
const HOP={C,K,ch,V,TOP,veh,topV,star,head,DEFS,EX,ink,st};
function hopDefs(){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('width','0');s.setAttribute('height','0');s.style.position='absolute';s.innerHTML=DEFS;document.body.prepend(s);}
