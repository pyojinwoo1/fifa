require('dotenv').config({ path: '.env.local' });

const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();
const port = 3001;
const path = require('path');
app.use(express.json());
app.use(cors({ origin: ['http://localhost:5173'], credentials: false }));
const PORT = process.env.PORT || 3001;

// --- Firebase Admin 초기화 ---
const admin = require('firebase-admin');
const saPath = process.env.GOOGLE_APPLICATION_CREDENTIALS || './serviceAccountKey.json';
const serviceAccount = require(path.resolve(saPath));
if (!admin.apps.length) {
  admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
}
const db = admin.firestore();

// (1) 후기 목록 조회: GET /api/reviews?playerName=손흥민
//  - playerName 없으면 최신순으로 일부(최대 100개)
//  - playerName 있으면 접두어(prefix) 검색: 손 → '손'으로 시작하는 이름
app.get('/api/reviews', async (req, res) => {
  try {
    const playerName = (req.query.playerName || '').trim();
    let ref = db.collection('playerReviews');

    if (playerName) {
      const prefix = playerName.toLowerCase();
      // playerNameLower 정렬 후 prefix 범위로 조회
      ref = ref.orderBy('playerNameLower').startAt(prefix).endAt(prefix + '\uf8ff');
    } else {
      ref = ref.orderBy('createdAt', 'desc');
    }

    const snap = await ref.limit(100).get();
    const items = snap.docs.map(d => {
      const data = d.data();
      return {
        id: d.id,
        seasonId: data.seasonId ?? null,
        playerName: data.playerName ?? '',
        review: data.review ?? '',
        imageUrl: data.imageUrl ?? null,
        videoUrl: data.videoUrl ?? null,
        // UI 호환용: date 문자열 + 숫자 카운트
        date: data.dateStr ?? (data.createdAt?.toDate()?.toISOString()?.slice(0,10) ?? ''),
        likes: data.likes ?? 0,
        dislikes: data.dislikes ?? 0,
        createdAt: data.createdAt?.toDate?.() ?? null,
      };
    });

    res.json({ items });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'internal' });
  }
});

// (2) 후기 작성: POST /api/reviews
// body: { seasonId, playerName, review, imageUrl, videoUrl }
app.post('/api/reviews', async (req, res) => {
  try {
    const { seasonId, playerName, review, imageUrl = null, videoUrl = null } = req.body || {};
    if (!playerName || !review || !seasonId) {
      return res.status(400).json({ error: 'seasonId, playerName, review are required' });
    }

    const now = admin.firestore.FieldValue.serverTimestamp();
    const dateStr = new Date().toISOString().slice(0, 10);

    const docRef = await db.collection('playerReviews').add({
      seasonId,
      playerName,
      playerNameLower: playerName.toLowerCase(),
      review,
      imageUrl,
      videoUrl,
      likes: 0,
      dislikes: 0,
      createdAt: now,
      dateStr,
    });

    const snap = await docRef.get();
    const data = snap.data();
    res.json({
      id: docRef.id,
      seasonId: data.seasonId,
      playerName: data.playerName,
      review: data.review,
      imageUrl: data.imageUrl,
      videoUrl: data.videoUrl,
      date: dateStr,
      likes: 0,
      dislikes: 0,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'internal' });
  }
});

// (3) 투표(추천/비추천) 반영: PATCH /api/reviews/:id/vote
// body: { likeDelta, dislikeDelta }  // 예) +1 / -1 등
app.patch('/api/reviews/:id/vote', async (req, res) => {
  try {
    const { likeDelta = 0, dislikeDelta = 0 } = req.body || {};
    const ref = db.collection('playerReviews').doc(req.params.id);
    await ref.update({
      likes: admin.firestore.FieldValue.increment(likeDelta),
      dislikes: admin.firestore.FieldValue.increment(dislikeDelta),
    });
    const snap = await ref.get();
    const d = snap.data() || {};
    res.json({ likes: d.likes ?? 0, dislikes: d.dislikes ?? 0 });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'internal' });
  }
});

// --- (기존에 있던 season 메타/프록시 라우트는 그대로 사용) ---


const NEXON_API_KEY = process.env.NEXON_API_KEY;
if (!NEXON_API_KEY) {
  throw new Error('NEXON_API_KEY 환경변수가 설정되어 있지 않습니다.');
}
const headers = { 'x-nxopen-api-key': NEXON_API_KEY };

app.use(cors());
app.use(express.json());

// 1. 닉네임으로 OUID 및 기본 정보 조회
app.get('/api/search', async (req, res) => {
  const nickname = req.query.nickname;
  if (!nickname) return res.status(400).json({ error: '닉네임이 필요합니다.' });
  try {
    const userRes = await axios.get(
      `https://open.api.nexon.com/fconline/v1/id?nickname=${encodeURIComponent(nickname)}`,
      { headers }
    );
    const ouid = userRes.data.ouid;
    const infoRes = await axios.get(
      `https://open.api.nexon.com/fconline/v1/user/basic?ouid=${ouid}`,
      { headers }
    );
    res.json({
      nickname: infoRes.data.nickname,
      level: infoRes.data.level,
      ouid,
    });
  } catch (err) {
    const status = err.response?.status || 500;
    const message = err.response?.data?.message || '유저 정보를 찾을 수 없습니다.';
    res.status(status).json({ error: message });
  }
});

// 2. 유저 경기 기록 목록 조회
app.get('/api/matches', async (req, res) => {
  const { ouid, matchtype = 50, offset = 0, limit = 10 } = req.query;
  if (!ouid) return res.status(400).json({ error: 'ouid가 필요합니다.' });
  try {
    const matchRes = await axios.get(
      `https://open.api.nexon.com/fconline/v1/user/match?ouid=${ouid}&matchtype=${matchtype}&offset=${offset}&limit=${limit}`,
      { headers }
    );
    res.json({ matches: matchRes.data });
  } catch (err) {
    const status = err.response?.status || 500;
    const message = err.response?.data?.message || '경기 기록을 불러올 수 없습니다.';
    res.status(status).json({ error: message });
  }
});

// 3. 경기 상세 정보 조회
app.get('/api/match-detail', async (req, res) => {
  const { matchid } = req.query;
  if (!matchid) return res.status(400).json({ error: 'matchid가 필요합니다.' });
  try {
    const detailRes = await axios.get(
      `https://open.api.nexon.com/fconline/v1/match-detail?matchid=${matchid}`,
      { headers }
    );
    res.json(detailRes.data);
  } catch (err) {
    const status = err.response?.status || 500;
    const message = err.response?.data?.message || '경기 상세 정보를 불러올 수 없습니다.';
    res.status(status).json({ error: message });
  }
});

// 4. 유저 최고 등급 통계 조회
app.get('/api/player-stats', async (req, res) => {
  const ouid = req.query.ouid;
  if (!ouid) return res.status(400).json({ error: 'ouid가 필요합니다.' });
  try {
    const statsRes = await axios.get(
      `https://open.api.nexon.com/fconline/v1/user/maxdivision?ouid=${ouid}`,
      { headers }
    );
    res.json(statsRes.data);
  } catch (err) {
    const status = err.response?.status || 500;
    const message = err.response?.data?.message || "플레이어 통계를 불러올 수 없습니다.";
    res.status(status).json({ error: message });
  }
});

// 5. 선수 능력치 타입 메타데이터
app.get('/api/spstatype-meta', async (req, res) => {
  try {
    const response = await axios.get(
      'https://open.api.nexon.com/static/fconline/meta/spstatype.json',
      { headers }
    );
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'spstatype.json을 불러올 수 없습니다.' });
  }
});

// 6. 선수 메타데이터 (spid + 시즌 ID 포함)
app.get('/api/spid-meta', async (req, res) => {
  try {
    const response = await axios.get('https://open.api.nexon.com/static/fconline/meta/spid.json');
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'spid.json을 불러올 수 없습니다.' });
  }
});

// 7. 포지션 메타데이터
app.get('/api/spposition-meta', async (req, res) => {
  try {
    const response = await axios.get('https://open.api.nexon.com/static/fconline/meta/spposition.json');
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'spposition.json을 불러올 수 없습니다.' });
  }
});

// 8. 시즌 메타데이터
app.get('/api/season-meta', async (req, res) => {
  try {
    const response = await axios.get('https://open.api.nexon.com/static/fconline/meta/seasonid.json');
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'seasonid.json을 불러올 수 없습니다.' });
  }
});

app.get('/api/division-meta', async (req, res) => {
  try {
    const response = await axios.get('https://open.api.nexon.com/static/fconline/meta/division.json');
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'division.json을 불러올 수 없습니다.' });
  }
});

app.listen(port, () => {
  console.log(`✅ 백엔드 서버가 http://localhost:${port} 에서 실행 중입니다.`);
});



//추가내용
app.get('/api/metadata/seasons', async (req, res) => {
  try {
    const response = await axios.get('https://open.api.nexon.com/static/fconline/meta/seasonid.json');
    res.json(response.data);
  } catch (err) {
    console.error('[시즌 정보 로딩 실패]', err.code || err.message);
    res.status(500).json({ error: '시즌 정보 로딩 실패', detail: err.message });
  }
});

app.get('/api/metadata/spposition', async (req, res) => {
  try {
    const response = await axios.get('https://open.api.nexon.com/static/fconline/meta/spposition.json');
    res.json(response.data);
  } catch (err) {
    console.error('[포지션 정보 로딩 실패]', err.code || err.message);
    res.status(500).json({ error: '포지션 정보 로딩 실패', detail: err.message });
  }
});

app.get('/proxy-image/:spid', async (req, res) => {
  const { spid } = req.params;
  const imageUrl = `https://fco.dn.nexoncdn.co.kr/live/externalAssets/common/playersAction/p${spid}.png`;

  try {
    const imageRes = await axios.get(imageUrl, {
      responseType: 'arraybuffer',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        'Referer': 'https://fconline.nexon.com/'
      }
    });

    res.set('Content-Type', 'image/png');
    res.send(imageRes.data);
  } catch (err) {
    console.error(`[이미지 로딩 실패: ${spid}]`, err.message);
    res.status(500).send('이미지 로딩 실패');
  }
});

app.get(`/proxy-inven-image/:spid`, async (req, res) => {
  const { spid } = req.params;
  const imageUrl = `https://static.inven.co.kr/image_2011/site_image/fifaonline4/playericon/pa${spid}.png?v=250701fix`;

  try {
    const imageRes = await axios.get(imageUrl, {
      responseType: 'arraybuffer',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        'Referer': 'https://inven.co.kr/'
      }
    });

    res.set('Content-Type', 'image/png');
    res.send(imageRes.data);
  } catch (err) {
    console.error(`[이미지 로딩 실패: ${spid}]`, err.message);
    res.status(500).send('이미지 로딩 실패'); 
  }
})

app.get('/proxy-season-image/:seasonId', async (req, res) => {
  const { seasonId } = req.params;
  const imageUrl = `https://static.inven.co.kr/image_2011/site_image/fifaonline4/seasonicon2/season_icon_${seasonId}.png?v=250701fix`;

  try {
    const imageRes = await axios.get(imageUrl, {
      responseType: 'arraybuffer',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        'Referer': 'https://inven.co.kr/',
      },
    });

    res.set('Content-Type', 'image/png');
    res.send(imageRes.data);
  } catch (err) {
    console.error(`[시즌 이미지 로딩 실패: ${seasonId}]`, err.message);
    res.status(500).send('시즌 이미지 로딩 실패');
  }
});