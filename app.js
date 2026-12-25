/* ============================================================
   一纸镂空 · 中国剪纸数字传习馆 — Dual Mini-Game Interactive Engine
   ============================================================ */

(() => {
  'use strict';

  const AUDIO_SRC = {
    welcome: 'assets/audio/papercut_welcome.mp3',
    story: 'assets/audio/papercut_story.mp3'
  };

  const SCHOOLS = {
    fuyang: {
      img: 'assets/images/school_fuyang.jpg',
      badge: '安徽代表 · 国家级非遗',
      title: '安徽阜阳剪纸',
      sub: '刚柔并济 · 纤巧秀丽中见浑厚灵动',
      desc: '作为皖北民间美术的璀璨代表，阜阳剪纸既具北方剪纸的饱满质朴，又融汇江淮水乡的精巧细腻。题材多取牡丹、游鱼、戏曲故事与节庆丰收，线条婉转流畅。',
      tags: ['以剪为主', '线条纤巧', '皖北民俗瑰宝']
    },
    yuxian: {
      img: 'assets/images/school_yuxian.jpg',
      badge: '河北代表 · 阴刻点彩',
      title: '河北蔚县剪纸',
      sub: '以刀代剪 · 阴刻为主、阳刻为辅、色彩点染',
      desc: '全国独树一帜的彩色刻纸流派：2006 年入选首批国家级非遗，2009 年作为中国剪纸重要组成入选人类非遗。选用薄宣纸经雕刀精刻后，以品红、翠绿、明黄等色彩点染，绚丽通透。',
      tags: ['以刀代剪', '阴刻点彩', '戏曲人物绝艺']
    },
    ansai: {
      img: 'assets/images/school_ansai.jpg',
      badge: '陕西代表 · 粗犷写意',
      title: '陕北安塞剪纸',
      sub: '黄土情深 · 古朴奔放、热烈喜庆',
      desc: '根植于黄土高原深厚民俗土壤，造型夸张饱满、充满生命张力，当地有“不问人瞎好，只要手儿巧”之谚。常见抓髻娃娃、石榴、盘花等贴于窗棂，祈愿生生不息。',
      tags: ['黄土风骨', '锯齿月牙纹', '窗花祈福']
    }
  };

  const QUIZ_BANK = [
    {
      badge: '流派识真 · 01',
      q: '全国独树一帜、以“阴刻为主、以刀代剪、色彩点染”著称的国家级非遗剪纸流派是？',
      opts: ['A. 河北蔚县剪纸', 'B. 广东佛山铜凿剪纸', 'C. 浙江乐清细纹刻纸', 'D. 福建浦城剪纸'],
      ans: 0,
      note: '答对了！河北蔚县剪纸不用剪刀而用雕刀，在薄宣纸上阴刻后再以明丽色彩点染，被誉为中国民间点彩刻纸奇葩。'
    },
    {
      badge: '非遗纪年 · 02',
      q: '中国剪纸于哪一年正式入选联合国教科文组织《人类非物质文化遗产代表作名录》？',
      opts: ['A. 2001 年', 'B. 2006 年', 'C. 2009 年', 'D. 2015 年'],
      ans: 2,
      note: '准确！中国剪纸 2006 年 5 月入选第一批国家级非遗名录（VII-16），2009 年 10 月正式入选联合国教科文组织人类非遗代表作名录。'
    },
    {
      badge: '刀法密码 · 03',
      q: '在剪纸造型技法中，“保留图案轮廓线条、剪去其余空白，讲究线线相连”的是？',
      opts: ['A. 阴刻', 'B. 阳刻', 'C. 撕纸', 'D. 烫纸'],
      ans: 1,
      note: '阳刻讲究“千刻不落、万剪不断”，保留主轮廓线并镂空背景；阴刻则以块面为主、在色块内部镂刻纹样。'
    },
    {
      badge: '纹样寓意 · 04',
      q: '传统窗花中将“喜鹊”与“梅花枝梢”组合构图，寄托的吉祥谐音寓意是？',
      opts: ['A. 莲年有余', 'B. 榴开百子', 'C. 喜上眉梢', 'D. 五福捧寿'],
      ans: 2,
      note: '“梅”谐音“眉”，喜鹊立于梅枝之上即寓意“喜上眉梢”，是中国民间剪纸最经典的吉祥纹样之一。'
    },
    {
      badge: '本土寻根 · 05',
      q: '下列哪一项是安徽省极具代表性的传统剪纸艺术，兼具北方浑厚与江淮灵动？',
      opts: ['A. 陕北安塞剪纸', 'B. 山西中阳剪纸', 'C. 安徽阜阳剪纸', 'D. 河北丰宁满族剪纸'],
      ans: 2,
      note: '满分收官！安徽阜阳剪纸根植江淮文化沃土，既质朴饱满又纤巧婉转，是安徽民间剪纸的亮眼名片。'
    }
  ];

  /* ---------- 1-Click Pavilion Switching ---------- */
  const pavTabs = Array.from(document.querySelectorAll('#pavRibbon .pav-tab'));
  const pavilions = Array.from(document.querySelectorAll('.pavilion'));

  function openPavilion(id) {
    const target = document.getElementById(id);
    if (!target) return;
    pavilions.forEach((p) => p.classList.toggle('is-active', p === target));
    pavTabs.forEach((t) => {
      const act = t.dataset.pav === id;
      t.classList.toggle('is-active', act);
      t.setAttribute('aria-selected', String(act));
      if (act) t.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });
  }

  document.querySelectorAll('[data-pav]').forEach((btn) => {
    btn.addEventListener('click', () => openPavilion(btn.dataset.pav));
  });

  /* ---------- Unified AI Audio Controller ---------- */
  const audioEl = document.getElementById('museumAudio');
  const headerVoiceBtn = document.getElementById('headerVoiceBtn');
  const headerVoiceIcon = document.getElementById('headerVoiceIcon');
  const headerVoiceText = document.getElementById('headerVoiceText');
  const storyPlayBtn = document.getElementById('storyPlayBtn');
  const storyScrubber = document.getElementById('storyScrubber');
  const storyCur = document.getElementById('storyCur');
  const storyDur = document.getElementById('storyDur');
  let curAudio = null;

  const fmt = (s) => !Number.isFinite(s) ? '00:00' : `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  function syncAudio() {
    const playing = !audioEl.paused && !audioEl.ended && Boolean(curAudio);
    headerVoiceBtn.classList.toggle('is-playing', playing);
    headerVoiceBtn.setAttribute('aria-pressed', String(playing));
    headerVoiceIcon.textContent = playing ? '❚❚' : '▶';
    headerVoiceText.textContent = playing ? '导览中' : 'AI 语音';
    storyPlayBtn.textContent = playing && curAudio === 'story' ? '❚❚' : '▶';
  }

  function playTrack(key) {
    const src = AUDIO_SRC[key];
    if (!src) return;
    if (curAudio === key && !audioEl.paused) {
      audioEl.pause();
      return syncAudio();
    }
    if (curAudio !== key) {
      audioEl.src = src;
      curAudio = key;
    }
    audioEl.play().then(syncAudio).catch(syncAudio);
  }

  headerVoiceBtn.addEventListener('click', () => {
    if (!audioEl.paused && curAudio) {
      audioEl.pause();
      syncAudio();
    } else {
      const actPav = document.querySelector('.pavilion.is-active');
      playTrack((actPav && actPav.dataset.audio) || 'welcome');
    }
  });

  document.querySelectorAll('[data-play-audio]').forEach((b) => {
    b.addEventListener('click', () => playTrack(b.dataset.playAudio));
  });

  audioEl.addEventListener('timeupdate', () => {
    if (curAudio === 'story' && audioEl.duration) {
      storyScrubber.value = (audioEl.currentTime / audioEl.duration) * 100;
      storyCur.textContent = fmt(audioEl.currentTime);
      storyDur.textContent = fmt(audioEl.duration);
    }
  });
  audioEl.addEventListener('ended', syncAudio);
  storyScrubber.addEventListener('input', () => {
    if (curAudio !== 'story') return playTrack('story');
    if (audioEl.duration) audioEl.currentTime = (storyScrubber.value / 100) * audioEl.duration;
  });

  /* ---------- Pavilion 2: School Switcher ---------- */
  document.querySelectorAll('.school-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = SCHOOLS[btn.dataset.school];
      if (!s) return;
      document.querySelectorAll('.school-pill').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      document.getElementById('schoolImg').src = s.img;
      document.getElementById('schoolBadge').textContent = s.badge;
      document.getElementById('schoolTitle').textContent = s.title;
      document.getElementById('schoolSub').textContent = s.sub;
      document.getElementById('schoolDesc').textContent = s.desc;
      document.getElementById('schoolTags').innerHTML = s.tags.map((t) => `<span>${t}</span>`).join('');
    });
  });

  /* ---------- Pavilion 3: Yangke / Yinke Toggle & Fact-Check ---------- */
  const svgYang = document.getElementById('svgYang');
  const svgYin = document.getElementById('svgYin');
  const cutDemoCaption = document.getElementById('cutDemoCaption');

  document.querySelectorAll('.cut-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const isYang = btn.dataset.mode === 'yang';
      document.querySelectorAll('.cut-mode-btn').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      svgYang.hidden = !isYang;
      svgYin.hidden = isYang;
      cutDemoCaption.innerHTML = isYang
        ? '<strong>阳刻技法：</strong>保留图案轮廓线条，剪去线条之外的空白，做到“千刻不落，万剪不断”，线条精细秀雅。'
        : '<strong>阴刻技法：</strong>以大片红色色块为主体，在块面内部镂刻出图案线条与孔洞，视觉浑厚醒目，常用于蔚县点彩刻纸。';
    });
  });

  const factToggle = document.getElementById('factToggle');
  const factList = document.getElementById('factList');
  factToggle.addEventListener('click', () => {
    const open = factList.hidden;
    factList.hidden = !open;
    factToggle.setAttribute('aria-expanded', String(open));
    factToggle.textContent = open ? '🔍 收起权威非遗信源核查台账 ▴' : '🔍 查看权威非遗信源核查台账 ▾';
  });

  /* ---------- Pavilion 4: MINI-GAME 1 — Symmetric Paper-Cutting Studio ---------- */
  const foldCanvas = document.getElementById('foldCanvas');
  const unfoldCanvas = document.getElementById('unfoldCanvas');
  const fctx = foldCanvas.getContext('2d');
  const uctx = unfoldCanvas.getContext('2d');
  const cutModeTag = document.getElementById('cutModeTag');
  const cutCountTag = document.getElementById('cutCountTag');
  const cutUnfoldBtn = document.getElementById('cutUnfoldBtn');
  const cutExportRow = document.getElementById('cutExportRow');
  const stampRow = document.getElementById('stampRow');
  const cutStatus = document.getElementById('cutStatus');
  const wallCutStatus = document.getElementById('wallCutStatus');

  let folds = 6;
  let paperColor = '#C41E3A';
  let isUnfolded = false;
  let strokes = []; // Each stroke: { type: 'path'|'circle'|'diamond'|'crescent', pts/params }
  let drawing = false;
  let activeStroke = null;

  // Wedge geometry in 320x320 canvas: center (160, 275), radius 235, half-angle = PI / (folds * 2)
  const W_CX = 160;
  const W_CY = 278;
  const W_R = 232;

  function getHalfAngle() {
    return Math.PI / (folds * 2);
  }

  function drawWedgeMask(ctx, cx, cy, r, halfAng) {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, -Math.PI / 2 - halfAng, -Math.PI / 2 + halfAng);
    ctx.closePath();
  }

  function applyCutOp(ctx, op, scale = 1, originX = W_CX, originY = W_CY) {
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = '#000';
    ctx.strokeStyle = '#000';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (op.type === 'path' && op.pts.length > 0) {
      ctx.lineWidth = (op.size || 14) * scale;
      ctx.beginPath();
      op.pts.forEach((pt, idx) => {
        const x = originX + pt.dx * scale;
        const y = originY + pt.dy * scale;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      if (op.pts.length === 1) {
        ctx.arc(originX + op.pts[0].dx * scale, originY + op.pts[0].dy * scale, (op.size || 14) * 0.5 * scale, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.stroke();
      }
    } else if (op.type === 'circle') {
      ctx.beginPath();
      ctx.arc(originX + op.dx * scale, originY + op.dy * scale, op.r * scale, 0, Math.PI * 2);
      ctx.fill();
    } else if (op.type === 'diamond') {
      const cx = originX + op.dx * scale;
      const cy = originY + op.dy * scale;
      const rx = op.rx * scale;
      const ry = op.ry * scale;
      ctx.beginPath();
      ctx.moveTo(cx, cy - ry);
      ctx.lineTo(cx + rx, cy);
      ctx.lineTo(cx, cy + ry);
      ctx.lineTo(cx - rx, cy);
      ctx.closePath();
      ctx.fill();
    } else if (op.type === 'crescent') {
      const cx = originX + op.dx * scale;
      const cy = originY + op.dy * scale;
      const r = op.r * scale;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0.2, Math.PI * 1.15);
      ctx.quadraticCurveTo(cx + r * 0.25, cy + r * 0.1, cx + Math.cos(0.2) * r, cy + Math.sin(0.2) * r);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function renderFolded() {
    fctx.clearRect(0, 0, 320, 320);

    // Build paper wedge on offscreen canvas so destination-out only cuts the paper!
    const off = document.createElement('canvas');
    off.width = 320;
    off.height = 320;
    const octx = off.getContext('2d');

    const halfAng = getHalfAngle();
    drawWedgeMask(octx, W_CX, W_CY, W_R, halfAng);
    octx.fillStyle = paperColor;
    octx.fill();

    // Apply all cuts + active stroke
    strokes.forEach((op) => applyCutOp(octx, op));
    if (activeStroke) applyCutOp(octx, activeStroke);

    // Draw subtle paper-table backdrop on main canvas
    fctx.fillStyle = '#F6F1E9';
    fctx.fillRect(0, 0, 320, 320);

    // Dashed guide arc
    fctx.save();
    drawWedgeMask(fctx, W_CX, W_CY, W_R + 5, halfAng);
    fctx.strokeStyle = 'rgba(196, 30, 58, 0.22)';
    fctx.setLineDash([4, 4]);
    fctx.stroke();
    fctx.restore();

    // Composite cut red wedge with realistic paper shadow
    fctx.save();
    fctx.shadowColor = 'rgba(35, 31, 32, 0.22)';
    fctx.shadowBlur = 10;
    fctx.shadowOffsetY = 4;
    fctx.drawImage(off, 0, 0);
    fctx.restore();

    // Fold center axis label
    fctx.fillStyle = 'rgba(35, 31, 32, 0.45)';
    fctx.font = '11px "Microsoft YaHei", sans-serif';
    fctx.textAlign = 'center';
    fctx.fillText('▲ 折纸中心点（沿红纸边线/中间划动落剪）', W_CX, 306);

    cutCountTag.textContent = `已落剪：${strokes.length} 刀`;
  }

  function renderUnfoldedTo(targetCanvas, sizePx = 320, withLattice = true) {
    const ctx = targetCanvas.getContext('2d');
    const S = sizePx;
    const cx = S / 2;
    const cy = S / 2;
    const radius = S * 0.43;
    const scale = radius / W_R;

    ctx.clearRect(0, 0, S, S);

    // Sunlit Chinese Wooden Window Lattice Background
    if (withLattice) {
      const grad = ctx.createRadialGradient(cx, cy, S * 0.08, cx, cy, S * 0.65);
      grad.addColorStop(0, '#FFFDF7');
      grad.addColorStop(1, '#F2E7D5');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, S, S);

      ctx.strokeStyle = 'rgba(140, 88, 52, 0.22)';
      ctx.lineWidth = Math.max(2, S * 0.01);
      [0.2, 0.5, 0.8].forEach((f) => {
        ctx.beginPath(); ctx.moveTo(S * f, 0); ctx.lineTo(S * f, S); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, S * f); ctx.lineTo(S, S * f); ctx.stroke();
      });
    }

    // Build single carved half-wedge on offscreen
    const halfAng = getHalfAngle();
    const wedge = document.createElement('canvas');
    wedge.width = S;
    wedge.height = S;
    const wctx = wedge.getContext('2d');
    drawWedgeMask(wctx, cx, cy, radius, halfAng + 0.008);
    wctx.fillStyle = paperColor;
    wctx.fill();
    strokes.forEach((op) => applyCutOp(wctx, op, scale, cx, cy));

    // Mirror & tile 2 * folds times around center!
    const full = document.createElement('canvas');
    full.width = S;
    full.height = S;
    const flctx = full.getContext('2d');
    const step = (Math.PI * 2) / folds;

    for (let i = 0; i < folds; i++) {
      // Normal sector
      flctx.save();
      flctx.translate(cx, cy);
      flctx.rotate(i * step);
      flctx.drawImage(wedge, -cx, -cy);
      flctx.restore();

      // Mirrored sector (creates crisp symmetric folk motif!)
      flctx.save();
      flctx.translate(cx, cy);
      flctx.rotate(i * step + step * 0.5);
      flctx.scale(-1, 1);
      flctx.drawImage(wedge, -cx, -cy);
      flctx.restore();
    }

    ctx.save();
    ctx.shadowColor = 'rgba(35, 31, 32, 0.25)';
    ctx.shadowBlur = S * 0.03;
    ctx.shadowOffsetY = S * 0.012;
    ctx.drawImage(full, 0, 0);
    ctx.restore();
  }

  // Add starter demo cuts so even a 1-click user gets a gorgeous traditional flower!
  function seedStarterCuts() {
    strokes = [
      { type: 'diamond', dx: 0, dy: -118, rx: 14, ry: 26 },
      { type: 'crescent', dx: -26, dy: -168, r: 19 },
      { type: 'circle', dx: 24, dy: -182, r: 12 }
    ];
    renderFolded();
  }

  function getCanvasCoords(e) {
    const rect = foldCanvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const x = ((clientX - rect.left) / rect.width) * 320;
    const y = ((clientY - rect.top) / rect.height) * 320;
    return { dx: x - W_CX, dy: y - W_CY };
  }

  function startDraw(e) {
    if (isUnfolded) return;
    e.preventDefault();
    drawing = true;
    activeStroke = { type: 'path', size: 15, pts: [getCanvasCoords(e)] };
    renderFolded();
  }

  function moveDraw(e) {
    if (!drawing || isUnfolded) return;
    e.preventDefault();
    activeStroke.pts.push(getCanvasCoords(e));
    renderFolded();
  }

  function endDraw() {
    if (!drawing) return;
    drawing = false;
    if (activeStroke) {
      strokes.push(activeStroke);
      activeStroke = null;
      renderFolded();
      cutStatus.textContent = '继续涂划落剪，或点击“✨ 展开红纸”查看对称窗花！';
    }
  }

  foldCanvas.addEventListener('pointerdown', startDraw);
  foldCanvas.addEventListener('pointermove', moveDraw);
  window.addEventListener('pointerup', endDraw);

  document.querySelectorAll('.fold-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      folds = Number(btn.dataset.folds);
      document.querySelectorAll('.fold-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (isUnfolded) renderUnfoldedTo(unfoldCanvas, 320, true);
      else renderFolded();
    });
  });

  document.querySelectorAll('.swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      paperColor = btn.dataset.pcolor;
      document.querySelectorAll('.swatch').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (isUnfolded) renderUnfoldedTo(unfoldCanvas, 320, true);
      else renderFolded();
    });
  });

  document.querySelectorAll('.stamp-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (isUnfolded) return;
      const st = btn.dataset.stamp;
      const jitter = (Math.random() - 0.5) * 28;
      if (st === 'crescent') strokes.push({ type: 'crescent', dx: jitter, dy: -135 - Math.random() * 55, r: 17 });
      if (st === 'sawtooth') {
        strokes.push({ type: 'circle', dx: -30, dy: -210, r: 13 });
        strokes.push({ type: 'circle', dx: 30, dy: -210, r: 13 });
      }
      if (st === 'diamond') strokes.push({ type: 'diamond', dx: jitter * 0.5, dy: -85 - Math.random() * 50, rx: 13, ry: 22 });
      if (st === 'petal') strokes.push({ type: 'diamond', dx: 0, dy: -195, rx: 16, ry: 28 });
      renderFolded();
      cutStatus.textContent = '已添加传统民俗花刀，点击“✨ 展开红纸”看看效果！';
    });
  });

  document.getElementById('cutUndoBtn').addEventListener('click', () => {
    if (isUnfolded) return;
    strokes.pop();
    renderFolded();
  });

  document.getElementById('cutClearBtn').addEventListener('click', () => {
    strokes = [];
    setUnfoldedState(false);
    renderFolded();
    cutStatus.textContent = '已铺平全新红纸，请重新落剪！';
  });

  function setUnfoldedState(unfolded) {
    isUnfolded = unfolded;
    foldCanvas.hidden = unfolded;
    unfoldCanvas.hidden = !unfolded;
    stampRow.hidden = unfolded;
    cutExportRow.hidden = !unfolded;
    cutModeTag.textContent = unfolded ? `展开态 · ${folds} 瓣对称窗花已成！` : '折叠态 · 请在红纸扇面上划出剪痕';
    if (unfolded) {
      renderUnfoldedTo(unfoldCanvas, 320, true);
      cutStatus.textContent = '🎉 红纸展开！一朵独一无二的非遗对称窗花诞生啦！';
      if (wallCutStatus) wallCutStatus.textContent = `已完成 ${folds} 瓣窗花 ✓`;
    } else {
      renderFolded();
    }
  }

  cutUnfoldBtn.addEventListener('click', () => setUnfoldedState(true));
  document.getElementById('cutRefoldBtn').addEventListener('click', () => setUnfoldedState(false));

  document.getElementById('cutSavePngBtn').addEventListener('click', () => {
    const poster = document.getElementById('exportPosterCanvas');
    const pctx = poster.getContext('2d');
    const W = poster.width;
    const H = poster.height;

    pctx.fillStyle = '#FAF8F5';
    pctx.fillRect(0, 0, W, H);
    pctx.strokeStyle = '#C41E3A';
    pctx.lineWidth = 4;
    pctx.strokeRect(32, 32, W - 64, H - 64);

    // Render high-res 740x740 unfolded flower
    const flowerCanvas = document.createElement('canvas');
    flowerCanvas.width = 740;
    flowerCanvas.height = 740;
    renderUnfoldedTo(flowerCanvas, 740, true);
    pctx.drawImage(flowerCanvas, 80, 90);

    pctx.textAlign = 'center';
    pctx.fillStyle = '#C41E3A';
    pctx.font = 'bold 42px "Songti SC", "SimSun", serif';
    pctx.fillText(`一纸镂空 · ${folds} 瓣吉祥窗花`, W / 2, 920);

    pctx.fillStyle = '#4E4A4B';
    pctx.font = '24px "Microsoft YaHei", sans-serif';
    pctx.fillText('人类非物质文化遗产“中国剪纸”数字传习馆 · 指尖折剪作品', W / 2, 985);

    pctx.fillStyle = '#827B7D';
    pctx.font = '20px "Microsoft YaHei", sans-serif';
    pctx.fillText('马鞍山师范高等专科学校 · 作者：黄思佳（24301054）· 2026.12', W / 2, 1055);

    const a = document.createElement('a');
    a.href = poster.toDataURL('image/png');
    a.download = `我的非遗剪纸窗花_${folds}瓣.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    cutStatus.textContent = '✓ 你的专属高清窗花海报（PNG）已保存！';
  });

  seedStarterCuts();

  /* ---------- Pavilion 5: MINI-GAME 2 — 5-Round Heritage Quiz ---------- */
  const qPlayView = document.getElementById('quizPlayView');
  const qResultView = document.getElementById('quizResultView');
  const qProgress = document.getElementById('qProgress');
  const qCombo = document.getElementById('qCombo');
  const qScore = document.getElementById('qScore');
  const qBarFill = document.getElementById('qBarFill');
  const qBadge = document.getElementById('qBadge');
  const qQuestion = document.getElementById('qQuestion');
  const qOptions = document.getElementById('qOptions');
  const qFeedback = document.getElementById('qFeedback');
  const qNextBtn = document.getElementById('qNextBtn');
  const wallQuizStatus = document.getElementById('wallQuizStatus');

  let qIdx = 0;
  let score = 0;
  let combo = 0;
  let locked = false;

  function renderQuestion() {
    const item = QUIZ_BANK[qIdx];
    locked = false;
    qProgress.textContent = `第 ${qIdx + 1} / ${QUIZ_BANK.length} 关`;
    qCombo.textContent = `连击 ×${combo}`;
    qScore.textContent = `${score} 分`;
    qBarFill.style.width = `${((qIdx + 1) / QUIZ_BANK.length) * 100}%`;
    qBadge.textContent = item.badge;
    qQuestion.textContent = item.q;
    qFeedback.hidden = true;
    qNextBtn.hidden = true;

    qOptions.innerHTML = '';
    item.opts.forEach((optText, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'q-opt';
      b.textContent = optText;
      b.addEventListener('click', () => handleAnswer(idx, b));
      qOptions.appendChild(b);
    });
  }

  function handleAnswer(chosen, btnEl) {
    if (locked) return;
    locked = true;
    const item = QUIZ_BANK[qIdx];
    const allBtns = Array.from(qOptions.querySelectorAll('.q-opt'));
    allBtns.forEach((b) => (b.disabled = true));

    if (chosen === item.ans) {
      btnEl.classList.add('is-correct');
      score += 20;
      combo += 1;
      qFeedback.innerHTML = `<strong>✓ 回答正确！</strong>${item.note}`;
    } else {
      btnEl.classList.add('is-wrong');
      allBtns[item.ans].classList.add('is-correct');
      combo = 0;
      qFeedback.innerHTML = `<strong>✕ 再记一笔：</strong>${item.note}`;
    }

    qCombo.textContent = `连击 ×${combo}`;
    qScore.textContent = `${score} 分`;
    qFeedback.hidden = false;
    qNextBtn.hidden = false;
    qNextBtn.textContent = qIdx === QUIZ_BANK.length - 1 ? '查看我的匠人段位 🏆' : '进入下一关 →';
  }

  qNextBtn.addEventListener('click', () => {
    if (qIdx < QUIZ_BANK.length - 1) {
      qIdx += 1;
      renderQuestion();
    } else {
      qPlayView.hidden = true;
      qResultView.hidden = false;
      const rank =
        score >= 100
          ? { medal: '👑', title: '非遗剪纸宗师', desc: '五关全胜！你对南北流派、阴刻阳刻与非遗历史了如指掌，堪称当代剪纸传习标杆！' }
          : score >= 60
          ? { medal: '🏅', title: '巧手传习大师', desc: '表现优秀！你已掌握中国剪纸核心文化脉络，快去折剪工坊创作一朵专属窗花吧！' }
          : { medal: '✂', title: '剪纸文化新秀', desc: '初识纸韵！逛完流派馆与技法馆再来挑战，一定能轻松冲击满分宗师！' };
      document.getElementById('rankMedal').textContent = rank.medal;
      document.getElementById('rankTitle').textContent = rank.title;
      document.getElementById('rankScoreBig').textContent = `${score} 分`;
      document.getElementById('rankDesc').textContent = rank.desc;
      if (wallQuizStatus) wallQuizStatus.textContent = `${rank.title} (${score}分)`;
    }
  });

  document.getElementById('quizReplayBtn').addEventListener('click', () => {
    qIdx = 0;
    score = 0;
    combo = 0;
    qResultView.hidden = true;
    qPlayView.hidden = false;
    renderQuestion();
  });

  renderQuestion();

  /* ---------- Pavilion 6: Accessible Transcript Toggle ---------- */
  const storyScriptBtn = document.getElementById('storyScriptBtn');
  const storyScriptBox = document.getElementById('storyScriptBox');
  storyScriptBtn.addEventListener('click', () => {
    const open = storyScriptBox.hidden;
    storyScriptBox.hidden = !open;
    storyScriptBtn.setAttribute('aria-expanded', String(open));
    storyScriptBtn.textContent = open ? '收起无障碍完整文字稿 ▴' : '展开无障碍完整文字稿 ▾';
  });
})();
