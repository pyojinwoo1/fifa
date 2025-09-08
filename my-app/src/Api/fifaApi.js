const BASE_URL = 'http://localhost:3001/api';

let playerMetaCache = null;
let positionMetaCache = null;
let divisionMetaCache = null;
let seasonMetaCache = null;
let playerStatTypeCache = null;

// 선수 메타데이터
export const getPlayerMeta = async () => {
  if (playerMetaCache) return playerMetaCache;
  const res = await fetch(`${BASE_URL}/spid-meta`);
  if (!res.ok) throw new Error('선수 메타데이터를 불러올 수 없습니다.');
  playerMetaCache = await res.json();
  return playerMetaCache;
};

// 포지션 메타데이터
export const getPositionMeta = async () => {
  if (positionMetaCache) return positionMetaCache;
  const res = await fetch(`${BASE_URL}/spposition-meta`);
  if (!res.ok) throw new Error('포지션 메타데이터를 불러올 수 없습니다.');
  positionMetaCache = await res.json();
  return positionMetaCache;
};

// 등급 메타데이터
export const getDivisionMeta = async () => {
  if (divisionMetaCache) return divisionMetaCache;
  const res = await fetch(`${BASE_URL}/division-meta`);
  if (!res.ok) throw new Error('강화 등급 메타데이터를 불러올 수 없습니다.');
  divisionMetaCache = await res.json();
  return divisionMetaCache;
};

// 시즌 메타데이터
export const getSeasonMeta = async () => {
  if (seasonMetaCache) return seasonMetaCache;
  const res = await fetch(`${BASE_URL}/season-meta`);
  if (!res.ok) throw new Error('시즌 메타데이터를 불러올 수 없습니다.');
  const data = await res.json();
  if (!Array.isArray(data) || !data[0]?.seasonImg) {
    console.warn("⚠️ seasonImg가 season-meta 응답에 포함되지 않았습니다.");
  }
  seasonMetaCache = data;
  return seasonMetaCache;
};

// 선수 능력치 타입 메타데이터
export const getPlayerStatTypeMeta = async () => {
  if (playerStatTypeCache) return playerStatTypeCache;
  const res = await fetch(`${BASE_URL}/spstatype-meta`);
  if (!res.ok) throw new Error('스탯 타입 메타데이터를 불러올 수 없습니다.');
  playerStatTypeCache = await res.json();
  return playerStatTypeCache;
};

// 플레이어 정보
export const fetchPlayerInfo = async (nickname) => {
  const res = await fetch(`${BASE_URL}/search?nickname=${encodeURIComponent(nickname)}`);
  if (!res.ok) throw new Error('플레이어 정보를 불러올 수 없습니다.');
  return await res.json();
};

// 플레이어 최고 등급
export const fetchPlayerStats = async (ouid) => {
  const res = await fetch(`${BASE_URL}/player-stats?ouid=${encodeURIComponent(String(ouid))}`);
  if (!res.ok) throw new Error('플레이어 통계를 불러올 수 없습니다.');
  return await res.json();
};

// 경기 상세 정보
export const fetchMatchDetail = async (matchid) => {
  const res = await fetch(`${BASE_URL}/match-detail?matchid=${encodeURIComponent(matchid)}`);
  if (!res.ok) throw new Error('경기 상세 정보를 불러올 수 없습니다.');
  return await res.json();
};

// 경기 히스토리
export const fetchMatchHistory = async (ouid, matchType, offset = 0, limit = 50) => {
  const res = await fetch(
    `${BASE_URL}/matches?ouid=${encodeURIComponent(String(ouid))}&matchtype=${matchType}&offset=${offset}&limit=${limit}`
  );
  if (!res.ok) throw new Error('경기 기록을 불러올 수 없습니다.');
  return await res.json();
};

// 선수 이미지 URL
export const getPlayerImageUrl = (spId) => {
  return `https://fco.dn.nexoncdn.co.kr/live/externalAssets/common/players/p${spId}.png`;
};

// 추가: 백엔드 프록시를 통해 넥슨 정적 메타데이터 요청
export async function fetchPlayers() {
  const res = await fetch(`${BASE_URL}/spid-meta`);
  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  return res.json();
}

export async function fetchSeasons() {
  const res = await fetch(`${BASE_URL}/season-meta`);
  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  return res.json();
}

export async function fetchPositions() {
  const res = await fetch(`${BASE_URL}/spposition-meta`);
  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  return res.json();
}
