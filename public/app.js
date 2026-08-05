/* ==========================================================================
   DigiMind Frontend Engine (app.js)
   - Digimon Evolution Line Specs
   - Quest & EXP Progress Tracker
   - Web Audio Sound FX Synth
   - REST API Data Persistence
   ========================================================================== */

// --- 1. DIGIMON EVOLUTION LINES DATA & SVG GRAPHICS --- //
const DIGIMON_DATA = {
  agumon_line: {
    name: "불꽃 아구몬 라인",
    stages: {
      1: { name: "코로몬", badge: "유년기 I", quote: "오늘도 기지개 한 번으로 시원한 아침을 시작해봐!", color: "#f87171", icon: "🟡" },
      2: { name: "아구몬", badge: "성장기", quote: "2분 산책 완수! 작은 용기가 매일 내 몸을 피어나게 만들어!", color: "#fbbf24", icon: "🦖" },
      3: { name: "그레이몬", badge: "성숙기", quote: "당신의 꾸준함이 그레이몬을 불러냈어요! 늠름한 마음의 뿔!", color: "#f97316", icon: "🔥" },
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
      1: { name: "야옹몬", badge: "유년기 I", quote: "방 청소를 하니 마음에 맑은 햇살이 드는 것 같아요.", color: "#f472b6", icon: "🐾" },
      2: { name: "플롯트몬", badge: "성장기", quote: "귀를 쫑긋! 가족들에게 말 한마디 전한 따뜻함에 감사해요.", color: "#fb7185", icon: "🐶" },
      3: { name: "가트몬", badge: "성숙기", quote: "당신의 성취감이 신성한 반지처럼 차올랐어요!", color: "#facc15", icon: "🐱" },
      4: { name: "엔젤우몬", badge: "완전체", quote: "빛나는 희망의 화살! 상처받았던 마음이 사르르 치유됩니다.", color: "#f43f5e", icon: "👼" },
      5: { name: "오파니몬", badge: "궁극체", quote: "자애로운 빛의 마법! 당신의 내일은 언제나 축복받을 것입니다.", color: "#a855f7", icon: "✨" }
    }
  }
};

const DEFAULT_QUESTS = [
  { id: "q1", title: "🚶‍♂️ 2분 산책 하기", exp: 20 },
  { id: "q2", title: "🙆‍♂️ 아침에 일어나서 기지개 켜기", exp: 15 },
  { id: "q3", title: "📱 스마트폰 5분간 안 보기", exp: 15 },
  { id: "q4", title: "🍚 집밥 먹기", exp: 20 },
  { id: "q5", title: "🗣️ 가족들에게 말 한마디 하기", exp: 25 },
  { id: "q6", title: "✨ 오늘 하루 잘했다고 스스로에게 칭찬하기", exp: 15 },
  { id: "q7", title: "🧹 방 청소하기", exp: 20 }
];

// State Variables
let appState = {
  routine: {
    partnerId: 'agumon_line',
    exp: 0,
    maxExp: 100,
    stage: 1,
    completedQuests: [],
    customQuests: []
  },
  posts: []
};

// --- 2. SOUND SYNTHESIZER (8-BIT WEB AUDIO API) --- //
class SoundFX {
  static init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  static playQuestSuccess() {
    try {
      this.init();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      
      const now = this.ctx.currentTime;
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
      osc.frequency.setValueAtTime(1046.50, now + 0.24); // C6

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.4);
    } catch (e) {
      console.log('Audio playback blocked');
    }
  }

  static playEvolutionFanfare() {
    try {
      this.init();
      const notes = [440, 554.37, 659.25, 880, 1108.73, 1318.51, 1760];
      const now = this.ctx.currentTime;
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);

        gain.gain.setValueAtTime(0.12, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.25);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.25);
      });
    } catch (e) {
      console.log('Audio playback blocked');
    }
  }
}

// --- 3. INITIALIZATION & DATA FETCHING --- //
document.addEventListener('DOMContentLoaded', () => {
  fetchAppData();
});

async function fetchAppData() {
  try {
    const res = await fetch('/api/data');
    const data = await res.json();
    if (data.success && data.data) {
      appState.routine = data.data.routine || appState.routine;
      appState.posts = data.data.posts || [];
      renderUI();
    }
  } catch (err) {
    console.error('Failed to fetch app data:', err);
  }
}

// --- 4. RENDER FUNCTIONS --- //
function renderUI() {
  renderDigivice();
  renderQuests();
  renderPosts();
}

function renderDigivice() {
  const { partnerId, stage, exp, maxExp } = appState.routine;
  const partnerSpec = DIGIMON_DATA[partnerId] || DIGIMON_DATA.agumon_line;
  const currentStageSpec = partnerSpec.stages[stage] || partnerSpec.stages[1];

  // Partner Selector dropdown update
  const selectElem = document.getElementById('partner-select');
  if (selectElem) selectElem.value = partnerId;

  // Name & Badge
  document.getElementById('avatar-stage-badge').innerText = currentStageSpec.badge;
  document.getElementById('avatar-name').innerText = currentStageSpec.name;
  document.getElementById('avatar-quote').innerText = `"${currentStageSpec.quote}"`;

  // Avatar Graphic Icon
  const graphicBox = document.getElementById('avatar-graphic');
  if (graphicBox) {
    graphicBox.style.background = `radial-gradient(circle, ${currentStageSpec.color}44, transparent 70%)`;
    graphicBox.innerHTML = `
      <div style="font-size: 4.8rem; filter: drop-shadow(0 0 10px ${currentStageSpec.color});">
        ${currentStageSpec.icon}
      </div>
    `;
  }

  // EXP Progress Bar
  const expPercent = Math.min(100, Math.floor((exp / maxExp) * 100));
  document.getElementById('exp-text').innerText = `${exp} / ${maxExp} EXP (${expPercent}%)`;
  document.getElementById('exp-bar-fill').style.width = `${expPercent}%`;
}

function renderQuests() {
  const questsContainer = document.getElementById('quests-list');
  if (!questsContainer) return;

  const allQuests = [...DEFAULT_QUESTS, ...(appState.routine.customQuests || [])];
  const completedSet = new Set(appState.routine.completedQuests || []);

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

function renderPosts() {
  const postsContainer = document.getElementById('posts-feed');
  if (!postsContainer) return;

  if (!appState.posts || appState.posts.length === 0) {
    postsContainer.innerHTML = `<div style="text-align: center; color: #94a3b8; padding: 40px;">아직 공유된 따뜻한 이야기가 없습니다. 첫 번째 이야기를 들려주세요! 🌿</div>`;
    return;
  }

  postsContainer.innerHTML = appState.posts.map(post => {
    const partnerSpec = DIGIMON_DATA[post.partnerId] || DIGIMON_DATA.agumon_line;
    const stageSpec = partnerSpec.stages[post.avatarStage || 1] || partnerSpec.stages[1];

    return `
      <div class="post-card">
        <div class="post-header">
          <div class="post-avatar-icon" style="border-color: ${stageSpec.color};">
            ${stageSpec.icon}
          </div>
          <div class="post-meta">
            <div class="author-name">${escapeHtml(post.author)} <span class="stage-badge" style="font-size: 0.65rem; background:${stageSpec.color}; color:#000;">${stageSpec.name}</span></div>
            <div class="post-date">${formatDate(post.createdAt)}</div>
          </div>
        </div>

        <div class="post-body">${escapeHtml(post.content)}</div>

        <div class="reactions-bar">
          <button class="btn-react" onclick="reactPost('${post.id}', 'warm')">
            ❤️ 따뜻해요 <span>${post.reactions?.warm || 0}</span>
          </button>
          <button class="btn-react" onclick="reactPost('${post.id}', 'support')">
            👏 응원해요 <span>${post.reactions?.support || 0}</span>
          </button>
          <button class="btn-react" onclick="reactPost('${post.id}', 'hello')">
            👋 인사해요 <span>${post.reactions?.hello || 0}</span>
          </button>
        </div>

        <!-- Comments Area -->
        <div class="comments-section">
          ${(post.comments || []).map(c => `
            <div class="comment-item">
              <span class="comment-author">${escapeHtml(c.author)}:</span>
              <span class="comment-text">${escapeHtml(c.content)}</span>
            </div>
          `).join('')}
          <div class="comment-input-row">
            <input type="text" id="comment-input-${post.id}" placeholder="따뜻한 댓글을 남겨보세요..." onkeypress="if(event.key==='Enter') submitComment('${post.id}')" />
            <button class="btn-add-comment" onclick="submitComment('${post.id}')">작성</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// --- 5. ACTION HANDLERS --- //

async function toggleQuest(questId, expAmount) {
  try {
    const res = await fetch('/api/routine/toggle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ questId, expAmount })
    });
    const data = await res.json();

    if (data.success) {
      appState.routine = data.routine;
      renderUI();

      if (!data.routine.completedQuests.includes(questId)) {
        // Unchecked
      } else {
        // Checked! Play sound
        SoundFX.playQuestSuccess();
      }

      // Check if Evolved
      if (data.evolved) {
        showEvolutionModal(data.previousStage, data.currentStage);
      }
    }
  } catch (err) {
    console.error('Failed to toggle quest:', err);
  }
}

async function addCustomQuest() {
  const inputElem = document.getElementById('custom-quest-input');
  const expElem = document.getElementById('custom-quest-exp');
  if (!inputElem || !inputElem.value.trim()) return;

  try {
    const res = await fetch('/api/routine/add-quest', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: inputElem.value.trim(), exp: expElem.value })
    });
    const data = await res.json();

    if (data.success) {
      appState.routine = data.routine;
      inputElem.value = '';
      renderQuests();
    }
  } catch (err) {
    console.error('Failed to add custom quest:', err);
  }
}

async function changePartnerLine(partnerId) {
  try {
    const res = await fetch('/api/routine/partner', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ partnerId })
    });
    const data = await res.json();
    if (data.success) {
      appState.routine = data.routine;
      renderDigivice();
    }
  } catch (err) {
    console.error('Failed to change partner line:', err);
  }
}

async function resetDailyRoutine() {
  if (!confirm('오늘의 루틴 완료 체크를 초기화하고 새로 시작할까요? (EXP/진화 단계는 유지됩니다)')) return;

  try {
    const res = await fetch('/api/routine/reset', { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      appState.routine = data.routine;
      renderUI();
    }
  } catch (err) {
    console.error('Failed to reset routine:', err);
  }
}

// Evolution Celebration Modal
function showEvolutionModal(prevStage, newStage) {
  SoundFX.playEvolutionFanfare();

  const partnerSpec = DIGIMON_DATA[appState.routine.partnerId] || DIGIMON_DATA.agumon_line;
  const prevSpec = partnerSpec.stages[prevStage] || partnerSpec.stages[1];
  const newSpec = partnerSpec.stages[newStage] || partnerSpec.stages[2];

  document.getElementById('evo-from-img').innerHTML = `<span style="font-size: 3rem;">${prevSpec.icon}</span>`;
  document.getElementById('evo-from-name').innerText = prevSpec.name;

  document.getElementById('evo-to-img').innerHTML = `<span style="font-size: 3.5rem;">${newSpec.icon}</span>`;
  document.getElementById('evo-to-name').innerText = `${newSpec.name} (${newSpec.badge})`;

  document.getElementById('evo-dialog').innerText = `"${newSpec.quote}"`;

  const modal = document.getElementById('evolution-modal');
  if (modal) modal.classList.remove('hidden');
}

function closeEvolutionModal() {
  const modal = document.getElementById('evolution-modal');
  if (modal) modal.classList.add('hidden');
}

// Community Post Modals & Submissions
function openPostModal() {
  const modal = document.getElementById('post-modal');
  if (modal) modal.classList.remove('hidden');
}

function closePostModal() {
  const modal = document.getElementById('post-modal');
  if (modal) modal.classList.add('hidden');
}

async function submitPost() {
  const authorInput = document.getElementById('post-author-input');
  const contentInput = document.getElementById('post-content-input');
  if (!contentInput || !contentInput.value.trim()) {
    alert('내용을 입력해주세요.');
    return;
  }

  try {
    const res = await fetch('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        author: authorInput.value.trim() || '익명의 은둔청년',
        content: contentInput.value.trim(),
        avatarStage: appState.routine.stage,
        partnerId: appState.routine.partnerId
      })
    });
    const data = await res.json();

    if (data.success) {
      contentInput.value = '';
      closePostModal();
      await fetchAppData();
    }
  } catch (err) {
    console.error('Failed to submit post:', err);
  }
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
      const idx = appState.posts.findIndex(p => p.id === postId);
      if (idx !== -1) {
        appState.posts[idx] = data.post;
        renderPosts();
      }
    }
  } catch (err) {
    console.error('Failed to react post:', err);
  }
}

async function submitComment(postId) {
  const inputElem = document.getElementById(`comment-input-${postId}`);
  if (!inputElem || !inputElem.value.trim()) return;

  try {
    const res = await fetch(`/api/posts/${postId}/comment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        author: '따뜻한 보탬이',
        content: inputElem.value.trim()
      })
    });
    const data = await res.json();
    if (data.success) {
      inputElem.value = '';
      const idx = appState.posts.findIndex(p => p.id === postId);
      if (idx !== -1) {
        appState.posts[idx] = data.post;
        renderPosts();
      }
    }
  } catch (err) {
    console.error('Failed to submit comment:', err);
  }
}

// Tab Switching Helper
function switchTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));

  if (tabName === 'routine') {
    document.getElementById('tab-routine-btn').classList.add('active');
    document.getElementById('routine-tab').classList.add('active');
  } else if (tabName === 'community') {
    document.getElementById('tab-community-btn').classList.add('active');
    document.getElementById('community-tab').classList.add('active');
  }
}

// Helpers
function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>"']/g, match => {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return map[match];
  });
}

function formatDate(isoStr) {
  if (!isoStr) return '';
  const date = new Date(isoStr);
  return `${date.getMonth() + 1}월 ${date.getDate()}일 ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`;
}
