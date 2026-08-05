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

// 데이터 디렉터리 및 스토어 파일 존재 확인 및 기본값 생성
function ensureStore() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    const defaultData = {
      routine: {
        partnerId: 'agumon_line',
        exp: 0,
        maxExp: 100,
        stage: 1,
        completedQuests: [],
        customQuests: [],
        lastResetDate: new Date().toISOString().slice(0, 10)
      },
      posts: []
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2), 'utf-8');
  }
}

function readStore() {
  ensureStore();
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading store file:', err);
    return { routine: {}, posts: [] };
  }
}

function writeStore(data) {
  ensureStore();
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing store file:', err);
  }
}

// === REST API ENDPOINTS === //

// 1. 전체 데이터 조회
app.get('/api/data', (req, res) => {
  const store = readStore();
  res.json({ success: true, data: store });
});

// 2. 퀘스트 토글 (완료/해제) & 성취감 상승
app.post('/api/routine/toggle', (req, res) => {
  const { questId, expAmount } = req.body;
  const store = readStore();
  const routine = store.routine;

  const isCompleted = routine.completedQuests.includes(questId);
  let evolvedJustNow = false;
  let previousStage = routine.stage;

  if (isCompleted) {
    // 취소
    routine.completedQuests = routine.completedQuests.filter(id => id !== questId);
    routine.exp = Math.max(0, routine.exp - expAmount);
  } else {
    // 완료
    routine.completedQuests.push(questId);
    routine.exp += expAmount;

    // 성취감 게이지 100% 도달 시 진화!
    if (routine.exp >= routine.maxExp) {
      if (routine.stage < 5) { // 5단계(궁극체) 최고단계
        routine.stage += 1;
        routine.exp = routine.exp - routine.maxExp; // 이월 EXP
        evolvedJustNow = true;
      } else {
        routine.exp = routine.maxExp; // 최고단계 유지
      }
    }
  }

  writeStore(store);
  res.json({
    success: true,
    routine: store.routine,
    evolved: evolvedJustNow,
    previousStage: previousStage,
    currentStage: routine.stage
  });
});

// 3. 커스텀 퀘스트 추가
app.post('/api/routine/add-quest', (req, res) => {
  const { title, exp } = req.body;
  if (!title || title.trim() === '') {
    return res.status(400).json({ success: false, message: '퀘스트 제목을 입력해주세요.' });
  }

  const store = readStore();
  const newQuest = {
    id: 'cq_' + Date.now(),
    title: title.trim(),
    exp: Number(exp) || 15
  };
  store.routine.customQuests.push(newQuest);
  writeStore(store);

  res.json({ success: true, newQuest, routine: store.routine });
});

// 4. 아바타 파트너 변경
app.post('/api/routine/partner', (req, res) => {
  const { partnerId } = req.body;
  const store = readStore();
  store.routine.partnerId = partnerId;
  writeStore(store);

  res.json({ success: true, routine: store.routine });
});

// 5. 하루 루틴 초기화
app.post('/api/routine/reset', (req, res) => {
  const store = readStore();
  store.routine.completedQuests = [];
  store.routine.lastResetDate = new Date().toISOString().slice(0, 10);
  writeStore(store);

  res.json({ success: true, routine: store.routine });
});

// 6. 커뮤니티 글 작성
app.post('/api/posts', (req, res) => {
  const { author, content, avatarStage, partnerId } = req.body;
  if (!content || content.trim() === '') {
    return res.status(400).json({ success: false, message: '내용을 입력해주세요.' });
  }

  const store = readStore();
  const newPost = {
    id: 'post_' + Date.now(),
    author: author || '익명의 은둔청년',
    avatarStage: avatarStage || store.routine.stage,
    partnerId: partnerId || store.routine.partnerId,
    content: content.trim(),
    createdAt: new Date().toISOString(),
    reactions: { warm: 0, support: 0, hello: 0 },
    comments: []
  };

  store.posts.unshift(newPost);
  writeStore(store);

  res.json({ success: true, post: newPost });
});

// 7. 커뮤니티 글 감정 반응 (따뜻해요/응원해요/인사해요)
app.post('/api/posts/:id/react', (req, res) => {
  const { id } = req.params;
  const { type } = req.body; // 'warm' | 'support' | 'hello'

  const store = readStore();
  const post = store.posts.find(p => p.id === id);

  if (!post) {
    return res.status(404).json({ success: false, message: '게시글을 찾을 수 없습니다.' });
  }

  if (post.reactions[type] !== undefined) {
    post.reactions[type] += 1;
    writeStore(store);
    return res.json({ success: true, post });
  }

  res.status(400).json({ success: false, message: '잘못된 반응 타입입니다.' });
});

// 8. 커뮤니티 댓글 작성
app.post('/api/posts/:id/comment', (req, res) => {
  const { id } = req.params;
  const { author, content } = req.body;

  if (!content || content.trim() === '') {
    return res.status(400).json({ success: false, message: '댓글 내용을 입력해주세요.' });
  }

  const store = readStore();
  const post = store.posts.find(p => p.id === id);

  if (!post) {
    return res.status(404).json({ success: false, message: '게시글을 찾을 수 없습니다.' });
  }

  const newComment = {
    id: 'c_' + Date.now(),
    author: author || '따뜻한 보탬이',
    content: content.trim(),
    createdAt: new Date().toISOString()
  };

  post.comments.push(newComment);
  writeStore(store);

  res.json({ success: true, comment: newComment, post });
});

// Catch-all route to serve SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(` DigiMind Healing Server running on port ${PORT}`);
  console.log(` Local: http://localhost:${PORT}`);
  console.log(`====================================================`);
});
