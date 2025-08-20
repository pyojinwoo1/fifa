import React, { useEffect, useState } from "react";
import {
  fetchMatchHistory,
  fetchMatchDetail,
  getPlayerMeta,
  getPositionMeta,
  getSeasonMeta,
} from "../Api/fifaApi";
import PlayerDetailPopup from "./PlayerDetailPopup";

const POSITION_GROUP_MAP = {
  ST: "공격수", CF: "공격수", LF: "공격수", RF: "공격수", LS: "공격수", RS: "공격수",
  LW: "공격수", RW: "공격수",
  CAM: "미드필더", CM: "미드필더", CDM: "미드필더", RM: "미드필더", LM: "미드필더",
  LCM: "미드필더", RCM: "미드필더", LDM: "미드필더", RDM: "미드필더", LAM: "미드필더", RAM: "미드필더",
  CB: "수비수", LB: "수비수", RB: "수비수", LWB: "수비수", RWB: "수비수", LCB: "수비수", RCB: "수비수", SW: "수비수",
  GK: "골키퍼",
};

const POSITION_COLOR = {
  공격수: "#ef4444",
  미드필더: "#22c55e",
  수비수: "#3b82f6",
  골키퍼: "#fde047",
  기타: "#a3a3a3",
};

const POSITION_ORDER = [
  "ST", "CF", "LF", "RF", "LS", "RS", "LW", "RW",
  "CAM", "LAM", "RAM",
  "CM", "LCM", "RCM", "LM", "RM",
  "CDM", "LDM", "RDM",
  "CB", "LCB", "RCB", "LB", "LWB", "RB", "RWB", "SW", "GK"
];

const POSITION_PRIORITY = POSITION_ORDER.reduce((acc, pos, idx) => {
  acc[pos] = idx;
  return acc;
}, {});

const NUM_RECENT_MATCHES = 10;

const SquadSkeleton = () => (
  <div className="w-full h-full flex flex-col">
    {[...Array(11)].map((_, idx) => (
      <div
        key={idx}
        className="flex-1 flex flex-row items-center gap-[80px] py-0 px-4 bg-neutral-700 rounded-lg animate-pulse mb-[2px]"
        style={{ minHeight: 0 }}
      >
        <div
          className="rounded font-bold bg-neutral-600"
          style={{ minWidth: 60, height: 20 }}
        />
        <div className="flex-1 h-5 rounded bg-neutral-600" />
      </div>
    ))}
  </div>
);

const SquadList = ({ ouid }) => {
  const [squad, setSquad] = useState([]);
  const [loading, setLoading] = useState(true);
  const [popup, setPopup] = useState(null);

  useEffect(() => {
    const loadSquad = async () => {
      setLoading(true);
      try {
        const [matchHistory, playerMeta, positionMeta, seasonMeta] = await Promise.all([
          fetchMatchHistory(ouid, 50, 0, NUM_RECENT_MATCHES),
          getPlayerMeta(),
          getPositionMeta(),
          getSeasonMeta(),
        ]);

        const matchDetails = await Promise.all(
          matchHistory.matches.map((match) => {
            const matchId = typeof match === "string" ? match : match.matchId;
            return fetchMatchDetail(matchId);
          })
        );

        const statMap = {};
        let latestMatchPlayers = [];

        matchDetails.forEach((matchDetail) => {
          const myInfo = matchDetail.matchInfo.find(info => String(info.ouid) === String(ouid));
          if (!myInfo || !myInfo.player) return;
          latestMatchPlayers = myInfo.player;

          myInfo.player.forEach((player) => {
            if (player.spPosition === 28) return;
            const prev = statMap[player.spId] || {
              count: 0, goal: 0, assist: 0, shoot: 0, effectiveShoot: 0,
              passTry: 0, passSuccess: 0, dribbleTry: 0, dribbleSuccess: 0,
              intercept: 0, defending: 0, tackleTry: 0, tackle: 0,
              blockTry: 0, block: 0, yellowCards: 0, redCards: 0, spRating: 0,
            };
            const s = player.status || {};
            statMap[player.spId] = {
              count: prev.count + 1,
              goal: prev.goal + (s.goal || 0),
              assist: prev.assist + (s.assist || 0),
              shoot: prev.shoot + (s.shoot || 0),
              effectiveShoot: prev.effectiveShoot + (s.effectiveShoot || 0),
              passTry: prev.passTry + (s.passTry || 0),
              passSuccess: prev.passSuccess + (s.passSuccess || 0),
              dribbleTry: prev.dribbleTry + (s.dribbleTry || 0),
              dribbleSuccess: prev.dribbleSuccess + (s.dribbleSuccess || 0),
              intercept: prev.intercept + (s.intercept || 0),
              defending: prev.defending + (s.defending || 0),
              tackleTry: prev.tackleTry + (s.tackleTry || 0),
              tackle: prev.tackle + (s.tackle || 0),
              blockTry: prev.blockTry + (s.blockTry || 0),
              block: prev.block + (s.block || 0),
              yellowCards: prev.yellowCards + (s.yellowCards || 0),
              redCards: prev.redCards + (s.redCards || 0),
              spRating: prev.spRating + (s.spRating || 0),
            };
          });
        });

        const startingPlayers = latestMatchPlayers
          .filter((p) => p.spPosition !== 28)
          .slice(0, 11);

        const enriched = startingPlayers.map((player) => {
          const spId = player.spId;
          const meta = playerMeta.find((m) => String(m.id) === String(spId));
          const posMeta = positionMeta.find((pMeta) => pMeta.spposition === player.spPosition);
          const positionCode = posMeta?.descEng || posMeta?.desc || "";
          const positionName = posMeta?.desc || "";
          const group = POSITION_GROUP_MAP[positionCode] || "기타";
          const stats = statMap[spId] || {};
          const spRatingAvg = stats.count ? (stats.spRating / stats.count).toFixed(2) : "-";
          const seasonId = Number(String(spId).slice(0, 3));
          const season = seasonMeta.find((s) => Number(s.seasonId) === seasonId);

          return {
            spId,
            name: meta?.name || "이름 없음",
            positionCode,
            positionName,
            group,
            seasonImg: season?.seasonImg,
            status: {
              ...stats,
              spRating: spRatingAvg,
            },
          };
        });

        enriched.sort((a, b) => {
          const aPriority = POSITION_PRIORITY[a.positionCode] ?? 999;
          const bPriority = POSITION_PRIORITY[b.positionCode] ?? 999;
          if (aPriority !== bPriority) return aPriority - bPriority;
          return a.name.localeCompare(b.name);
        });

        setSquad(enriched);
      } catch (error) {
        console.error(error);
        setSquad([]);
      } finally {
        setLoading(false);
      }
    };

    if (ouid) {
      loadSquad();
    }
  }, [ouid]);

  if (loading) return <SquadSkeleton />;
  if (squad.length === 0) return <div className="text-gray-400">스쿼드 선수 정보를 불러올 수 없습니다.</div>;

  // 반응형: 모바일(sm 미만)에서는 padding/margin/높이 늘리고, 데스크탑(sm 이상)에서는 기존 스타일 유지
  const rowCount = squad.length || 11;
  const desktopRowHeight = `calc(100% / ${rowCount})`; // 데스크탑에서 균등 분배

  return (
    <div className="w-full h-full flex flex-col" style={{ minHeight: 0 }}>
      {squad.map((player) => (
        <div
          key={player.spId}
          onClick={() => setPopup(player)}
          className="
            flex flex-row items-center gap-[40px] bg-neutral-800 rounded-lg hover:bg-green-700 hover:text-white
            cursor-pointer transition px-4
            sm:h-[auto] sm:py-2 sm:mb-1
          "
          style={{
            height: desktopRowHeight,
            minHeight: 56, // 모바일에서 충분한 최소 높이 확보
            marginBottom: 8, // 모바일 간격 약간 추가
            paddingTop: 12,  // 모바일 위쪽 패딩
            paddingBottom: 12, // 모바일 아래쪽 패딩
            boxSizing: "border-box",
            flex: 1,
          }}
        >
          {/* 포지션 (왼쪽 고정) */}
          <span
            className="font-bold"
            style={{
              color: POSITION_COLOR[player.group] || POSITION_COLOR["기타"],
              minWidth: 40,
              display: "inline-block",
              fontSize: 16,
              letterSpacing: "0.01em",
              textAlign: "left",
            }}
          >
            {player.positionName}
          </span>

          {/* 선수명 + 시즌 이미지 */}
          <div className="flex flex-row items-center">
            {player.seasonImg && (
              <img
                src={player.seasonImg}
                alt="시즌"
                className="w-[26px] h-[20px] object-contain mr-[4px]"
                style={{ borderRadius: 4 }}
                draggable={false}
              />
            )}
            <span className="text-base" style={{ fontWeight: 600, fontSize: 16 }}>
              {player.name}
            </span>
          </div>
        </div>
      ))}

      {popup && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50"
          onClick={() => setPopup(null)}
        >
          <div onClick={(e) => e.stopPropagation()}>
            <PlayerDetailPopup player={popup} onClose={() => setPopup(null)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default SquadList;
