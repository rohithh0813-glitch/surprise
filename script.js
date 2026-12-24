// =====================================================================
    // ===== EASY CUSTOMIZATION ZONE — EDIT EVERYTHING HERE! ===============
    // =====================================================================
    const CONFIG = {
      girlfriendName: "My Love",          // Replace with her name!
      senderName: "Yours munchkin",         // Replace with your name!
      passcode: "0000",                   // Secret lock-screen word (lowercase)
      startDate: "2024-09-30T00:00:00",   // Date you got together (YYYY-MM-DDTHH:MM:SS)
      musicUrl: "whatsapp-audio-2026-12-24-at-33435-pm_Cmd6zDMW.mp3",// Optional: paste your MP3 path e.g. "music/song.mp3"

      // 3 Floating Polaroids in the Hero Section
      heroPhotos: [ 
        { url: "images/IMG-20260731-WA0044.jpg", caption: "My favorite smile", rot: "-8deg", pos: "top-4 left-0 z-10" },
        { url: "images/IMG-20260731-WA0043.jpg", caption: "Us forever", rot: "6deg", pos: "top-10 right-0 z-20" },
        { url: "images/IMG_20261216_201138_074_1.jpg", caption: "Best day ever", rot: "-2deg", pos: "bottom-0 left-12 z-30" }
      ],

      // 6+ Gallery Polaroids (Swap URLs with your photos: e.g. "photos/pic1.jpg")
      galleryPhotos: [

        { url: "images/WhatsApp Image 2026-12-23 at 9.21.42 PM.jpeg", caption: "Where it all began", note: "College-la namma first time serndhu edutha photo. Intha chinna moment dhaan evlo azhagana memories ku starting ah irundhuchu.", rot: "-3deg" },
        { url: "images/Snapchat-1869788611.jpg", caption: "First Cultural Touch", note: "Culturals-la first time unna touch panni edutha photo. Andha moment innum enakku special ah irukku.", rot: "2.5deg" },
        { url: "images/Snapchat-1769989151.jpg", caption: "College Memory", note: "College Garuda kitta serndhu edutha oru azhagana moment.", rot: "-2deg" },
        { url: "images/IMG-20260317-WA0020.jpg", caption: "Vadapalani Temple", note: "Onna Vadapalani kovil poi Sami paatha naal. Andha peaceful moment um andha memories um always special.", rot: "3deg" },
        { url: "images/Snapchat-1459387282.jpg", caption: "Mall Days", note: "Marina Mall la serndhu spend panna oru lovely moment. Chinna outing, aana beautiful memory.", rot: "-2.5deg" },
        { url: "images/IMG-20260114-WA0142.jpg", caption: "Pongal Traditional Look", note: "College Pongal celebration la traditional outfit-la edutha photo. Andha naaloda happiness indha photo-la irukku.", rot: "2deg" },
        { url: "images/Snapchat-1772092027.jpg", caption: "St.Thomas Mount Date", note: "Nee romba aasai patta St.Thomas Mountbku unna kootitu pona naal. Finally andha wish um oru beautiful memory ah maariduchu.", rot: "2deg" },
        { url: "images/Snapchat-1883585579.jpg", caption: "Cultural Memories", note: "Culturals la serndhu edutha innoru azhagana photo. Music, celebration, happiness ellame serndha moment.", rot: "-3deg" },
        { url: "images/Snapchat-1882868835.jpg", caption: "Placement Time", note: "En placement time la en kooda irundhu edutha photo. Busy days-kullayum namma share panna moments special.", rot: "2.5deg" },
        { url: "images/Snapchat-1796894335.jpg", caption: "Unforgettable Movie Date", note: "Mall poi movie paartha andha special day. Padam pakala athu vera visiyam  indha naal en favourite memories-la onnu.", rot: "-2deg" },
        { url: "images/Snapchat-2011233976.jpg", caption: "Sem Holiday Outing", note: "Leave days la onna outing pona moments. Routine life ku naduvula kidaicha happy little breaks.", rot: "3deg" },
        { url: "images/Snapchat-1909932571.jpg", caption: "My Birthday", note: "En birthday anikku serndhu edutha photo. Andha naaloda happiness ku indha photo oru sweet reminder.", rot: "-2.5deg" },
        { url: "images/Snapchat-2023029645.jpg", caption: "My Birthday", note: "En birthday anikku serndhu edutha photo. Andha naaloda happiness ku indha photo oru sweet reminder.", rot: "2deg" },
        { url: "images/IMG-20260725-WA0020.jpg", caption: "Jana Nayagan Movie", note: "Jana Nayagan movie paaka pona appo edutha photo. Theatre memories-la innoru special chapter.", rot: "2deg" },
        { url: "images/Snapchat-1220087233.jpg", caption: "Cultural Revisit", note: "Thirumbavum culturals la edutha oru photo. Ovvoru time um pudhu memories create aagudhu.", rot: "-3deg" },
        { url: "images/Snapchat-1127880194.jpg", caption: "Vadapalani Temple", note: "Onna Vadapalani kovil poi Sami paatha naal. Andha peaceful moment um andha memories um always special.", rot: "2.5deg" },
        { url: "images/Snapchat-978904112.jpg", caption:  "Tea Kingdom", note: "Our Little Hangout , Tea Kingdom-la serndhu spend panna time. Simple place, but namakku special memories.", rot: "-2deg" },
        { url: "images/Snapchat-1716645345.jpg", caption: "Mall Moments", note: "Mall la casual ah edutha oru photo. Plan irundhaalum illanaalum, onna irukkura moments special.", rot: "3deg" },
        { url: "images/Snapchat-917522555.jpg", caption: "Our Corridor - LHN 204", note: "Daily morning 10 minutes, break time 10 minutes. Namma meet panni pesura namma favourite place — Corridor.", rot: "-2.5deg" },
        { url: "images/Snapchat-844888059.jpg", caption: "Mirror Selfie", note: "Marina Mall mirror-la edutha cute photo. Oru simple reflection, aana beautiful memory.", rot: "2deg" },
        { url: "images/Snapchat-1614740341.jpg", caption: "First Rainy Travel", note: "First time mazhaila onna travel panna naal. Andha rainy ride oda feel eh thani special and Unakku first time vandi otta solli kudutha naal.", rot: "2deg" },
        { url: "images/Snapchat-728540293.jpg", caption: "Cultural Recreation", note: "Already favourite-ah irundha cultural photo-va recreate pannom. Same pose, same happiness, more memories.", rot: "-3deg" },
        { url: "images/Snapchat-660347391.jpg", caption: "Normal Outing", note: "Perusa plan edhuvum illaama casual ah outing pona naal. Simple moments dhaan sometimes best memories.", rot: "2.5deg" },
        { url: "images/Snapchat-242426396.jpg", caption: "Close-Up Moment", note: "Romba closeah edutha oru cute photo inum neriya iruku but kjm tha private la irunthu veliya eduthan", rot: "-2deg" },
        { url: "images/Snapchat-223926968.jpg", caption: "OM Movie date", note: "Theatre la serndhu edutha photo. Movies vida andha naaloda memories dhaan special", rot: "3deg" },
        { url: "images/Snapchat-73314141.jpg", caption: "Cultural Click", note: "Culturals la capture panna innoru moment. Namma memory wall la innum oru colourful chapter.", rot: "-2.5deg" },
        { url: "images/IMG-20260317-WA0032.jpg", caption: "Together at the Symposium", note: "Symposium ku onna pona naal. College event um namma memories um serndha special day.", rot: "2deg" },
        { url: "images/WhatsApp Image 2026-12-23 at 9.47.35 PM.jpeg", caption: "Our First Wedding Outing", note: "First time rendu perum serndhu wedding-ku pona naal and late night drive also special.", rot: "2deg" },
        { url: "images/Photo 1.jpg.jpg", caption: "Back to Favourite Spot", note: "Namma daily meet aagura favourite place.. Evlo photos eduthaalum indha place special dhaan.", rot: "-2deg" },
        { url: "images/IMG20261001165919.jpg", caption: "Another Outing", note: "Innoru outing, innoru photo, innoru memory. Namma journey la serndha azhagana little moments.", rot: "-2deg" },
        { url: "images/IMG-20260626-WA0046.jpg", caption: "First Marathon", note: "First time early morning marathon-ku onna pona naal. Tiredness-ah vida andha experience romba special and nee first time CM vijay ah patha nal.", rot: "-2deg" },
        { url: "images/IMG20251121132455.jpg", caption: "KFC", note: "Mall la KFC matum poitu iruntha andha happy moment. Food um fun um serndha oru casual memory.", rot: "-2deg" },
        { url: "images/IMG20250822162028.jpg", caption: "Route - 14 (Velachery)", note: "Bus la pakkathula onna ukkandhu edutha photo. Namma journey la enakku romba favourite ah irukkura memories la onnu ithey bus la namba happy ah irunthurukom ,sad, tension, stress and fights..ellamey oru happy memory.", rot: "-2deg" },
        { url: "images/IMG20250328110917.jpg", caption: "Metro Journey", note: "Metro la serndhu travel panna 1st moment. Destination vida journey dhaan azhagana memory.", rot: "-2deg" },
        { url: "images/IMG-20261016-WA0021.jpg", caption: "NPTEL & Jailer ", note: "Theatre la capture panna innoru lovely moment .", rot: "-2deg" },
        { url: "images/IMG_20261211_175145_0646.jpg", caption: "Again Tea Kingdom", note: "Out of all the places in the world, next to you is still my favorite.", rot: "-2deg" },
        { url: "images/IMG-20261103-WA0006.jpg", caption: "Random Click", note: "Endha plan um illaama edutha random photo. Aana indha random moments dhaan romba special.", rot: "-2deg" },
        { url: "images/IMG-20260626-WA0019.jpg", caption: "Marathon Memories", note: "Marathon day la capture panna innoru moment. Early morning memories-ku oru special place irukku.", rot: "-2deg" },
        { url: "images/IMG20260123082246.jpg", caption: "8.15 T0 8.30 view ", note: "Namma daily meet panni pesuna andha place, eppovume periya memory ah irukkum.", rot: "-2deg" },
       
       
      ],

    

      // Your Personal Love Letter
      loveLetter: `Happyyy brithday diiiii....umaaa...intha wish ah na unaku romba advance ah vey eluthitan....aprum intha wish la emojis add pana mudiyala d...panalam but site la pakum pothu varathu...athu pana kjm inum vela pakanum...it's ok nee ethum nenaika mata 
      
      And happyyy 20th bday maa....be strong and stay positive d ethukum baypadama bold ah iru naa epavum unkuda tha irupan..irukan so don't feel 

      Nama situation epdi Iruku nu theriyum la atha overcome pannum...athuku etha mathri nama hard wrk pani grow aganum nu mind la vachiko...enaku una mathri long msg la panala thrl d kochikathaa..
       
      and Yarayum depand pani irukatha....epavum difficulties face pana palaguu....Naa un kuda ilanalumm mentally unoda tha yangii irukan soo worry panikatha...Nala sapdu Thani kudi thungu kjm odambu ethu di...next bday kula kjm weight podu... ummaaa

      Once again happy bdayyyy diiii....loveee youuuu so muchhhh.`,

      // "Open When..." Envelopes
      openWhen: [
        { emoji: "🌙", title: "Open when you miss me", body: "Nee ena miss panum pothu la kana modii...ellam inum kjm nal tha apdinu mind la think panuu." },
        { emoji: "☁️", title: "Open when you're stressed", body: "Nee stress ah irukum pothu pana vendiyathu ena na...avoid phn, drink water, and go for a deep sleep and think of our visions and goals" },
        { emoji: "✨", title: "Open when you need a smile", body: "Neeye oru siripalagii...if u need smile, namba photos la paru antha photo edukum pothu nadantha moment ah think panu" },
        { emoji: "🕰️", title: "Open when u have midnight fear", body: "Kana moodi namba lip kiss pana moment ah think panuu." }
      ],

      // Spin Wheel Prizes
      wheelItems: [
        "Ice Cream Date",
        "Long Drive",
        "Movie Marathon",
        "Kovil",
        "A love letter",
        "Shopping"
      ],

      // Reasons Why I Love You Jar (add as many as you want!)
      reasons: [
        "Reson ilama varathu tha d love eh and naa uanku ithu vara ethumey senjathu ilaa d...i wish intha surpise unaku pudikum.",
        "Itha nee again tap panu resons soluran.",
        "1st - Unoda character...nee matha ponuga mathri kedaiyathu soo atha main thing ",
        "2nd - The way u care of me...intha alavuku en mela yarum pasam kamiakalaa lovee",
        "3rd - neriya iruku d...but ethum sola varala....pudikum rombaaa",
        "Loveeee youuuuu",
        "Loveeeee youuuuuuuu",
        "Loveeeeeeee youuuuuuuuuu",
        "Ithu tha last tap lol...next keela irukaratha paruuu.",
  
      ]
    };

    // =====================================================================
    // INITIALIZE PERSONALIZED TEXT & DYNAMIC SECTIONS
    // =====================================================================
    document.addEventListener('DOMContentLoaded', () => {
      document.querySelectorAll('.gf-name').forEach(el => el.textContent = CONFIG.girlfriendName);
      document.querySelectorAll('.sender-name').forEach(el => el.textContent = CONFIG.senderName);
      document.getElementById('loveLetterContent').textContent = CONFIG.loveLetter;
      if (CONFIG.musicUrl) document.getElementById('bgAudio').src = CONFIG.musicUrl;

      renderHeroPolaroids();
      renderGallery();
      renderOpenWhen();
      startTimer();
      initAmbientCanvas();
      initRevealObserver();
      drawWheel(0);
      initGameCanvas();
    });

    // =====================================================================
    // 1. LOCK SCREEN UNLOCK LOGIC
    // =====================================================================
    function attemptUnlock() {
      const val = document.getElementById('passcodeInput').value.trim().toLowerCase();
      if (val === CONFIG.passcode.toLowerCase()) {
        unlockSite();
      } else {
        document.getElementById('passcodeError').classList.remove('hidden');
      }
    }

    function unlockSite() {
      document.getElementById('lockScreen').classList.add('unlocked');
      fireBlueConfetti(110);
    }

    document.getElementById('passcodeInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') attemptUnlock();
    });

    function fireBlueConfetti(count = 90) {
      if (typeof confetti === 'function') {
        confetti({
          particleCount: count,
          spread: 85,
          origin: { y: 0.6 },
          colors: ['#0A2463', '#1E40AF', '#60A5FA', '#DBEAFE', '#FFFFFF']
        });
      }
    }

    // =====================================================================
    // 2. LIVE "TIME WE'VE BEEN TOGETHER" COUNTER
    // =====================================================================
    function startTimer() {
      const start = new Date(CONFIG.startDate).getTime();
      const update = () => {
        const diff = Math.max(0, Date.now() - start);
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);
        document.getElementById('daysCount').textContent = days;
        document.getElementById('hoursCount').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutesCount').textContent = String(mins).padStart(2, '0');
        document.getElementById('secondsCount').textContent = String(secs).padStart(2, '0');
      };
      update();
      setInterval(update, 1000);
    }

    // =====================================================================
    // 3. POLAROID RENDERING & LIGHTBOX MODAL
    // =====================================================================
    function renderHeroPolaroids() {
      const container = document.getElementById('heroPolaroids');
      container.innerHTML = CONFIG.heroPhotos.map((p, i) => `
        <div class="polaroid float-slow absolute w-48 sm:w-52 ${p.pos}" style="--rot:${p.rot}; transform: rotate(${p.rot}); animation-delay:${i * 0.7}s;">
          <div class="polaroid-tape"></div>
          <img src="${p.url}" alt="${p.caption}" class="w-full h-44 object-cover rounded-sm bg-sky-100" />
          <p class="font-hand text-xl text-center mt-2 text-royal">${p.caption}</p>
        </div>
      `).join('');
    }

   function renderGallery() {
      const grid = document.getElementById('polaroidGallery');
      grid.innerHTML = CONFIG.galleryPhotos.map((p, i) => `
        <div class="polaroid mx-auto w-full max-w-[300px]" style="transform: rotate(${p.rot});" onclick="openLightbox(${i})">
          <div class="polaroid-tape"></div>
          <img src="${p.url}" alt="${p.caption}" class="w-full h-64 object-cover rounded-sm bg-sky-50" />
          <p class="font-hand text-2xl text-center mt-3 text-royal">${p.caption}</p>
          <p class="text-[11px] text-center text-slate-400 mt-1">Tap to read note 💌</p>
        </div>
      `).join('');
    }

    function openLightbox(idx) {
      const item = CONFIG.galleryPhotos[idx];
      document.getElementById('lightboxImg').src = item.url;
      document.getElementById('lightboxCaption').textContent = item.caption;
      document.getElementById('lightboxNote').textContent = item.note;
      document.getElementById('lightboxModal').classList.remove('hidden');
    }

    function closeLightbox(e) {
      if (!e || e.target.id === 'lightboxModal') {
        document.getElementById('lightboxModal').classList.add('hidden');
      }
    }

    // =====================================================================
    // 4. INTERACTIVE BIRTHDAY CAKE & CANDLES
    // =====================================================================
    function blowCandle(candleEl) {
      candleEl.classList.add('out');
      checkAllCandlesOut();
    }

    function blowAllCandles() {
      document.querySelectorAll('.candle').forEach(c => c.classList.add('out'));
      checkAllCandlesOut();
    }

    function checkAllCandlesOut() {
      const allOut = [...document.querySelectorAll('.candle')].every(c => c.classList.contains('out'));
      if (allOut) {
        fireBlueConfetti(150);
        document.getElementById('wishMessage').classList.remove('hidden');
      }
    }

    function cutCake() {
      document.getElementById('cakeWrapper').classList.toggle('is-cut');
      fireBlueConfetti(60);
    }

    function resetCake() {
      document.querySelectorAll('.candle').forEach(c => c.classList.remove('out'));
      document.getElementById('cakeWrapper').classList.remove('is-cut');
      document.getElementById('wishMessage').classList.add('hidden');
    }

    // =====================================================================
    // 5. WAX-SEALED LOVE LETTER
    // =====================================================================
    function toggleEnvelope() {
      const env = document.getElementById('loveEnvelope');
      const isOpen = env.classList.toggle('open');
      document.getElementById('envelopeHint').textContent = isOpen
        ? 'Tap seal again to fold letter'
        : 'Tap the royal-blue wax seal to break it open';
      if (isOpen) fireBlueConfetti(70);
    }

    // =====================================================================
    // 6. MINI LOVE GAME — "CATCH THE FALLING HEARTS"
    // =====================================================================
    let gameRunning = false, gameScore = 0, gameRAF = null;
    let basketX = 160, items = [];
    let gCanvas, gCtx;

    function initGameCanvas() {
      gCanvas = document.getElementById('gameCanvas');
      gCtx = gCanvas.getContext('2d');
      const resize = () => {
        const w = gCanvas.parentElement.clientWidth;
        gCanvas.width = w;
        basketX = w / 2;
      };
      resize();
      window.addEventListener('resize', resize);

      const moveTo = (clientX) => {
        const rect = gCanvas.getBoundingClientRect();
        basketX = Math.max(28, Math.min(gCanvas.width - 28, clientX - rect.left));
      };
      gCanvas.addEventListener('mousemove', e => moveTo(e.clientX));
      gCanvas.addEventListener('touchmove', e => {
        if (e.touches[0]) moveTo(e.touches[0].clientX);
      }, { passive: true });
      window.addEventListener('keydown', e => {
        if (!gameRunning) return;
        if (e.key === 'ArrowLeft') basketX = Math.max(28, basketX - 24);
        if (e.key === 'ArrowRight') basketX = Math.min(gCanvas.width - 28, basketX + 24);
      });
      drawGameFrame();
    }

    function startGame() {
      gameScore = 0;
      items = [];
      gameRunning = true;
      document.getElementById('gameScore').textContent = '0';
      document.getElementById('gameWinOverlay').classList.add('hidden');
      document.getElementById('gameStartBtn').textContent = 'Restart';
      if (gameRAF) cancelAnimationFrame(gameRAF);
      loopGame();
    }

    function loopGame() {
      if (!gameRunning) return;
      if (Math.random() < 0.04) {
        const isGood = Math.random() < 0.78;
        items.push({
          x: 24 + Math.random() * (gCanvas.width - 48),
          y: -20,
          speed: 2.2 + Math.random() * 2.2,
          emoji: isGood ? (Math.random() < 0.5 ? '💙' : '⭐') : '💧',
          good: isGood
        });
      }
      drawGameFrame();
      gameRAF = requestAnimationFrame(loopGame);
    }

    function drawGameFrame() {
      gCtx.clearRect(0, 0, gCanvas.width, gCanvas.height);

      // Update & draw falling items
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.y += it.speed;
        gCtx.font = '24px sans-serif';
        gCtx.textAlign = 'center';
        gCtx.fillText(it.emoji, it.x, it.y);

        // Collision with cloud basket
        if (it.y > gCanvas.height - 46 && it.y < gCanvas.height - 10 && Math.abs(it.x - basketX) < 34) {
          if (it.good) {
            gameScore++;
            if (gameScore >= 10) {
              gameRunning = false;
              fireBlueConfetti(140);
              document.getElementById('gameWinOverlay').classList.remove('hidden');
            }
          } else {
            gameScore = Math.max(0, gameScore - 1);
          }
          document.getElementById('gameScore').textContent = gameScore;
          items.splice(i, 1);
        } else if (it.y > gCanvas.height + 20) {
          items.splice(i, 1);
        }
      }

      // Draw cute cloud basket
      gCtx.font = '40px sans-serif';
      gCtx.textAlign = 'center';
      gCtx.fillText('☁️', basketX, gCanvas.height - 16);
    }

    // =====================================================================
    // 7A. "OPEN WHEN..." ENVELOPES
    // =====================================================================
    function renderOpenWhen() {
      const grid = document.getElementById('openWhenGrid');
      grid.innerHTML = CONFIG.openWhen.map((env, i) => `
        <button onclick="showOpenWhen(${i})"
          class="glass-card rounded-3xl p-6 text-center hover:-translate-y-2 hover:bg-white/20 transition cursor-pointer">
          <div class="text-4xl mb-3">${env.emoji}</div>
          <h4 class="font-serif text-lg font-bold text-white mb-1">${env.title}</h4>
          <p class="text-xs text-sky-200 uppercase tracking-widest">Tap to open</p>
        </button>
      `).join('');
    }

    function showOpenWhen(i) {
      const e = CONFIG.openWhen[i];
      document.getElementById('openWhenEmoji').textContent = e.emoji;
      document.getElementById('openWhenTitle').textContent = e.title;
      document.getElementById('openWhenBody').textContent = e.body;
      document.getElementById('openWhenModal').classList.remove('hidden');
    }

    function closeOpenWhen(e) {
      if (!e || e.target.id === 'openWhenModal') {
        document.getElementById('openWhenModal').classList.add('hidden');
      }
    }

    // =====================================================================
    // 7B. SPIN THE DATE NIGHT WHEEL
    // =====================================================================
    let currentAngle = 0, isSpinning = false;

    function drawWheel(angle) {
      const canvas = document.getElementById('wheelCanvas');
      const ctx = canvas.getContext('2d');
      const cx = canvas.width / 2, cy = canvas.height / 2, r = cx - 4;
      const items = CONFIG.wheelItems;
      const slice = (2 * Math.PI) / items.length;
      const colors = ['#0A2463', '#60A5FA', '#1E40AF', '#DBEAFE', '#1D4ED8', '#EFF6FF'];

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      items.forEach((label, i) => {
        const start = angle + i * slice;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, start, start + slice);
        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(start + slice / 2);
        ctx.textAlign = 'right';
        ctx.fillStyle = (i % 2 === 1) ? '#0A2463' : '#FFFFFF';
        ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(label, r - 14, 4);
        ctx.restore();
      });
    }

    function spinWheel() {
      if (isSpinning) return;
      isSpinning = true;
      const spinTime = 3600;
      const startAngle = currentAngle;
      const extra = (5 + Math.random() * 4) * 2 * Math.PI;
      const start = performance.now();

      const animate = (now) => {
        const t = Math.min(1, (now - start) / spinTime);
        const ease = 1 - Math.pow(1 - t, 3);
        currentAngle = startAngle + extra * ease;
        drawWheel(currentAngle);
        if (t < 1) {
          requestAnimationFrame(animate);
        } else {
          isSpinning = false;
          const items = CONFIG.wheelItems;
          const slice = (2 * Math.PI) / items.length;
          const normalized = ((1.5 * Math.PI - currentAngle) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
          const idx = Math.floor(normalized / slice);
          document.getElementById('wheelResult').textContent = `Winner: ${items[idx]}! 💙`;
          fireBlueConfetti(80);
        }
      };
      requestAnimationFrame(animate);
    }

    // =====================================================================
    // 7C. 100 REASONS WHY I LOVE YOU JAR
    // =====================================================================
    let reasonIdx = 0;
    function pullReason() {
      const text = CONFIG.reasons[reasonIdx % CONFIG.reasons.length];
      document.getElementById('reasonNumber').textContent = `Reason #${(reasonIdx % CONFIG.reasons.length) + 1}`;
      document.getElementById('reasonText').textContent = `"${text}"`;
      reasonIdx++;
    }

    // =====================================================================
    // 7D. FLOATING WISH LANTERNS
    // =====================================================================
    function releaseLantern(wishText = "Forever 💙") {
      const el = document.createElement('div');
      el.className = 'sky-lantern';
      el.style.left = `${10 + Math.random() * 80}vw`;
      el.style.animationDuration = `${8 + Math.random() * 4}s`;
      el.innerHTML = `<div class="lantern-body"></div><span class="lantern-label">${wishText}</span>`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 12500);
    }

    function releaseCustomLantern() {
      const input = document.getElementById('lanternInput');
      const wish = input.value.trim() || "Happy Birthday 💙";
      releaseLantern(wish);
      input.value = '';
    }

    // =====================================================================
    // AMBIENT MUSIC TOGGLE (MP3 OR GENTLE WEB AUDIO CHIME FALLBACK)
    // =====================================================================
    let musicOn = false, audioCtx = null, chimeInterval = null;

    function toggleMusic() {
      const btnLabel = document.getElementById('musicLabel');
      const icon = document.getElementById('musicIcon');
      const audio = document.getElementById('bgAudio');
      musicOn = !musicOn;

      if (musicOn) {
        icon.textContent = '🎶';
        btnLabel.textContent = 'Pause Music';
        if (CONFIG.musicUrl) {
          audio.play().catch(() => startChimes());
        } else {
          startChimes();
        }
      } else {
        icon.textContent = '🎵';
        btnLabel.textContent = 'Play Music';
        audio.pause();
        if (chimeInterval) clearInterval(chimeInterval);
      }
    }

    function startChimes() {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const notes = [523.25, 659.25, 783.99, 987.77, 783.99, 659.25];
      let step = 0;
      const playNote = () => {
        if (!musicOn) return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = notes[step % notes.length];
        gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.05, audioCtx.currentTime + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.8);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 1.9);
        step++;
      };
      playNote();
      chimeInterval = setInterval(playNote, 1600);
    }

    // =====================================================================
    // AMBIENT FLOATING STARS & BUBBLES CANVAS
    // =====================================================================
    function initAmbientCanvas() {
      const c = document.getElementById('ambientCanvas');
      const ctx = c.getContext('2d');
      let w, h, particles = [];

      const resize = () => {
        w = c.width = window.innerWidth;
        h = c.height = window.innerHeight;
      };
      resize();
      window.addEventListener('resize', resize);

      for (let i = 0; i < 65; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1 + Math.random() * 2.8,
          vy: 0.15 + Math.random() * 0.45,
          alpha: 0.25 + Math.random() * 0.65
        });
      }

      const tick = () => {
        ctx.clearRect(0, 0, w, h);
        particles.forEach(p => {
          p.y -= p.vy;
          if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
          ctx.fill();
        });
        requestAnimationFrame(tick);
      };
      tick();
    }

    // Smooth Scroll Reveal
    function initRevealObserver() {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      }, { threshold: 0.12 });
      document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    }
