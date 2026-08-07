const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'store.json');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// === LEVEL-BASED QUEST TEMPLATES (레벨 단계별 업그레이드 퀘스트) === //
const LEVEL_QUESTS = {
  1: [
    { id: "l1_q1", title: "🚶‍♂️ 2분 산책 하기", exp: 20 },
    { id: "l1_q2", title: "🙆‍♂️ 아침에 일어나서 기지개 켜기", exp: 15 },
    { id: "l1_q3", title: "📱 스마트폰 5분간 안 보기", exp: 15 },
    { id: "l1_q4", title: "🍚 집밥 맛있게 먹기", exp: 20 },
    { id: "l1_q5", title: "🗣️ 가족들에게 안부 말 한마디 하기", exp: 25 },
    { id: "l1_q6", title: "✨ 오늘 하루 잘했다고 스스로에게 칭찬하기", exp: 15 },
    { id: "l1_q7", title: "🧹 방 책상 정리하기", exp: 20 }
  ],
  2: [
    { id: "l2_q1", title: "🚶‍♂️ 10분 동안 햇살 받으며 산책하기", exp: 25 },
    { id: "l2_q2", title: "🛌 아침에 일어나서 이불 깔끔하게 개기", exp: 20 },
    { id: "l2_q3", title: "📱 스마트폰 15분간 두고 거실 나가기", exp: 20 },
    { id: "l2_q4", title: "😊 거울을 보고 자신에게 한번 크게 웃어보기", exp: 20 },
    { id: "l2_q5", title: "🍵 가족이나 나 자신에게 따뜻한 차 한 잔 대접하기", exp: 25 },
    { id: "l2_q6", title: "📝 오늘 내가 감사했던 한 가지 적어보기", exp: 20 },
    { id: "l2_q7", title: "🧹 방 바닥 청소기 밀기 또는 닦기", exp: 25 }
  ],
  3: [
    { id: "l3_q1", title: "🚶‍♂️ 30분 야외 산책 또는 가벼운 러닝하기", exp: 35 },
    { id: "l3_q2", title: "🧘‍♂️ 아침에 일어나서 5분간 전신 스트레칭하기", exp: 30 },
    { id: "l3_q3", title: "📱 스마트폰 30분간 멀리하고 독서나 음악 감상하기", exp: 30 },
    { id: "l3_q4", title: "💬 가족이나 친구와 5분 동안 깊은 대화 나누기", exp: 35 },
    { id: "l3_q5", title: "🥗 직접 가벼운 요리나 집밥 차려먹기", exp: 30 },
    { id: "l3_q6", title: "🌟 나만의 버킷리스트와 내일의 작은 계획 작성하기", exp: 30 },
    { id: "l3_q7", title: "🧹 방 전체 창문 열고 대청소 및 환기하기", exp: 35 }
  ]
};

// Store Manager
function normalizeStore(data = {}) {
  const base = data && typeof data === 'object' ? data : {};
  const users = Array.isArray(base.users) ? base.users : [];
  const posts = Array.isArray(base.posts) ? base.posts : [];

  if (users.length === 0 && base.routine && typeof base.routine === 'object') {
    const routine = base.routine;
    users.push({
      username: routine.username || 'demo',
      password: routine.password || '123',
      nickname: routine.nickname || '용기있는 코로몬',
      partnerId: routine.partnerId || 'agumon_line',
      stage: routine.stage || 1,
      exp: routine.exp || 0,
      maxExp: routine.maxExp || 100,
      completedQuests: Array.isArray(routine.completedQuests) ? routine.completedQuests : [],
      customQuests: Array.isArray(routine.customQuests) ? routine.customQuests : []
    });
  }

  return { ...base, users, posts };
}

function ensureStore() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  if (!fs.existsSync(DATA_FILE)) {
    const defaultData = {
      users: [
        {
          username: "demo",
          password: "123",
          nickname: "용기있는 코로몬",
          partnerId: "agumon_line",
          stage: 1,
          exp: 20,
          maxExp: 100,
          completedQuests: ["l1_q2"],
          customQuests: [{ id: "cq_1", title: "창문 열고 하늘 바라보기", exp: 15 }]
        },
        {
          username: "hope",
          password: "123",
          nickname: "은빛 가루몬",
          partnerId: "gabumon_line",
          stage: 3,
          exp: 60,
          maxExp: 100,
          completedQuests: ["l3_q1", "l3_q2"],
          customQuests: []
        }
      ],
      posts: [
        {
          id: "post_1",
          author: "용기있는 코로몬",
          partnerId: "agumon_line",
          avatarStage: 1,
          content: "오늘 1단계 퀘스트로 기지개 켜기를 수행했어요! 작지만 뿌듯한 아침입니다.",
          createdAt: new Date().toISOString(),
          reactions: { warm: 5, support: 8, hello: 3 },
          comments: []
        }
      ]
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2), 'utf-8');
    return;
  }

  try {
    const raw = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.users) || !Array.isArray(raw.posts)) {
      const normalized = normalizeStore(raw);
      fs.writeFileSync(DATA_FILE, JSON.stringify(normalized, null, 2), 'utf-8');
    }
  } catch (err) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ users: [], posts: [] }, null, 2), 'utf-8');
  }
}

function readStore() {
  ensureStore();
  try {
    return normalizeStore(JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8')));
  } catch (err) {
    return { users: [], posts: [] };
  }
}

function writeStore(data) {
  ensureStore();
  const normalized = normalizeStore(data);
  fs.writeFileSync(DATA_FILE, JSON.stringify(normalized, null, 2), 'utf-8');
}

// === AUTH APIs === //

// 1. 회원가입
app.post('/api/auth/register', (req, res) => {
  const { username, password, nickname, partnerId } = req.body;
  if (!username || !password || !nickname) {
    return res.status(400).json({ success: false, message: '아이디, 비밀번호, 닉네임을 모두 입력해주세요.' });
  }

  const store = readStore();
  if (store.users.some(u => u.username === username)) {
    return res.status(400).json({ success: false, message: '이미 존재하는 아이디입니다.' });
  }

  const newUser = {
    username: username.trim(),
    password: password.trim(),
    nickname: nickname.trim(),
    partnerId: partnerId || 'agumon_line',
    stage: 1,
    exp: 0,
    maxExp: 100,
    completedQuests: [],
    customQuests: []
  };

  store.users.push(newUser);
  writeStore(store);

  res.json({ success: true, user: newUser, message: '회원가입에 성공했습니다! 로그인해 주세요.' });
});

// 2. 로그인
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const store = readStore();
  const user = store.users.find(u => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({ success: false, message: '아이디 또는 비밀번호가 일치하지 않습니다.' });
  }

  res.json({ success: true, user });
});

// 3. 동료 프로필 리스트 (다른 유저들의 디지몬 상태/EXP/칭호 구경)
app.get('/api/users/peers', (req, res) => {
  const store = readStore();
  const peers = store.users.map(u => ({
    nickname: u.nickname,
    partnerId: u.partnerId,
    stage: u.stage,
    exp: u.exp,
    maxExp: u.maxExp,
    completedCount: (u.completedQuests || []).length
  }));
  res.json({ success: true, peers });
});

// === ROUTINE & DYNAMIC QUEST APIs === //

// 4. 레벨별 퀘스트 템플릿 & 유저 상태 조회
app.get('/api/routine/user/:username', (req, res) => {
  const { username } = req.params;
  const store = readStore();
  const user = store.users.find(u => u.username === username);

  if (!user) {
    return res.status(404).json({ success: false, message: '유저를 찾을 수 없습니다.' });
  }

  const currentLevelKey = Math.min(3, user.stage); // 1, 2, 3 단계 퀘스트
  const levelQuests = LEVEL_QUESTS[currentLevelKey] || LEVEL_QUESTS[1];

  res.json({
    success: true,
    user,
    levelQuests,
    currentLevelKey
  });
});

// 5. 퀘스트 토글 & 성취감 상승 & 단계별 레벨업
app.post('/api/routine/toggle', (req, res) => {
  const { username, questId, expAmount } = req.body;
  const store = readStore();
  const user = store.users.find(u => u.username === username);

  if (!user) {
    return res.status(404).json({ success: false, message: '유저를 찾을 수 없습니다.' });
  }

  const isCompleted = user.completedQuests.includes(questId);
  let evolvedJustNow = false;
  let previousStage = user.stage;

  if (isCompleted) {
    // 취소
    user.completedQuests = user.completedQuests.filter(id => id !== questId);
    user.exp = Math.max(0, user.exp - expAmount);
  } else {
    // 완료
    user.completedQuests.push(questId);
    user.exp += expAmount;

    // 성취감 게이지 100% 도달 시 레벨업/진화!
    if (user.exp >= user.maxExp) {
      if (user.stage < 5) { // 최대 5단계 (궁극체)
        user.stage += 1;
        user.exp = user.exp - user.maxExp; // 이월 EXP
        user.completedQuests = []; // 새 단계 도달 시 새로운 퀘스트 도전을 위해 초기화
        evolvedJustNow = true;
      } else {
        user.exp = user.maxExp;
      }
    }
  }

  writeStore(store);

  const currentLevelKey = Math.min(3, user.stage);
  const levelQuests = LEVEL_QUESTS[currentLevelKey] || LEVEL_QUESTS[1];

  res.json({
    success: true,
    user,
    evolved: evolvedJustNow,
    previousStage,
    currentStage: user.stage,
    levelQuests,
    currentLevelKey
  });
});

// 6. 커스텀 퀘스트 추가
app.post('/api/routine/add-quest', (req, res) => {
  const { username, title, exp } = req.body;
  const store = readStore();
  const user = store.users.find(u => u.username === username);

  if (!user) return res.status(404).json({ success: false, message: '유저 없음' });

  const newQuest = {
    id: "cq_" + Date.now(),
    title: title.trim(),
    exp: Number(exp) || 15
  };
  user.customQuests.push(newQuest);
  writeStore(store);

  res.json({ success: true, user });
});

// 7. 파트너 디지몬 변경
app.post('/api/routine/partner', (req, res) => {
  const { username, partnerId } = req.body;
  const store = readStore();
  const user = store.users.find(u => u.username === username);

  if (user) {
    user.partnerId = partnerId;
    writeStore(store);
    res.json({ success: true, user });
  } else {
    res.status(404).json({ success: false });
  }
});

// === COMMUNITY APIs === //
app.get('/api/posts', (req, res) => {
  const store = readStore();
  res.json({ success: true, posts: store.posts });
});

app.post('/api/posts', (req, res) => {
  const { author, content, partnerId, avatarStage } = req.body;
  const store = readStore();

  const newPost = {
    id: "post_" + Date.now(),
    author: author || '익명의 은둔청년',
    partnerId: partnerId || 'agumon_line',
    avatarStage: avatarStage || 1,
    content: content.trim(),
    createdAt: new Date().toISOString(),
    reactions: { warm: 0, support: 0, hello: 0 },
    comments: []
  };

  store.posts.unshift(newPost);
  writeStore(store);

  res.json({ success: true, post: newPost, posts: store.posts });
});

app.post('/api/posts/:id/react', (req, res) => {
  const { id } = req.params;
  const { type } = req.body;
  const store = readStore();
  const post = store.posts.find(p => p.id === id);

  if (post && post.reactions[type] !== undefined) {
    post.reactions[type] += 1;
    writeStore(store);
    return res.json({ success: true, post, posts: store.posts });
  }
  res.status(400).json({ success: false });
});

app.post('/api/posts/:id/comment', (req, res) => {
  const { id } = req.params;
  const { author, content } = req.body;
  const store = readStore();
  const post = store.posts.find(p => p.id === id);

  if (post && content) {
    post.comments.push({
      id: "c_" + Date.now(),
      author: author || '따뜻한 동료',
      content: content.trim(),
      createdAt: new Date().toISOString()
    });
    writeStore(store);
    return res.json({ success: true, post, posts: store.posts });
  }
  res.status(400).json({ success: false });
});

// SPA Fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(` DigiMind 2.0 Multi-User Healing Server Running (Port: ${PORT})`);
  console.log(` Local URL: http://localhost:${PORT}`);
  console.log(`====================================================`);
});
