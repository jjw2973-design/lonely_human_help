# 👾 디지루틴 (DigiMind) - 은둔고립청년을 위한 루틴 & 디지몬 진화 커뮤니티

일상의 작은 걸음(Small Wins)을 통해 건강한 루틴을 만들고, 성취감 게이지를 채워 나만의 디지몬 아바타를 진화시키며, 따뜻하고 안전한 커뮤니티에서 응원을 나누는 웹 애플리케이션입니다.

---

## 🚀 비주얼 스튜디오(VS Code)에서 실행 및 개발하는 방법

### 1. 준비 사항
- **Node.js**가 컴퓨터에 설치되어 있어야 합니다. (설치되어 있지 않다면 [nodejs.org](https://nodejs.org)에서 LTS 버전 다운로드)

### 2. VS Code에서 로컬 실행하기
1. Visual Studio Code에서 이 프로젝트 폴더 (`졸업작품` 또는 `digimind-routine`)를 엽니다.
2. 상단 메뉴에서 **터미널(Terminal) -> 새 터미널(New Terminal)**을 엽니다 (`Ctrl + ~`).
3. 필요한 라이브러리를 설치합니다:
   ```bash
   npm install
   ```
4. 서버를 실행합니다:
   ```bash
   npm start
   ```
5. 브라우저에서 아래 주소로 접속합니다:
   👉 **`http://localhost:3000`**

---

## 🌐 GitHub & Render.com에 무료 배포하는 방법

### 1단계: GitHub에 코드 올리기 (Git Push)
VS Code 터미널에서 다음 명령어들을 순서대로 입력합니다:

```bash
git init
git add .
git commit -m "Feat: 은둔고립청년 루틴 & 디지몬 진화 웹 앱 최초 구성"
git branch -M main
git remote add origin https://github.com/<본인의_깃허브_아이디>/digimind-routine.git
git push -u origin main
```

### 2단계: Render.com에 무료 웹 서비스 생성하기
1. [Render.com](https://render.com) 사이트에 접속하여 회원가입/로그인합니다.
2. Dashboard에서 **[New +]** 버튼을 누르고 **[Web Service]**를 선택합니다.
3. 방금 올린 GitHub 저장소 (`digimind-routine`)를 연결(Connect)합니다.
4. 아래 설정을 입력합니다:
   - **Name**: `digimind-routine` (원하는 서비스 이름)
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. 맨 아래 **[Create Web Service]** 버튼을 클릭합니다.

몇 분 후 배포가 완료되면 Render에서 생성된 URL이 발급됩니다:
🎉 **`https://digimind-routine.onrender.com`**

---

## 🌟 핵심 주요 기능

### 1. 하루의 건강한 루틴 & 디지몬 아바타 진화 탭
- **일일 추천 퀘스트**:
  - 🚶‍♂️ 2분 산책 하기 (+20 EXP)
  - 🙆‍♂️ 아침에 일어나서 기지개 켜기 (+15 EXP)
  - 📱 스마트폰 5분간 안 보기 (+15 EXP)
  - 🍚 집밥 먹기 (+20 EXP)
  - 🗣️ 가족들에게 말 한마디 하기 (+25 EXP)
  - ✨ 오늘 하루 잘했다고 스스로에게 칭찬하기 (+15 EXP)
  - 🧹 방 청소하기 (+20 EXP)
  - ➕ 나만의 커스텀 루틴 자유롭게 추가 기능
- **성취감 게이지 (EXP Gauge)**:
  - 퀘스트 체크 시 신나는 8-bit 효과음과 함께 게이지 상승!
  - 100% 달성 시 화려한 진화 연출(Flash & Sound)과 함께 다음 단계로 진화!
- **디지몬 성장 라인업**:
  - 💥 불꽃 아구몬 라인 (코로몬 ➔ 아구몬 ➔ 그레이몬 ➔ 메탈그레이몬 ➔ 워그레이몬)
  - 🐺 은빛 파피몬 라인 (뿔몬 ➔ 파피몬 ➔ 가루몬 ➔ 워가루몬 ➔ 메탈가루몬)
  - ✨ 빛의 가트몬 라인 (야옹몬 ➔ 플롯트몬 ➔ 가트몬 ➔ 엔젤우몬 ➔ 오파니몬)

### 2. 은둔고립청년 온기 커뮤니티 탭
- **익명 응원 소통**: 부담이나 평가 없는 안심 커뮤니티 공간
- **3종 감정 노크 버튼**: `❤️ 따뜻해요`, `👏 응원해요`, `👋 인사해요` 원클릭 마음 나누기
- **따뜻한 댓글 기능**: 작은 도전과 성취에 아늑한 응원 댓글 작성
