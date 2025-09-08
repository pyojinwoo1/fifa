import React, { useState, useEffect } from "react";
import {
  fetchMatchHistory,
  fetchMatchDetail,
  getPlayerMeta,
  getPositionMeta,
  getSeasonMeta,
} from "../Api/fifaApi";
import PlayerDetailPopup from "./PlayerDetailPopup";
import 축구장 from "../assets/축구장.png";

// 강화 등급 이미지 import (1~13)
import 강화1 from "../assets/강화1.png";
import 강화2 from "../assets/강화2.png";
import 강화3 from "../assets/강화3.png";
import 강화4 from "../assets/강화4.png";
import 강화5 from "../assets/강화5.png";
import 강화6 from "../assets/강화6.png";
import 강화7 from "../assets/강화7.png";
import 강화8 from "../assets/강화8.png";
import 강화9 from "../assets/강화9.png";
import 강화10 from "../assets/강화10.png";
import 강화11 from "../assets/강화11.png";
import 강화12 from "../assets/강화12.png";
import 강화13 from "../assets/강화13.png";

const POSITION_COLOR = {
  공격수: "#ef4444",
  미드필더: "#22c55e",
  수비수: "#3b82f6",
  골키퍼: "#fde047",
  기타: "#a3a3a3",
};

const POSITION_GROUP_MAP = {
  ST: "공격수", CF: "공격수", LF: "공격수", RF: "공격수", LS: "공격수", RS: "공격수",
  LW: "공격수", RW: "공격수",
  CAM: "미드필더", CM: "미드필더", CDM: "미드필더", RM: "미드필더", LM: "미드필더",
  LCM: "미드필더", RCM: "미드필더", LDM: "미드필더", RDM: "미드필더", LAM: "미드필더", RAM: "미드필더",
  CB: "수비수", LB: "수비수", RB: "수비수", LWB: "수비수", RWB: "수비수", LCB: "수비수", RCB: "수비수", SW: "수비수",
  GK: "골키퍼",
};

const gridLayout = {
  ST: { row: 1, col: 4 },
  CF: { row: 2, col: 4 },
  RF: { row: 2, col: 5 },
  LF: { row: 2, col: 3 },
  RS: { row: 2, col: 5 },
  LS: { row: 2, col: 3 },
  RW: { row: 2, col: 7 },
  LW: { row: 2, col: 1 },
  CAM: { row: 3, col: 4 },
  RAM: { row: 3, col: 5 },
  LAM: { row: 3, col: 3 },
  RM: { row: 4, col: 7 },
  RCM: { row: 4, col: 5 },
  CM: { row: 4, col: 4 },
  LCM: { row: 4, col: 3 },
  LM: { row: 4, col: 1 },
  CDM: { row: 5, col: 4 },
  RDM: { row: 5, col: 5 },
  LDM: { row: 5, col: 3 },
  RB: { row: 6, col: 7 },
  RWB: { row: 6, col: 7 },
  RCB: { row: 6, col: 5 },
  CB: { row: 6, col: 4 },
  LCB: { row: 6, col: 3 },
  LB: { row: 6, col: 1 },
  LWB: { row: 6, col: 1 },
  SW: { row: 7, col: 4 },
  GK: { row: 8, col: 4 },
};

// 강화 등급 이미지 매핑 객체
const GRADE_IMAGES = {
  1: 강화1, 2: 강화2, 3: 강화3, 4: 강화4, 5: 강화5,
  6: 강화6, 7: 강화7, 8: 강화8, 9: 강화9, 10: 강화10,
  11: 강화11, 12: 강화12, 13: 강화13,
};

const PlayerImage = ({ player }) => {
  const pid = String(player.spId).slice(-6);
  const tryOrder = [
    `https://fco.dn.nexoncdn.co.kr/live/externalAssets/common/players/p${player.spId}.png`,
    `https://fco.dn.nexoncdn.co.kr/live/externalAssets/common/playersAction/p${player.spId}.png`,
    `https://fco.dn.nexoncdn.co.kr/live/externalAssets/common/players/p${pid}.png`,
    `https://fco.dn.nexoncdn.co.kr/live/externalAssets/common/playersAction/p${pid}.png`,
  ];
  const [imgSrc, setImgSrc] = useState(tryOrder[0]);
  const [tryIdx, setTryIdx] = useState(0);

  useEffect(() => {
    setImgSrc(tryOrder[0]);
    setTryIdx(0);
  }, [player.spId]);

  const handleError = () => {
    if (tryIdx < tryOrder.length - 1) {
      setTryIdx(tryIdx + 1);
      setImgSrc(tryOrder[tryIdx + 1]);
    }
  };

  const posColor = POSITION_COLOR[player.group] || POSITION_COLOR["기타"];
  const gradeImg = player.spGrade ? GRADE_IMAGES[player.spGrade] : null;

  return (
    <div className="flex flex-col items-center text-center relative cursor-pointer select-none">
      <img
        src={imgSrc}
        alt={player.name || ""}
        className="w-[16%] min-w-[80px] max-w-[96px] h-auto object-contain"
        onError={handleError}
        draggable={false}
      />
      {player.seasonImg && (
        <img
          src={player.seasonImg}
          alt={player.seasonName || ""}
          className="absolute left-0 bottom-[28px] w-[26px] h-[20px] object-contain rounded bg-[#222]"
          draggable={false}
        />
      )}
      {gradeImg && (
        <img
          src={gradeImg}
          alt={`강화 +${player.spGrade}`}
          className="absolute right-0 bottom-[28px] w-[24px] h-[20px] object-contain"
          draggable={false}
        />
      )}
      <div className="flex flex-row items-center justify-center whitespace-nowrap mt-1">
        {player.positionName && player.positionName !== "Unknown" && (
          <span className="text-xs font-semibold mr-1" style={{ color: posColor }}>
            {player.positionName}
          </span>
        )}
        {player.name && player.name !== "Unknown" && (
          <span className="text-gray-200 text-xs">{player.name}</span>
        )}
      </div>
    </div>
  );
};

const SquadSkeleton = () => (
  <div className="w-full h-full flex justify-center items-center">
    <div className="relative w-full h-full aspect-[5/8] max-w-[320px] max-h-[500px] rounded-2xl overflow-hidden bg-neutral-800 animate-pulse">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-neutral-900 to-neutral-800 opacity-70" />
      <div className="absolute inset-0 grid grid-cols-7 grid-rows-4 gap-0 w-full h-full">
        {[...Array(11)].map((_, i) => (
          <div
            key={i}
            className="flex justify-center items-center"
            style={{
              gridColumnStart: Math.floor(Math.random() * 7) + 1,
              gridRowStart: Math.floor(Math.random() * 4) + 1,
            }}
          >
            <div className="w-[12%] min-w-[28px] max-w-[48px] aspect-square bg-neutral-700 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

const SquadVisualizer = ({ ouid }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [squad, setSquad] = useState([]);
  const [popupPlayer, setPopupPlayer] = useState(null); // 전체 player 객체 저장

  useEffect(() => {
    if (!ouid) {
      console.log('[SquadVisualizer] ouid 없음:', ouid);
      return;
    }
    const loadSquad = async () => {
      setLoading(true);
      setError("");
      try {
        console.log('[SquadVisualizer] 요청 ouid:', ouid);
        const [matchHistory, playerMeta, positionMeta, seasonMeta] = await Promise.all([
          fetchMatchHistory(ouid, 50, 0, 1),
          getPlayerMeta(),
          getPositionMeta(),
          getSeasonMeta(),
        ]);
        console.log('[SquadVisualizer] matchHistory:', matchHistory);
        console.log('[SquadVisualizer] playerMeta:', playerMeta ? playerMeta.length : 0);
        console.log('[SquadVisualizer] positionMeta:', positionMeta ? positionMeta.length : 0);
        console.log('[SquadVisualizer] seasonMeta:', seasonMeta ? seasonMeta.length : 0);

        const match = matchHistory?.matches?.[0];
        const matchId = typeof match === "string" ? match : match?.matchId;
        console.log('[SquadVisualizer] match:', match);
        console.log('[SquadVisualizer] matchId:', matchId);

        if (!matchId) throw new Error("경기를 찾을 수 없습니다.");

        const matchDetail = await fetchMatchDetail(matchId);
        console.log('[SquadVisualizer] matchDetail:', matchDetail);

        const myInfo = matchDetail?.matchInfo?.find(
          (info) => String(info.ouid) === String(ouid)
        );
        console.log('[SquadVisualizer] myInfo:', myInfo);

        if (!myInfo || !myInfo.player) {
          throw new Error("스쿼드를 찾을 수 없습니다. (myInfo 없음 또는 player 없음)");
        }

        const startingPlayers = myInfo.player
          .filter((p) => p.spPosition !== 28)
          .slice(0, 11)
          .map((player) => {
            const meta = playerMeta.find((m) => String(m.id) === String(player.spId));
            const seasonId = Number(String(player.spId).slice(0, 3));
            const season = seasonMeta.find((s) => Number(s.seasonId) === seasonId);
            const position = positionMeta.find((p) => p.spposition === player.spPosition);
            const positionCode = position?.descEng || position?.desc || player.spPositionName || "";
            const positionName = position?.desc || player.spPositionName || "";
            const group = POSITION_GROUP_MAP[positionCode] || "기타";
            return {
              ...player,
              spId: player.spId,
              name: meta?.name,
              seasonName: season?.className,
              seasonImg: season?.seasonImg,
              spGrade: player.spGrade, // 강화등급
              positionName,
              positionKey: position?.desc,
              group,
            };
          });
        console.log('[SquadVisualizer] startingPlayers:', startingPlayers);

        setSquad(startingPlayers);
      } catch (err) {
        console.error("[SquadVisualizer] 스쿼드 로딩 실패:", err);
        setError("스쿼드를 불러오는 데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    };
    loadSquad();
  }, [ouid]);

  if (loading) return <SquadSkeleton />;
  if (error) return <div className="text-red-400 text-center py-8">{error}</div>;

  return (
    <>
      <div className="w-full h-full flex justify-center items-center">
        <div className="relative w-full h-full aspect-[5/8] max-w-[580px] max-h-[650px] rounded-2xl overflow-hidden m-0">
          <img
            src={축구장}
            alt="구장배경"
            className="absolute top-0 left-0 w-full h-full object-cover z-0"
          />
          <div className="absolute inset-0 grid grid-cols-7 grid-rows-4 gap-0 w-full h-full">
            {squad.map((player, idx) => {
              const layout = gridLayout[player.positionKey] || { row: 2, col: 4 };
              return (
                <div
                  key={`${player.spId}-${idx}`}
                  style={{
                    gridColumnStart: layout.col,
                    gridRowStart: layout.row,
                    cursor: "pointer",
                  }}
                  className="flex justify-center items-center"
                  onClick={() => setPopupPlayer(player)} // 클릭 시 전체 player 객체 세팅
                >
                  <PlayerImage player={player} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 팝업창 렌더링 */}
      {popupPlayer && (
        <PlayerDetailPopup
          player={popupPlayer}
          onClose={() => setPopupPlayer(null)}
        />
      )}
    </>
  );
};

export default SquadVisualizer;
