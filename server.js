const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'store.json');
const BATTLE_ROOMS = {};

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// === LEVEL-BASED QUEST TEMPLATES (레벨 단계별 업그레이드 퀘스트) === //
const LEVEL_QUESTS = {
  1: [
    { id: "l1_q1", title: "�‍♂️ 아침에 일어나서 기지개 켜기", exp: 15 },
    { id: "l1_q2", title: "🧼 세수하고 얼굴에 물 한 번 튀기기", exp: 15 },
    { id: "l1_q3", title: "📱 스마트폰 5분간 내려놓기", exp: 15 },
    { id: "l1_q4", title: "☕ 간단히 따뜻한 물 한 잔 마시기", exp: 15 },
    { id: "l1_q5", title: "📝 오늘 하루에 감사한 일 하나 적어보기", exp: 15 }
  ],
  2: [
    { id: "l2_q1", title: "🛌 아침에 일어나서 이불을 깔끔하게 개기", exp: 20 },
    { id: "l2_q2", title: "🚶‍♂️ 10분 동안 가볍게 산책하기", exp: 20 },
    { id: "l2_q3", title: "🍽️ 식사 전에 손을 깨끗이 씻고 식사하기", exp: 20 },
    { id: "l2_q4", title: "💬 가족이나 친구에게 짧게 안부 메시지 보내기", exp: 20 },
    { id: "l2_q5", title: "🧹 책상 위 작은 정리 정돈하기", exp: 20 }
  ],
  3: [
    { id: "l3_q1", title: "🧘‍♂️ 아침에 5분간 스트레칭하기", exp: 25 },
    { id: "l3_q2", title: "📚 15분간 책 읽기 또는 차분한 시간 갖기", exp: 25 },
    { id: "l3_q3", title: "🌱 오늘 하루 목표를 3가지 적어보기", exp: 25 },
    { id: "l3_q4", title: "🍽️ 건강한 재료로 간단한 한 끼 준비하기", exp: 25 },
    { id: "l3_q5", title: "🧼 방 한 구석을 집중적으로 정리하고 환기하기", exp: 25 }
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

// 6. 성취감 게이지 초기화
app.post('/api/routine/reset', (req, res) => {
  const { username } = req.body;
  const store = readStore();
  const user = store.users.find(u => u.username === username);

  if (!user) {
    return res.status(404).json({ success: false, message: '유저를 찾을 수 없습니다.' });
  }

  user.stage = 1;
  user.exp = 0;
  user.completedQuests = [];
  writeStore(store);

  const currentLevelKey = Math.min(3, user.stage);
  const levelQuests = LEVEL_QUESTS[currentLevelKey] || LEVEL_QUESTS[1];

  res.json({
    success: true,
    user,
    levelQuests,
    currentLevelKey
  });
});

// 7. 커스텀 퀘스트 추가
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

// Two-Player Battle Multiplayer Endpoints
function generateRoomId() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

app.post('/api/battle/room', (req, res) => {
  const roomId = generateRoomId();
  BATTLE_ROOMS[roomId] = {
    id: roomId,
    players: {},
    status: 'waiting',
    currentTurn: 1,
    round: 1,
    log: ['대결 방이 생성되었습니다. 두 플레이어가 참가하면 바로 시작됩니다.'],
    createdAt: new Date().toISOString()
  };

  return res.json({ success: true, roomId });
});

app.post('/api/battle/join', (req, res) => {
  const { roomId, clientId, username } = req.body;
  const room = BATTLE_ROOMS[roomId];

  if (!room) {
    return res.status(404).json({ success: false, message: '존재하지 않는 방입니다.' });
  }

  if (room.players[1] && room.players[2]) {
    return res.status(400).json({ success: false, message: '이 방은 이미 가득 찼습니다.' });
  }

  const playerSlot = room.players[1] ? 2 : 1;
  room.players[playerSlot] = {
    clientId,
    username: username || `플레이어 ${playerSlot}`,
    slot: playerSlot,
    hp: 100,
    joinedAt: new Date().toISOString()
  };

  if (room.players[1] && room.players[2]) {
    room.status = 'playing';
    room.log.push('양쪽 플레이어가 모두 들어와 대결이 시작되었습니다.');
  } else {
    room.log.push(`${username || `플레이어 ${playerSlot}`}님이 방에 들어왔습니다.`);
  }

  return res.json({ success: true, roomId, playerSlot, room });
});

app.post('/api/battle/attack', (req, res) => {
  const { roomId, clientId, playerSlot, action } = req.body;
  const room = BATTLE_ROOMS[roomId];

  if (!room) {
    return res.status(404).json({ success: false, message: '존재하지 않는 방입니다.' });
  }

  const attacker = room.players[playerSlot];
  if (!attacker || attacker.clientId !== clientId) {
    return res.status(403).json({ success: false, message: '당신의 턴이 아니거나 권한이 없습니다.' });
  }

  if (room.status !== 'playing') {
    return res.status(400).json({ success: false, message: '대결이 아직 시작되지 않았습니다.' });
  }

  if (room.currentTurn !== playerSlot) {
    return res.status(400).json({ success: false, message: '상대방 차례입니다.' });
  }

  const defenderSlot = playerSlot === 1 ? 2 : 1;
  const defender = room.players[defenderSlot];
  const damage = action === 'special' ? 24 : 12;
  defender.hp = Math.max(0, defender.hp - damage);

  const actionName = action === 'special' ? '필살 공격' : '일반 공격';
  room.log.push(`${attacker.username}의 ${actionName}으로 ${defender.username}에게 ${damage} 데미지를 입혔습니다.`);
  room.currentTurn = defenderSlot;
  room.round += 1;

  if (defender.hp <= 0) {
    room.status = 'finished';
    room.winner = playerSlot;
    room.log.push(`${attacker.username}의 승리!`);
  }

  return res.json({ success: true, room });
});

app.post('/api/battle/reset', (req, res) => {
  const { roomId } = req.body;
  const room = BATTLE_ROOMS[roomId];

  if (!room) {
    return res.status(404).json({ success: false, message: '존재하지 않는 방입니다.' });
  }

  Object.values(room.players).forEach(player => {
    player.hp = 100;
  });
  room.status = 'playing';
  room.currentTurn = 1;
  room.round = 1;
  room.winner = null;
  room.log = ['대결이 다시 시작되었습니다.'];

  return res.json({ success: true, room });
});

app.get('/api/battle/state/:roomId', (req, res) => {
  const room = BATTLE_ROOMS[req.params.roomId];
  if (!room) {
    return res.status(404).json({ success: false, message: '존재하지 않는 방입니다.' });
  }
  return res.json({ success: true, room });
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
