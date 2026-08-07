/* ==========================================================================
   DigiMind 2.0 Engine (app.js)
   - Multi-User Auth & Peer Profiles
   - Level-based Dynamic Quest Progression
   - Community Engine
   - 2-Player Canvas Tetris & Digimon Pixel Battle Minigames
   ========================================================================== */

const DIGIMON_DATA = {
  agumon_line: {
    name: "불꽃 아구몬 라인",
    stages: {
      1: { name: "코로몬", badge: "유년기 I", quote: "기지개 한 번으로 시원한 아침을 시작해봐!", color: "#f87171", icon: "🟡" },
      2: { name: "아구몬", badge: "성장기", quote: "이불 개기와 웃어보기 성공! 매일매일 더 강해지고 있어!", color: "#fbbf24", icon: "🦖" },
      3: { name: "그레이몬", badge: "성숙기", quote: "스트레칭과 30분 산책으로 당당한 마음의 뿔이 돋아났어!", color: "#f97316", icon: "🔥" },
      4: { name: "메탈그레이몬", badge: "완전체", quote: "단단해진 자존감의 날개! 어떠한 소외감도 날려버릴 힘!", color: "#38bdf8", icon: "🦾" },
      5: { name: "워그레이몬", badge: "궁극체", quote: "최고의 성취에 도달하셨습니다! 당신은 빛나는 용기의 전사!", color: "#eab308", icon: "⚔️" }
    }
  },
  gabumon_line: {
    name: "은빛 파피몬 라인",
    stages: {
      1: { name: "뿔몬", badge: "유년기 I", quote: "작은 물 한 잔으로 나를 아끼는 마음을 건네보아요.", color: "#60a5fa", icon: "💧" },
      2: { name: "파피몬", badge: "성장기", quote: "포근한 모피처럼 다정한 눈빛으로 오늘 하루를 칭찬해!", color: "#818cf8", icon: "🐺" },
      3: { name: "가루몬", badge: "성숙기", quote: "은빛 늑대의 질주! 바람을 쐬고 온 당신의 미소가 빛나요.", color: "#38bdf8", icon: "🌌" },
      4: { name: "워가루몬", badge: "완전체", quote: "스스로 일어서는 굳건한 발걸음! 거친 방황도 승리해요.", color: "#a855f7", icon: "🥊" },
      5: { name: "메탈가루몬", badge: "궁극체", quote: "차가운 세상 속을 뚫고 나온 전설의 영웅! 눈부신 도약!", color: "#06b6d4", icon: "🛡️" }
    }
  },
  gatomon_line: {
    name: "빛의 가트몬 라인",
    stages: {
      1: { name: "야옹몬", badge: "유년기 I", quote: "방 책상을 정돈하니 마음에 맑은 바람이 들어요.", color: "#f472b6", icon: "🐾" },
      2: { name: "플롯트몬", badge: "성장기", quote: "귀를 쫑긋! 가족에게 마음을 표현해 준 당신이 멋져요.", color: "#fb7185", icon: "🐶" },
      3: { name: "가트몬", badge: "성숙기", quote: "당신의 성취감이 신성한 반지처럼 빛납니다!", color: "#facc15", icon: "🐱" },
      4: { name: "엔젤우몬", badge: "완전체", quote: "빛나는 희망의 화살! 상처받았던 마음이 치유됩니다.", color: "#f43f5e", icon: "👼" },
      5: { name: "오파니몬", badge: "궁극체", quote: "자애로운 빛의 마법! 당신의 내일은 늘 축복받을 거예요.", color: "#a855f7", icon: "✨" }
    }
  },
  pengmon_line: {
    name: "따뜻한 펭몬 라인",
    stages: {
      1: { name: "뽀롱이", badge: "유년기 I", quote: "작은 방 한 켠을 정리하면 마음도 포근해져요.", color: "#60a5fa", icon: "🐧" },
      2: { name: "펭몬", badge: "성장기", quote: "따뜻한 미소로 오늘의 작은 한 걸음을 응원해요.", color: "#38bdf8", icon: "🧊" },
      3: { name: "킹펭몬", badge: "성숙기", quote: "차가운 바람도 당신의 흔들리지 않는 마음 앞에서는 부드러워져요.", color: "#f59e0b", icon: "❄️" },
      4: { name: "메탈펭몬", badge: "완전체", quote: "단단한 의지와 포근한 마음이 함께 빛나고 있어요.", color: "#0ea5e9", icon: "🛡️" },
      5: { name: "슈퍼펭몬", badge: "궁극체", quote: "당신의 오늘은 언제나 따뜻한 별빛처럼 빛날 거예요.", color: "#f43f5e", icon: "✨" }
    }
  }
};

const EVOLUTION_ART = {
  agumon_line: {
    1: {
      name: "코로몬",
      image: 'https://digimon.net/cimages/digimon/coromon.jpg'
    },
    2: {
      name: "아구몬",
      image: 'https://digimon.net/cimages/digimon/agumon.jpg'
    },
    3: {
      name: "그레이몬",
      image: 'https://digimon.net/cimages/digimon/greymon.jpg'
    }
  },
  gabumon_line: {
    1: {
      name: "뿔몬",
      image: 'https://digimon.net/cimages/digimon/tylomon.jpg'
    },
    2: {
      name: "파피몬",
      image: 'https://digimon.net/cimages/digimon/gabumon.jpg'
    },
    3: {
      name: "가루몬",
      image: 'https://digimon.net/cimages/digimon/garurumon.jpg'
    }
  },
  gatomon_line: {
    1: {
      name: "야옹몬",
      image: 'https://digimon.net/cimages/digimon/nyaromon.jpg'
    },
    2: {
      name: "플롯트몬",
      image: 'https://digimon.net/cimages/digimon/gatomon.jpg'
    },
    3: {
      name: "가트몬",
      image: 'https://digimon.net/cimages/digimon/gatomon.jpg'
    }
  },
  pengmon_line: {
    1: {
      name: "뽀롱이",
      image: 'https://digimon.net/cimages/digimon/monmon.jpg'
    },
    2: {
      name: "펭몬",
      image: 'https://digimon.net/cimages/digimon/penguinmon.jpg'
    },
    3: {
      name: "킹펭몬",
      image: 'https://digimon.net/cimages/digimon/kingpukamon.jpg'
    }
  }
};

function buildAvatarSvgMarkup(partnerId, stage, size = 160) {
  const partnerSpec = DIGIMON_DATA[partnerId] || DIGIMON_DATA.agumon_line;
  const stageSpec = partnerSpec.stages[stage] || partnerSpec.stages[1];
  const accent = stageSpec.color || '#38bdf8';
  const visualStage = Math.min(3, Math.max(1, stage || 1));
  const art = EVOLUTION_ART[partnerId]?.[visualStage] || EVOLUTION_ART.agumon_line[visualStage];
  const label = art.name;

  return `
    <div style="position:relative;width:${size}px;height:${size}px;border-radius:28px;overflow:hidden;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg, ${accent}28, rgba(255,255,255,0.08)); border:2px solid ${accent}66; box-shadow: inset 0 0 0 1px rgba(255,255,255,0.09);">
      <div style="position:absolute;inset:0;background:radial-gradient(circle at 20% 20%, rgba(255,255,255,0.16), transparent 55%); pointer-events:none;"></div>
      <img src="${art.image}" alt="${label}" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.onerror=null;this.src='data:image/svg+xml;charset=UTF-8,'+encodeURIComponent('<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'160\' height=\'160\'><rect width=\'160\' height=\'160\' rx=\'24\' fill=\'#0f172a\'/><text x=\'50%\' y=\'50%\' dominant-baseline=\'middle\' text-anchor=\'middle\' font-size=\'24\' fill=\'white\'>Digimon</text></svg>');" />
      <div style="position:absolute;bottom:8px;right:8px;padding:4px 7px;border-radius:999px;background:${accent}cc;color:#0f172a;font-size:10px;font-weight:700;letter-spacing:0.04em;">${label}</div>
    </div>
  `;
}

// Global App State
let currentUser = JSON.parse(localStorage.getItem('digimind_user')) || {
  username: "demo",
  nickname: "용기있는 코로몬",
  partnerId: "agumon_line",
  stage: 1,
  exp: 20,
  maxExp: 100,
  completedQuests: ["l1_q2"],
  customQuests: []
};

let currentLevelQuests = [];
let postsList = [];

// Sound Synth
class SoundFX {
  static init() { if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)(); }
  static playSuccess() {
    try {
      this.init();
      const osc = this.ctx.createOscillator(), gain = this.ctx.createGain(), now = this.ctx.currentTime;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.35);
    } catch (e) {}
  }
  static playEvolution() {
    try {
      this.init();
      const notes = [440, 554.37, 659.25, 880, 1108.73, 1318.51, 1760];
      const now = this.ctx.currentTime;
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
        osc.type = 'square'; osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.12, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.2);
        osc.connect(gain); gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.08); osc.stop(now + idx * 0.08 + 0.2);
      });
    } catch (e) {}
  }
}

// Dom Loaded Initialization
document.addEventListener('DOMContentLoaded', () => {
  updateUserStatusBar();
  loadRoutineData();
  fetchPeersList();
  fetchPosts();
  initBattleGame();
});

// === PAGE 1: AUTH & PEER PROFILES === //
function updateUserStatusBar() {
  const userTextElem = document.getElementById('logged-user-text');
  const btnAuthElem = document.getElementById('btn-auth-action');
  if (currentUser && currentUser.username) {
    userTextElem.innerText = `👤 ${currentUser.nickname} (Lv.${currentUser.stage})`;
    btnAuthElem.innerText = '로그아웃';
    btnAuthElem.onclick = handleLogout;
  } else {
    userTextElem.innerText = '👤 게스트 모드';
    btnAuthElem.innerText = '로그인';
    btnAuthElem.onclick = () => switchTab('auth');
  }
}

function toggleAuthMode(mode) {
  const btnLogin = document.getElementById('btn-show-login');
  const btnReg = document.getElementById('btn-show-register');
  const formLogin = document.getElementById('login-form');
  const formReg = document.getElementById('register-form');

  if (mode === 'login') {
    btnLogin.classList.add('active'); btnReg.classList.remove('active');
    formLogin.classList.remove('hidden'); formReg.classList.add('hidden');
  } else {
    btnReg.classList.add('active'); btnLogin.classList.remove('active');
    formReg.classList.remove('hidden'); formLogin.classList.add('hidden');
  }
}

async function handleLogin(e) {
  e.preventDefault();
  const username = document.getElementById('login-username').value;
  const password = document.getElementById('login-password').value;

  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (data.success) {
      currentUser = data.user;
      localStorage.setItem('digimind_user', JSON.stringify(currentUser));
      updateUserStatusBar();
      await loadRoutineData();
      alert(`환영합니다, ${currentUser.nickname}님!`);
      switchTab('routine');
    } else {
      alert(data.message || '로그인 실패');
    }
  } catch (err) {
    console.error('Login error:', err);
  }
}

async function handleRegister(e) {
  e.preventDefault();
  const username = document.getElementById('reg-username').value;
  const password = document.getElementById('reg-password').value;
  const nickname = document.getElementById('reg-nickname').value;
  const partnerId = document.getElementById('reg-partner').value;

  try {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, nickname, partnerId })
    });
    const data = await res.json();
    if (data.success) {
      alert(data.message);
      toggleAuthMode('login');
      document.getElementById('login-username').value = username;
      document.getElementById('login-password').value = password;
    } else {
      alert(data.message || '회원가입 실패');
    }
  } catch (err) {
    console.error('Register error:', err);
  }
}

function handleLogout() {
  localStorage.removeItem('digimind_user');
  currentUser = { username: "demo", nickname: "게스트 디지몬", partnerId: "agumon_line", stage: 1, exp: 0, maxExp: 100, completedQuests: [], customQuests: [] };
  updateUserStatusBar();
  loadRoutineData();
  alert('로그아웃 되었습니다.');
}

async function fetchPeersList() {
  try {
    const res = await fetch('/api/users/peers');
    const data = await res.json();
    if (data.success) {
      renderPeers(data.peers);
    }
  } catch (err) { console.error('Failed to fetch peers:', err); }
}

function renderPeers(peers) {
  const container = document.getElementById('peers-list');
  if (!container) return;

  container.innerHTML = peers.map(p => {
    const spec = DIGIMON_DATA[p.partnerId] || DIGIMON_DATA.agumon_line;
    const stageSpec = spec.stages[p.stage] || spec.stages[1];
    return `
      <div class="peer-card">
        <div class="peer-icon">${buildAvatarSvgMarkup(p.partnerId, p.stage, 72)}</div>
        <div class="peer-info">
          <h4>${escapeHtml(p.nickname)}</h4>
          <p>${stageSpec.name} (${stageSpec.badge})</p>
          <div style="font-size:0.75rem; color:#94a3b8; margin-top:2px;">EXP: ${p.exp}/${p.maxExp} | 완수 퀘스트: ${p.completedCount}개</div>
        </div>
      </div>
    `;
  }).join('');
}

// === PAGE 2: MY DIGIMON & LEVEL-BASED QUESTS === //
async function loadRoutineData() {
  if (!currentUser || !currentUser.username) return;
  try {
    const res = await fetch(`/api/routine/user/${currentUser.username}`);
    const data = await res.json();
    if (data.success) {
      currentUser = data.user;
      currentLevelQuests = data.levelQuests || [];
      localStorage.setItem('digimind_user', JSON.stringify(currentUser));
      renderDigivice();
      renderQuests(data.currentLevelKey);
    }
  } catch (err) { console.error('Error loading routine data:', err); }
}

function renderDigivice() {
  const { partnerId, stage, exp, maxExp } = currentUser;
  const partnerSpec = DIGIMON_DATA[partnerId] || DIGIMON_DATA.agumon_line;
  const currentStageSpec = partnerSpec.stages[stage] || partnerSpec.stages[1];

  const selectElem = document.getElementById('partner-select');
  if (selectElem) selectElem.value = partnerId;

  document.getElementById('avatar-stage-badge').innerText = currentStageSpec.badge;
  document.getElementById('avatar-name').innerText = `${currentStageSpec.name} (Lv.${stage})`;
  document.getElementById('avatar-quote').innerText = `"${currentStageSpec.quote}"`;

  const graphicBox = document.getElementById('avatar-graphic');
  if (graphicBox) {
    graphicBox.style.background = 'transparent';
    graphicBox.innerHTML = buildAvatarSvgMarkup(partnerId, stage, 160);
  }

  const expPercent = Math.min(100, Math.floor((exp / maxExp) * 100));
  document.getElementById('exp-text').innerText = `${exp} / ${maxExp} EXP (${expPercent}%)`;
  document.getElementById('exp-bar-fill').style.width = `${expPercent}%`;
}

function renderQuests(levelKey) {
  const questsContainer = document.getElementById('quests-list');
  const levelBadgeElem = document.getElementById('current-quest-level-badge');
  if (!questsContainer) return;

  if (levelBadgeElem) {
    levelBadgeElem.innerText = `${levelKey || Math.min(3, currentUser.stage)}단계 업그레이드 퀘스트`;
  }

  const allQuests = [...currentLevelQuests, ...(currentUser.customQuests || [])];
  const completedSet = new Set(currentUser.completedQuests || []);

  questsContainer.innerHTML = allQuests.map(q => {
    const isDone = completedSet.has(q.id);
    return `
      <div class="quest-item ${isDone ? 'completed' : ''}" onclick="toggleQuest('${q.id}', ${q.exp})">
        <div class="quest-left">
          <div class="quest-checkbox">${isDone ? '✓' : ''}</div>
          <span class="quest-title">${escapeHtml(q.title)}</span>
        </div>
        <span class="quest-exp-badge">+${q.exp} EXP</span>
      </div>
    `;
  }).join('');
}

async function toggleQuest(questId, expAmount) {
  try {
    const res = await fetch('/api/routine/toggle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: currentUser.username, questId, expAmount })
    });
    const data = await res.json();

    if (data.success) {
      currentUser = data.user;
      currentLevelQuests = data.levelQuests;
      localStorage.setItem('digimind_user', JSON.stringify(currentUser));
      renderDigivice();
      renderQuests(data.currentLevelKey);

      if (data.user.completedQuests.includes(questId)) {
        SoundFX.playSuccess();
      }

      if (data.evolved) {
        showEvolutionModal(data.previousStage, data.currentStage);
      }
    }
  } catch (err) { console.error('Failed to toggle quest:', err); }
}

async function addCustomQuest() {
  const inputElem = document.getElementById('custom-quest-input');
  const expElem = document.getElementById('custom-quest-exp');
  if (!inputElem || !inputElem.value.trim()) return;

  try {
    const res = await fetch('/api/routine/add-quest', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: currentUser.username, title: inputElem.value.trim(), exp: expElem.value })
    });
    const data = await res.json();
    if (data.success) {
      currentUser = data.user;
      inputElem.value = '';
      renderQuests(Math.min(3, currentUser.stage));
    }
  } catch (err) { console.error('Failed to add custom quest:', err); }
}

async function changePartnerLine(partnerId) {
  try {
    const res = await fetch('/api/routine/partner', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: currentUser.username, partnerId })
    });
    const data = await res.json();
    if (data.success) {
      currentUser = data.user;
      renderDigivice();
    }
  } catch (err) { console.error('Failed to change partner line:', err); }
}

function showEvolutionModal(prevStage, newStage) {
  SoundFX.playEvolution();
  const partnerSpec = DIGIMON_DATA[currentUser.partnerId] || DIGIMON_DATA.agumon_line;
  const prevSpec = partnerSpec.stages[prevStage] || partnerSpec.stages[1];
  const newSpec = partnerSpec.stages[newStage] || partnerSpec.stages[2];

  document.getElementById('evo-from-img').innerHTML = `<span style="font-size: 3rem;">${prevSpec.icon}</span>`;
  document.getElementById('evo-from-name').innerText = prevSpec.name;
  document.getElementById('evo-to-img').innerHTML = `<span style="font-size: 3.5rem;">${newSpec.icon}</span>`;
  document.getElementById('evo-to-name').innerText = `${newSpec.name} (${newSpec.badge})`;
  document.getElementById('evo-dialog').innerText = `"축하합니다! 성취감 100% 달성으로 ${newSpec.name}(으)로 진화하였으며, 다음 레벨 퀘스트 목록이 해금되었습니다!"`;

  document.getElementById('evolution-modal').classList.remove('hidden');
}

function closeEvolutionModal() {
  document.getElementById('evolution-modal').classList.add('hidden');
}

// === PAGE 3: COMMUNITY === //
async function fetchPosts() {
  try {
    const res = await fetch('/api/posts');
    const data = await res.json();
    if (data.success) {
      postsList = data.posts || [];
      renderPosts();
    }
  } catch (err) { console.error('Failed to fetch posts:', err); }
}

function renderPosts() {
  const postsContainer = document.getElementById('posts-feed');
  if (!postsContainer) return;

  postsContainer.innerHTML = postsList.map(post => {
    const partnerSpec = DIGIMON_DATA[post.partnerId] || DIGIMON_DATA.agumon_line;
    const stageSpec = partnerSpec.stages[post.avatarStage || 1] || partnerSpec.stages[1];

    return `
      <div class="post-card">
        <div class="post-header">
          <div class="post-avatar-icon" style="border-color:${stageSpec.color};">${buildAvatarSvgMarkup(post.partnerId, post.avatarStage || 1, 56)}</div>
          <div class="post-meta">
            <div class="author-name">${escapeHtml(post.author)} <span class="stage-badge" style="font-size:0.65rem; background:${stageSpec.color}; color:#000;">${stageSpec.name}</span></div>
            <div class="post-date">${formatDate(post.createdAt)}</div>
          </div>
        </div>
        <div class="post-body">${escapeHtml(post.content)}</div>
        <div class="reactions-bar">
          <button class="btn-react" onclick="reactPost('${post.id}', 'warm')">❤️ 따뜻해요 <span>${post.reactions?.warm || 0}</span></button>
          <button class="btn-react" onclick="reactPost('${post.id}', 'support')">👏 응원해요 <span>${post.reactions?.support || 0}</span></button>
          <button class="btn-react" onclick="reactPost('${post.id}', 'hello')">👋 인사해요 <span>${post.reactions?.hello || 0}</span></button>
        </div>
        <div class="comments-section">
          ${(post.comments || []).map(c => `
            <div class="comment-item">
              <span class="comment-author">${escapeHtml(c.author)}:</span>
              <span class="comment-text">${escapeHtml(c.content)}</span>
            </div>
          `).join('')}
          <div class="comment-input-row">
            <input type="text" id="comment-input-${post.id}" placeholder="따뜻한 댓글 작성..." onkeypress="if(event.key==='Enter') submitComment('${post.id}')" />
            <button class="btn-add-comment" onclick="submitComment('${post.id}')">작성</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function openPostModal() {
  document.getElementById('post-author-input').value = currentUser.nickname || "익명의 디지몬";
  document.getElementById('post-modal').classList.remove('hidden');
}
function closePostModal() { document.getElementById('post-modal').classList.add('hidden'); }

async function submitPost() {
  const contentInput = document.getElementById('post-content-input');
  if (!contentInput || !contentInput.value.trim()) return alert('내용을 입력해주세요.');

  try {
    const res = await fetch('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        author: currentUser.nickname,
        content: contentInput.value.trim(),
        avatarStage: currentUser.stage,
        partnerId: currentUser.partnerId
      })
    });
    const data = await res.json();
    if (data.success) {
      contentInput.value = '';
      closePostModal();
      postsList = data.posts;
      renderPosts();
    }
  } catch (err) { console.error('Failed submit post:', err); }
}

async function reactPost(postId, type) {
  try {
    const res = await fetch(`/api/posts/${postId}/react`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type })
    });
    const data = await res.json();
    if (data.success) {
      postsList = data.posts;
      renderPosts();
    }
  } catch (err) { console.error('Failed react post:', err); }
}

async function submitComment(postId) {
  const inputElem = document.getElementById(`comment-input-${postId}`);
  if (!inputElem || !inputElem.value.trim()) return;

  try {
    const res = await fetch(`/api/posts/${postId}/comment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ author: currentUser.nickname, content: inputElem.value.trim() })
    });
    const data = await res.json();
    if (data.success) {
      inputElem.value = '';
      postsList = data.posts;
      renderPosts();
    }
  } catch (err) { console.error('Failed comment post:', err); }
}

// === PAGE 4: 2P MINIGAME ENGINES (TETRIS & BATTLE) === //
function switchGameMode(mode) {
  const btnTetris = document.getElementById('btn-game-tetris');
  const btnBattle = document.getElementById('btn-game-battle');
  const viewTetris = document.getElementById('game-mode-tetris');
  const viewBattle = document.getElementById('game-mode-battle');

  if (mode === 'tetris') {
    btnTetris.classList.add('active'); btnBattle.classList.remove('active');
    viewTetris.classList.remove('hidden'); viewBattle.classList.add('hidden');
  } else {
    btnBattle.classList.add('active'); btnTetris.classList.remove('active');
    viewBattle.classList.remove('hidden'); viewTetris.classList.add('hidden');
  }
}

// Game 1: 2-Player Tetris Engine
let tetrisInterval = null;

function startTetrisGame() {
  const canvas1 = document.getElementById('tetris-p1');
  const canvas2 = document.getElementById('tetris-p2');
  if (!canvas1 || !canvas2) return;

  const ctx1 = canvas1.getContext('2d');
  const ctx2 = canvas2.getContext('2d');

  // Simple Tetris Boards (10x20)
  let p1Board = Array(20).fill(null).map(() => Array(10).fill(0));
  let p2Board = Array(20).fill(null).map(() => Array(10).fill(0));

  let p1Pos = { x: 4, y: 0 };
  let p2Pos = { x: 4, y: 0 };

  const drawBoard = (ctx, board, pos, color) => {
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, 240, 400);

    for (let r = 0; r < 20; r++) {
      for (let c = 0; c < 10; c++) {
        if (board[r][c]) {
          ctx.fillStyle = board[r][c];
          ctx.fillRect(c * 24, r * 20, 23, 19);
        }
      }
    }
    // Draw Active Falling Piece
    ctx.fillStyle = color;
    ctx.fillRect(pos.x * 24, pos.y * 20, 23, 19);
  };

  if (tetrisInterval) clearInterval(tetrisInterval);

  tetrisInterval = setInterval(() => {
    p1Pos.y = (p1Pos.y + 1) % 20;
    p2Pos.y = (p2Pos.y + 1) % 20;
    drawBoard(ctx1, p1Board, p1Pos, '#38bdf8');
    drawBoard(ctx2, p2Board, p2Pos, '#fb7185');
  }, 400);

  // Key controls: P1 (WASD), P2 (Arrow Keys)
  window.onkeydown = (e) => {
    // P1
    if (e.key === 'a' || e.key === 'A') p1Pos.x = Math.max(0, p1Pos.x - 1);
    if (e.key === 'd' || e.key === 'D') p1Pos.x = Math.min(9, p1Pos.x + 1);
    if (e.key === 's' || e.key === 'S') p1Pos.y = Math.min(19, p1Pos.y + 1);

    // P2
    if (e.key === 'ArrowLeft') p2Pos.x = Math.max(0, p2Pos.x - 1);
    if (e.key === 'ArrowRight') p2Pos.x = Math.min(9, p2Pos.x + 1);
    if (e.key === 'ArrowDown') p2Pos.y = Math.min(19, p2Pos.y + 1);
  };
}

// Game 2: 2P Digimon Pixel Battle Engine
let battleState = { p1Hp: 100, p2Hp: 100 };

function initBattleGame() {
  resetBattle();
}

function resetBattle() {
  battleState = { p1Hp: 100, p2Hp: 100 };
  document.getElementById('p1-hp').style.width = '100%';
  document.getElementById('p2-hp').style.width = '100%';
  document.getElementById('combat-log').innerHTML = `<p>⚔️ 대결이 준비되었습니다! 스킬을 발사하세요.</p>`;
}

function playerAttack(player, type) {
  if (battleState.p1Hp <= 0 || battleState.p2Hp <= 0) return;

  const dmg = type === 'special' ? Math.floor(Math.random() * 20 + 20) : Math.floor(Math.random() * 10 + 10);
  const logElem = document.getElementById('combat-log');

  if (player === 1) {
    battleState.p2Hp = Math.max(0, battleState.p2Hp - dmg);
    document.getElementById('p2-hp').style.width = `${battleState.p2Hp}%`;
    logElem.innerHTML = `<p>🔥 1P 전사(아구몬)가 ${type === 'special' ? '필살 불꽃발사' : '일반 공격'}로 ${dmg} 데미지를 입혔습니다!</p>` + logElem.innerHTML;

    if (battleState.p2Hp <= 0) {
      logElem.innerHTML = `<p style="color:#fbbf24; font-weight:bold;">🎉 1P 전사가 승리하였습니다!</p>` + logElem.innerHTML;
    }
  } else {
    battleState.p1Hp = Math.max(0, battleState.p1Hp - dmg);
    document.getElementById('p1-hp').style.width = `${battleState.p1Hp}%`;
    logElem.innerHTML = `<p>❄️ 2P 전사(파피몬)가 ${type === 'special' ? '필살 푸른화염' : '일반 공격'}로 ${dmg} 데미지를 입혔습니다!</p>` + logElem.innerHTML;

    if (battleState.p1Hp <= 0) {
      logElem.innerHTML = `<p style="color:#fbbf24; font-weight:bold;">🎉 2P 전사가 승리하였습니다!</p>` + logElem.innerHTML;
    }
  }
}

// Tab Switching
function switchTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));

  document.getElementById(`tab-${tabName}-btn`).classList.add('active');
  document.getElementById(`${tabName}-tab`).classList.add('active');
}

// Helpers
function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>"']/g, match => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[match]));
}
function formatDate(isoStr) {
  if (!isoStr) return '';
  const d = new Date(isoStr);
  return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
}
