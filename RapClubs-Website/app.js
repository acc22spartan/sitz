const artists = [
["Eminem","1972-10-17","Alive","Not listed","3","Lose Yourself · Stan · Without Me"],
["Kendrick Lamar","1987-06-17","Alive","Not listed","2","HUMBLE. · DNA. · Not Like Us"],
["Drake","1986-10-24","Alive","Not listed","1","God's Plan · Hotline Bling · One Dance"],
["Kanye West","1977-06-08","Alive","Not listed","4","Stronger · Heartless · Runaway"],
["Travis Scott","1991-04-30","Alive","Not listed","2","SICKO MODE · goosebumps · FE!N"],
["J. Cole","1985-01-28","Alive","Not listed","2","No Role Modelz · Middle Child · Wet Dreamz"],
["21 Savage","1992-10-22","Alive","Not listed","3","a lot · Bank Account · redrum"],
["Future","1983-11-20","Alive","Not listed","7","Mask Off · Life Is Good · March Madness"],
["Lil Wayne","1982-09-27","Alive","Not listed","4","A Milli · Lollipop · 6 Foot 7 Foot"],
["Nicki Minaj","1982-12-08","Alive","Not listed","1","Super Bass · Anaconda · Starships"],
["Cardi B","1992-10-11","Alive","Not listed","3","Bodak Yellow · I Like It · WAP"],
["Post Malone","1995-07-04","Alive","Not listed","1","Congratulations · Rockstar · Circles"],
["Tyler, The Creator","1991-03-06","Alive","Not listed","0","EARFQUAKE · See You Again · Yonkers"],
["A$AP Rocky","1988-10-03","Alive","Not listed","2","Praise The Lord · L$D · Fashion Killa"],
["Metro Boomin","1993-09-16","Alive","Not listed","0","Creepin' · Superhero · Space Cadet"],
["Lil Uzi Vert","1995-07-31","Alive","Not listed","0","XO TOUR Llif3 · Just Wanna Rock · 20 Min"],
["Playboi Carti","1996-09-13","Alive","Not listed","2","Magnolia · Sky · Shoota"],
["Juice WRLD","1998-12-02","Deceased","—","0","Lucid Dreams · All Girls Are The Same · Robbery"],
["XXXTentacion","1998-01-23","Deceased","—","1","SAD! · Jocelyn Flores · Moonlight"],
["Pop Smoke","1999-07-20","Deceased","—","0","Dior · What You Know Bout Love · For The Night"],
["Mac Miller","1992-01-19","Deceased","—","0","Self Care · Good News · The Spins"],
["Nipsey Hussle","1985-08-15","Deceased","—","2","Racks in the Middle · Hussle & Motivate"],
["DMX","1970-12-18","Deceased","—","15","Ruff Ryders' Anthem · X Gon' Give It To Ya"],
["2Pac","1971-06-16","Deceased","—","0","Changes · California Love · Hit 'Em Up"],
["The Notorious B.I.G.","1972-05-21","Deceased","—","2","Juicy · Big Poppa · Hypnotize"],
["Snoop Dogg","1971-10-20","Alive","Not listed","4","Drop It Like It's Hot · Gin and Juice"],
["50 Cent","1975-07-06","Alive","Not listed","2","In Da Club · Many Men · Candy Shop"],
["Ice Cube","1969-06-15","Alive","Not listed","5","It Was a Good Day · Check Yo Self"],
["Dr. Dre","1965-02-18","Alive","Not listed","7","Still D.R.E. · The Next Episode"],
["Nas","1973-09-14","Alive","Not listed","2","N.Y. State of Mind · If I Ruled the World"],
["Jay-Z","1969-12-04","Alive","Not listed","3","99 Problems · Empire State of Mind"],
["Lil Durk","1992-10-19","Alive","Verify current status","6","All My Life · Laugh Now Cry Later"],
["Kodak Black","1997-06-11","Alive","Verify current status","1","Super Gremlin · ZEZE · Tunnel Vision"],
["Gunna","1993-06-14","Alive","Not listed","1","fukumean · pushin P · Drip Too Hard"],
["Young Thug","1991-08-16","Alive","Not listed","6","Hot · Best Friend · Pick Up the Phone"],
["Lil Baby","1994-12-03","Alive","Not listed","2","The Bigger Picture · Yes Indeed"],
["Meek Mill","1987-05-06","Alive","Not listed","3","Dreams and Nightmares · Going Bad"],
["Tory Lanez","1992-07-27","Alive","Verify current status","1","The Color Violet · Say It · Luv"],
["French Montana","1984-11-09","Alive","Not listed","1","Unforgettable · No Stylist · Pop That"],
["Big Sean","1988-03-25","Alive","Not listed","0","I Don't F*** with You · Bounce Back"]
];
const fa=new Intl.NumberFormat('en-US');
const grid=document.getElementById('artistGrid'),search=document.getElementById('artistSearch');let activeFilter='all';
function age(date){const d=new Date(date+'T00:00:00'),n=new Date();let a=n.getFullYear()-d.getFullYear();if(n.getMonth()<d.getMonth()||(n.getMonth()===d.getMonth()&&n.getDate()<d.getDate()))a--;return a}
function renderArtists(){const q=search.value.trim().toLowerCase();const filtered=artists.filter(a=>(activeFilter==='all'||(activeFilter==='alive'&&a[2]==='Alive')||(activeFilter==='deceased'&&a[2]==='Deceased'))&&a.join(' ').toLowerCase().includes(q));grid.innerHTML=filtered.map(a=>{const i=artists.indexOf(a),dead=a[2]==='Deceased';return `<article class="artist-card" tabindex="0" role="button" data-index="${i}"><div class="artist-card-top"><span class="artist-number">RC / ${String(i+1).padStart(2,'0')}</span><span class="artist-status ${dead?'dead':''}">${a[2].toUpperCase()}</span></div><div class="artist-name">${a[0]}</div><div class="artist-latin">${a[0].toUpperCase()}</div><div class="artist-song"><b>KNOWN FOR /</b> ${a[5]}</div></article>`}).join('');document.getElementById('artistCount').textContent=`${filtered.length} ARTISTS`;bindTilt()}
function showArtist(i){const a=artists[i],dead=a[2]==='Deceased';document.getElementById('dialogContent').innerHTML=`<div class="dialog-kicker">RAPCLUBS ARTIST FILE / ${String(i+1).padStart(2,'0')}</div><h2 class="dialog-title">${a[0]}</h2><div class="dialog-latin">${a[0].toUpperCase()}</div><div class="dialog-grid"><div class="dialog-info"><small>BIRTH YEAR</small><b>${new Date(a[1]+'T00:00:00').getFullYear()}</b></div><div class="dialog-info"><small>AGE</small><b>${dead?'Deceased':age(a[1])+' years old'}</b></div><div class="dialog-info"><small>LIFE STATUS</small><b>${a[2]}</b></div><div class="dialog-info"><small>INCARCERATION / LEGAL STATUS</small><b>${a[3]}</b></div><div class="dialog-info"><small>CHILDREN</small><b>${a[4]==='0'?'None':a[4]==='—'?'—':a[4]}</b></div><div class="dialog-info"><small>SCENE</small><b>HIP-HOP / RAP</b></div></div><div class="dialog-song"><b style="color:#ed1730">NOTABLE TRACKS</b><br>${a[5]}</div><p class="dialog-note">Artist facts are provided as an editable starter dataset. Age is calculated from the birth date. Family details and legal status can change or be reported differently; verify all details against reliable, current sources before publishing.</p>`;document.getElementById('artistDialog').showModal()}
grid.addEventListener('click',e=>{const c=e.target.closest('.artist-card');if(c)showArtist(+c.dataset.index)});grid.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('artist-card')){e.preventDefault();showArtist(+e.target.dataset.index)}});
search.addEventListener('input',renderArtists);document.getElementById('filters').addEventListener('click',e=>{const b=e.target.closest('.filter');if(!b)return;document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');activeFilter=b.dataset.filter;renderArtists()});
document.getElementById('dialogClose').addEventListener('click',()=>document.getElementById('artistDialog').close());document.getElementById('artistDialog').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});
function toast(t){const el=document.getElementById('toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)}
document.getElementById('copyEmail').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('funitof@gmail.com');toast('EMAIL COPIED ✓')}catch{toast('funitof@gmail.com')}});
document.getElementById('feedbackForm').addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('feedbackName').value.trim()||'Anonymous',topic=document.getElementById('feedbackTopic').value,msg=document.getElementById('feedbackMessage').value.trim();if(!msg)return;location.href=`mailto:funitof@gmail.com?subject=${encodeURIComponent('RapClubs | '+topic)}&body=${encodeURIComponent('Name / handle: '+name+'\n\nTopic: '+topic+'\n\nMessage:\n'+msg)}`});
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('mobileMenu').classList.toggle('open'));document.querySelectorAll('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>document.getElementById('mobileMenu').classList.remove('open')));
function bindTilt(){if(matchMedia('(pointer:fine)').matches){document.querySelectorAll('.artist-card').forEach(card=>{if(card.dataset.tiltBound)return;card.dataset.tiltBound='1';card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.transform=`perspective(800px) rotateX(${(0.5-y)*12}deg) rotateY(${(x-0.5)*14}deg) translateY(-4px)`;card.style.setProperty('--mx',`${x*100}%`);card.style.setProperty('--my',`${y*100}%`)});card.addEventListener('pointerleave',()=>card.style.transform='perspective(800px) rotateX(0) rotateY(0) translateY(0)')})}}
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const progress=document.getElementById('scrollProgress');let scrollTick=false;window.addEventListener('scroll',()=>{if(!scrollTick){requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';scrollTick=false});scrollTick=true}},{passive:true});
const stage=document.getElementById('heroStage'),record=document.getElementById('heroRecord');if(matchMedia('(pointer:fine)').matches){stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;record.style.animation='none';record.style.transform=`rotateX(${17-y*15}deg) rotateY(${-18+x*18}deg) translate3d(${x*9}px,${y*9}px,15px)`});stage.addEventListener('pointerleave',()=>{record.style.animation='recordFloat 7s ease-in-out infinite';record.style.transform=''})}
renderArtists();