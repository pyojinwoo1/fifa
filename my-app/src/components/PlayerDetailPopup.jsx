import React, { useState, useEffect } from "react";
import { fetchMatchDetail } from "../Api/fifaApi";

// 강화 이미지 import (생략, 파일 경로 맞게 조정하세요)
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

const GRADE_IMAGES = {
  1: 강화1, 2: 강화2, 3: 강화3, 4: 강화4, 5: 강화5,
  6: 강화6, 7: 강화7, 8: 강화8, 9: 강화9, 10: 강화10,
  11: 강화11, 12: 강화12, 13: 강화13,
};

const POSITION_KR = { 공격수: "공격수", 미드필더: "미드필더", 수비수: "수비수", 골키퍼: "골키퍼", 기타: "기타" };
const POSITION_COLOR = {
  공격수: "text-red-400",
  미드필더: "text-green-400",
  수비수: "text-blue-400",
  골키퍼: "text-yellow-300",
  기타: "text-gray-400",
};

const statGroups = [
  {
    label: "공격",
    items: ["goal", "assist", "shoot", "effectiveShoot"],
    labels: ["득점", "어시스트", "슛", "유효 슛"],
  },
  {
    label: "드리블",
    items: ["dribbleTry", "dribbleSuccess"],
    labels: ["드리블 시도", "드리블 성공"],
  },
  {
    label: "패스",
    items: ["passTry", "passSuccess"],
    labels: ["패스 시도", "패스 성공"],
  },
  {
    label: "수비",
    items: ["intercept", "defending", "tackleTry", "tackle", "blockTry", "block"],
    labels: ["인터셉트", "디펜딩", "태클 시도", "태클 성공", "블락 시도", "블락 성공"],
  },
  {
    label: "카드",
    items: ["yellowCards", "redCards"],
    labels: ["옐로카드", "레드카드"],
    color: ["text-yellow-300", "text-red-400"]
  },
  {
    label: "평점",
    items: ["spRating"],
    labels: ["평점"],
    color: ["text-pink-300"],
  },
];

const getPlayerImageUrls = (spId) => {
  const pid = String(spId).slice(-6);
  return [
    `https://fco.dn.nexoncdn.co.kr/live/externalAssets/common/playersAction/p${spId}.png`,
    `https://fco.dn.nexoncdn.co.kr/live/externalAssets/common/playersAction/p${pid}.png`,
    `https://fco.dn.nexoncdn.co.kr/live/externalAssets/common/players/p${spId}.png`,
    `https://fco.dn.nexoncdn.co.kr/live/externalAssets/common/players/p${pid}.png`,
  ];
};

const PlayerDetailPopup = ({ player, onClose }) => {
  const [imgSrc, setImgSrc] = useState("");
  const [tryIndex, setTryIndex] = useState(0);
  const [spGrade, setSpGrade] = useState(null);

  useEffect(() => {
    if (!player || !player.spId) return;
    const urls = getPlayerImageUrls(player.spId);
    setImgSrc(urls[0]);
    setTryIndex(0);

    const loadMatchDetail = async () => {
      try {
        if (!player.matchId) return;
        const detail = await fetchMatchDetail(player.matchId);
        const allPlayers = [
          ...(detail.matchInfo[0]?.player || []),
          ...(detail.matchInfo[1]?.player || []),
        ];
        const targetPlayer = allPlayers.find((p) => p.spId === player.spId);
        if (targetPlayer) setSpGrade(targetPlayer.spGrade);
      } catch (err) { }
    };
    loadMatchDetail();
  }, [player]);

  // 팝업 열릴 때 body 스크롤 잠금, 닫힐 때 해제
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleImgError = () => {
    const urls = getPlayerImageUrls(player.spId);
    if (tryIndex < urls.length - 1) {
      setTryIndex(tryIndex + 1);
      setImgSrc(urls[tryIndex + 1]);
    }
  };

  if (!player) return null;

  const stats = player.status || {};
  const groupName = player.group || "기타";
  const gradeImg = spGrade ? GRADE_IMAGES[spGrade] : null;

  return (
    <div
      className="
        fixed inset-0 flex items-center justify-center z-50
        bg-black bg-opacity-60
        p-2 sm:p-4
      "
      style={{ overscrollBehavior: "contain" }}
      onClick={onClose}
    >
      <div
        className="
          relative w-full max-w-xl
          bg-gradient-to-br from-neutral-900/95 via-slate-900/95 to-neutral-800/95
          border border-white/8
          rounded-3xl shadow-2xl
          mx-auto
          overflow-y-auto
          max-h-[90vh]
          p-4 xs:p-5 md:p-8
          scroll-smooth
        "
        style={{
          fontFamily: "'Pretendard', 'Noto Sans KR', sans-serif",
          width: "95vw",
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* 닫기 버튼 - 모바일에서는 top: 2rem, 데스크탑에서는 top: 0.75rem */}
        <button
          onClick={onClose}
          className="absolute right-4 text-2xl text-white/70 hover:text-white z-20 top-8 sm:top-3"
          aria-label="닫기"
          style={{ background: "none", border: "none", cursor: "pointer" }}
        >×</button>

        {/* 선수 이미지 영역 */}
        <div className="flex items-center justify-center mb-4 mt-3">
          <div className="relative">
            <img
              src={imgSrc}
              alt={player.name || "선수 이미지"}
              onError={handleImgError}
              className="w-24 h-24 xs:w-28 xs:h-28 md:w-32 md:h-32 object-contain rounded-xl border border-white/15 bg-neutral-950/40 shadow-lg"
              draggable={false}
            />
            {/* 시즌 아이콘 */}
            {player.seasonImg &&
              <img
                className="absolute bottom-0 left-0 w-8 h-6 object-contain rounded bg-neutral-900 border border-white/20 p-0.5"
                src={player.seasonImg}
                alt="시즌"
                draggable={false}
              />}
            {/* 강화 등급 */}
            {gradeImg &&
              <img
                className="absolute bottom-0 right-0 w-8 h-6 object-contain rounded bg-neutral-900 border border-white/20 p-0.5"
                src={gradeImg}
                alt={`+${spGrade}`}
                draggable={false}
              />}
          </div>
        </div>

        {/* 이름/포지션 */}
        <div className="mb-1 font-extrabold text-base xs:text-lg md:text-2xl text-white text-center">{player.name || "-"}</div>
        <div className={`mb-4 text-xs xs:text-sm md:text-base font-semibold text-center ${POSITION_COLOR[groupName] || "text-gray-400"}`}>
          {player.positionName || "포지션 미지정"}
        </div>

        {/* 능력치 섹션 */}
        <div className="flex flex-col gap-3 mt-3">
          {statGroups.map((group) => (
            <div
              key={group.label}
              className="bg-white/5 border border-white/10 rounded-xl px-4 xs:px-5 py-2.5 flex flex-col items-start"
            >
              <div className="text-xs xs:text-sm font-bold text-neutral-400 mb-2 pl-1">{group.label}</div>
              <div className="flex flex-wrap gap-x-5 gap-y-1">
                {group.items.map((key, i) => (
                  <div key={key} className="flex items-baseline gap-1 min-w-[72px] xs:min-w-[78px]">
                    <span className={
                      (group.color && group.color[i] ? group.color[i] : "text-white") +
                      (group.font ? " " + group.font : "") +
                      " text-[13px] xs:text-[15px]"
                    }>
                      {group.labels[i]}
                    </span>
                    <span className="text-[13px] xs:text-[15px] ml-1 font-semibold">
                      {stats[key] !== undefined && stats[key] !== null
                        ? stats[key]
                        : "-"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlayerDetailPopup;
