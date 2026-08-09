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

const EMOJI_AVATARS = {
  agumon_line: {
    1: { name: '스파크', emoji: '🔥' },
    2: { name: '플레어', emoji: '⚡️' },
    3: { name: '인페르노', emoji: '🌋' },
    4: { name: '메테오', emoji: '☄️' },
    5: { name: '아스트랄', emoji: '✨' }
  },
  gabumon_line: {
    1: { name: '프리즈', emoji: '❄️' },
    2: { name: '글레이셔', emoji: '🧊' },
    3: { name: '아이스 브레이크', emoji: '🌊' },
    4: { name: '노바', emoji: '🌌' },
    5: { name: '폴라리스', emoji: '🌠' }
  },
  gatomon_line: {
    1: { name: '루미', emoji: '🌟' },
    2: { name: '아우라', emoji: '🌈' },
    3: { name: '세라핀', emoji: '🕊️' },
    4: { name: '천공', emoji: '☁️' },
    5: { name: '아크', emoji: '✨' }
  },
  pengmon_line: {
    1: { name: '글리츠', emoji: '🐧' },
    2: { name: '블리츠', emoji: '❄️' },
    3: { name: '코어', emoji: '💠' },
    4: { name: '서페이서', emoji: '🌬️' },
    5: { name: '오로라', emoji: '🌈' }
  }
};

function buildAvatarSvgMarkup(partnerId, stage, size = 160) {
  const partnerSpec = DIGIMON_DATA[partnerId] || DIGIMON_DATA.agumon_line;
  const stageSpec = partnerSpec.stages[stage] || partnerSpec.stages[1];
  const accent = stageSpec.color || '#38bdf8';
  const visualStage = Math.min(5, Math.max(1, stage || 1));
  const art = EMOJI_AVATARS[partnerId]?.[visualStage] || EMOJI_AVATARS.agumon_line[visualStage];
  const label = art.name;
  const emoji = art.emoji;

  return `
    <div style="position:relative;width:${size}px;height:${size}px;border-radius:28px;overflow:hidden;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at top left, rgba(255,255,255,0.35), transparent 35%), radial-gradient(circle at bottom right, rgba(255,255,255,0.12), transparent 30%), linear-gradient(135deg, ${accent}20, rgba(15,23,42,0.95)); border:2px solid ${accent}80; box-shadow: 0 18px 40px rgba(0,0,0,0.16);">
      <div style="position:absolute;inset:0;pointer-events:none; background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.14), transparent 55%);"></div>
      <div style="font-size:${Math.floor(size * 0.55)}px; line-height:1; text-shadow: 0 0 18px rgba(255,255,255,0.35), 0 0 30px ${accent};">${emoji}</div>
      <div style="position:absolute;bottom:10px;left:10px;padding:6px 10px;border-radius:999px;background:rgba(255,255,255,0.12);backdrop-filter: blur(4px);color:#fff;font-size:0.85rem;font-weight:700;letter-spacing:0.02em;">${label}</div>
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

async function resetExpGauge() {
  if (!currentUser || !currentUser.username) {
    alert('로그인 후에 성취감 게이지를 초기화할 수 있습니다.');
    return;
  }

  try {
    const res = await fetch('/api/routine/reset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: currentUser.username })
    });
    const data = await res.json();
    if (data.success) {
      currentUser = data.user;
      currentUser.stage = 1;
      currentUser.exp = 0;
      currentUser.completedQuests = [];
      currentLevelQuests = data.levelQuests || currentLevelQuests;
      localStorage.setItem('digimind_user', JSON.stringify(currentUser));
      renderDigivice();
      renderQuests(data.currentLevelKey || 1);
      alert('1단계 초보자 단계로 되돌리고 성취감 게이지를 초기화했습니다!');
    } else {
      console.warn('Reset API returned failure:', data);
      currentUser.stage = 1;
      currentUser.exp = 0;
      currentUser.completedQuests = [];
      localStorage.setItem('digimind_user', JSON.stringify(currentUser));
      renderDigivice();
      renderQuests(1);
      alert('서버 요청 실패로 로컬에서 1단계로 초기화했습니다.');
    }
  } catch (err) {
    console.error('Failed to reset exp gauge:', err);
    currentUser.stage = 1;
    currentUser.exp = 0;
    currentUser.completedQuests = [];
    localStorage.setItem('digimind_user', JSON.stringify(currentUser));
    renderDigivice();
    renderQuests(1);
    alert('네트워크 문제로 로컬에서 1단계 초보자 상태로 초기화했습니다.');
  }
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

// === PAGE 4: 2P BATTLE GAME === //
let battleRoomId = null;
let battleClientId = localStorage.getItem('digimind_battle_client') || null;
let battlePlayerSlot = null;
let battlePollingInterval = null;
let battleRoomState = null;
let aiBattleMode = false;
let aiBattleState = null;
let aiTurnTimer = null;

if (!battleClientId) {
  battleClientId = 'b_' + Math.random().toString(36).substring(2, 10);
  localStorage.setItem('digimind_battle_client', battleClientId);
}

function updateBattleStatus(text) {
  const statusElem = document.getElementById('battle-room-status');
  if (statusElem) statusElem.innerText = text;
}

function renderBattleRoom(room) {
  battleRoomState = room;
  const roomName = room?.id || '대기 중';
  const player1 = room?.players?.[1];
  const player2 = room?.players?.[2];
  const localPlayer = battlePlayerSlot ? room?.players?.[battlePlayerSlot] : null;
  const currentTurnLabel = room?.status === 'finished'
    ? '대결 종료'
    : room?.currentTurn === battlePlayerSlot
      ? '내 차례입니다'
      : '상대 차례입니다';

  document.getElementById('p1-fighter-name').innerText = player1 ? `${player1.username}` : '대기 중';
  document.getElementById('p2-fighter-name').innerText = player2 ? `${player2.username}` : '대기 중';
  document.getElementById('p1-status').innerText = player1 ? `${player1.hp} HP` : '준비 중';
  document.getElementById('p2-status').innerText = player2 ? `${player2.hp} HP` : '준비 중';
  document.getElementById('p1-hp').style.width = `${player1?.hp ?? 100}%`;
  document.getElementById('p2-hp').style.width = `${player2?.hp ?? 100}%`;

  const logElem = document.getElementById('combat-log');
  if (logElem) {
    logElem.innerHTML = (room?.log || []).slice(-6).map(item => `<p>${escapeHtml(item)}</p>`).join('');
  }

  if (battlePlayerSlot) {
    updateBattleStatus(`${roomName} · ${localPlayer ? localPlayer.username : '플레이어'} · ${currentTurnLabel}`);
  } else {
    updateBattleStatus(`${roomName} · ${room?.status === 'playing' ? '대결 중' : '대기 중'}`);
  }
}

function renderAIBattle() {
  const state = aiBattleState || {
    playerHp: 100,
    aiHp: 100,
    turn: 'player',
    log: ['🤖 AI 대전이 시작되었습니다. 당신의 차례입니다.']
  };

  aiBattleState = state;
  document.getElementById('p1-fighter-name').innerText = '나';
  document.getElementById('p2-fighter-name').innerText = 'AI 디지몬';
  document.getElementById('p1-status').innerText = `${state.playerHp} HP`;
  document.getElementById('p2-status').innerText = `${state.aiHp} HP`;
  document.getElementById('p1-hp').style.width = `${state.playerHp}%`;
  document.getElementById('p2-hp').style.width = `${state.aiHp}%`;

  const logElem = document.getElementById('combat-log');
  if (logElem) {
    logElem.innerHTML = state.log.slice(-6).map(item => `<p>${escapeHtml(item)}</p>`).join('');
  }

  updateBattleStatus(`AI 모드 · ${state.turn === 'player' ? '내 차례입니다' : 'AI 차례입니다'}`);
}

function startAIBattle() {
  clearTimeout(aiTurnTimer);
  aiBattleMode = true;
  aiBattleState = {
    playerHp: 100,
    aiHp: 100,
    turn: 'player',
    log: ['🤖 AI 대전이 시작되었습니다. 당신의 차례입니다.']
  };
  renderAIBattle();
}

function switchToOnlineBattle() {
  aiBattleMode = false;
  clearTimeout(aiTurnTimer);
  if (battleRoomId) {
    renderBattleRoom(battleRoomState || { id: battleRoomId, players: {}, status: 'waiting', currentTurn: 1, log: ['온라인 방 모드입니다.'] });
  } else {
    updateBattleStatus('온라인 방 대기 중');
    document.getElementById('p1-fighter-name').innerText = '대기 중';
    document.getElementById('p2-fighter-name').innerText = '대기 중';
    document.getElementById('p1-status').innerText = '준비 중';
    document.getElementById('p2-status').innerText = '준비 중';
    document.getElementById('p1-hp').style.width = '100%';
    document.getElementById('p2-hp').style.width = '100%';
    document.getElementById('combat-log').innerHTML = '<p>온라인 방을 만들고 다른 플레이어와 싸워보세요.</p>';
  }
}

async function createBattleRoom() {
  try {
    const res = await fetch('/api/battle/room', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    const data = await res.json();
    if (data.success) {
      battleRoomId = data.roomId;
      document.getElementById('battle-room-code').value = battleRoomId;
      updateBattleStatus(`방 생성됨: ${battleRoomId}`);
      await joinBattleRoom(true);
    }
  } catch (err) {
    console.error('Failed to create battle room:', err);
  }
}

async function joinBattleRoom(skipInput) {
  const roomId = skipInput ? battleRoomId : document.getElementById('battle-room-code').value.trim().toUpperCase();
  if (!roomId) {
    alert('방 코드를 먼저 입력하거나 방을 생성해주세요.');
    return;
  }

  try {
    const res = await fetch('/api/battle/join', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ roomId, clientId: battleClientId, username: currentUser?.nickname || '게스트' })
    });
    const data = await res.json();
    if (data.success) {
      battleRoomId = data.roomId;
      battlePlayerSlot = data.playerSlot;
      document.getElementById('battle-room-code').value = battleRoomId;
      renderBattleRoom(data.room);
      if (!battlePollingInterval) {
        battlePollingInterval = setInterval(pollBattleRoom, 700);
      }
    } else {
      alert(data.message || '방 참여에 실패했습니다.');
    }
  } catch (err) {
    console.error('Failed to join battle room:', err);
    alert('네트워크 오류로 방 참여에 실패했습니다.');
  }
}

function leaveBattleRoom() {
  if (aiBattleMode) {
    aiBattleMode = false;
    clearTimeout(aiTurnTimer);
    renderBattleRoom({
      id: null,
      players: { 1: null, 2: null },
      status: 'waiting',
      currentTurn: 1,
      log: ['AI 모드를 종료했습니다. 온라인 방으로 다시 갈 수 있습니다.']
    });
    updateBattleStatus('대기 중');
    return;
  }

  battleRoomId = null;
  battlePlayerSlot = null;
  battleRoomState = null;
  if (battlePollingInterval) {
    clearInterval(battlePollingInterval);
    battlePollingInterval = null;
  }
  renderBattleRoom({
    id: null,
    players: { 1: null, 2: null },
    status: 'waiting',
    currentTurn: 1,
    log: ['방을 나왔습니다. 다시 들어가세요.']
  });
  updateBattleStatus('대기 중');
}

async function pollBattleRoom() {
  if (!battleRoomId) return;
  try {
    const res = await fetch(`/api/battle/state/${battleRoomId}`);
    const data = await res.json();
    if (data.success) {
      renderBattleRoom(data.room);
    }
  } catch (err) {
    console.warn('Failed to poll battle room:', err);
  }
}

function runAIAttack() {
  if (!aiBattleMode || !aiBattleState) return;
  if (aiBattleState.playerHp <= 0 || aiBattleState.aiHp <= 0) return;

  const action = aiBattleState.aiHp < 30 ? 'special' : Math.random() > 0.4 ? 'special' : 'normal';
  const damage = action === 'special' ? 24 : 12;
  aiBattleState.playerHp = Math.max(0, aiBattleState.playerHp - damage);
  aiBattleState.log.push(`🤖 AI의 ${action === 'special' ? '필살 공격' : '일반 공격'}으로 당신에게 ${damage} 데미지를 입혔습니다.`);
  aiBattleState.turn = 'player';
  renderAIBattle();

  if (aiBattleState.playerHp <= 0) {
    aiBattleState.log.push('💀 AI의 승리입니다!');
    renderAIBattle();
  }
}

async function handleBattleAttack(action) {
  if (aiBattleMode) {
    if (!aiBattleState || aiBattleState.turn !== 'player') {
      alert('AI의 턴입니다. 잠시 기다리세요.');
      return;
    }
    if (aiBattleState.playerHp <= 0 || aiBattleState.aiHp <= 0) {
      return;
    }

    const damage = action === 'special' ? 24 : 12;
    aiBattleState.aiHp = Math.max(0, aiBattleState.aiHp - damage);
    aiBattleState.log.push(`⚔️ 당신의 ${action === 'special' ? '필살 공격' : '일반 공격'}으로 AI에게 ${damage} 데미지를 입혔습니다.`);
    aiBattleState.turn = 'ai';
    renderAIBattle();

    if (aiBattleState.aiHp <= 0) {
      aiBattleState.log.push('🎉 당신의 승리입니다!');
      renderAIBattle();
      return;
    }

    clearTimeout(aiTurnTimer);
    aiTurnTimer = setTimeout(() => runAIAttack(), 900);
    return;
  }

  if (!battleRoomId || !battlePlayerSlot) {
    alert('먼저 방에 들어가세요.');
    return;
  }

  try {
    const res = await fetch('/api/battle/attack', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ roomId: battleRoomId, clientId: battleClientId, playerSlot: battlePlayerSlot, action })
    });
    const data = await res.json();
    if (data.success) {
      renderBattleRoom(data.room);
    } else {
      alert(data.message || '공격을 처리하지 못했습니다.');
    }
  } catch (err) {
    console.error('Failed to attack:', err);
  }
}

async function resetBattle() {
  if (aiBattleMode) {
    startAIBattle();
    return;
  }

  if (!battleRoomId) {
    renderBattleRoom({
      id: null,
      players: { 1: null, 2: null },
      status: 'waiting',
      currentTurn: 1,
      log: ['방을 먼저 만든 뒤 다시 시작하세요.']
    });
    return;
  }

  try {
    const res = await fetch('/api/battle/reset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ roomId: battleRoomId })
    });
    const data = await res.json();
    if (data.success) {
      renderBattleRoom(data.room);
    }
  } catch (err) {
    console.error('Failed to reset battle:', err);
  }
}

function initBattleGame() {
  resetBattle();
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
