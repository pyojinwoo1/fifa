import React, { useState, useEffect } from "react";
import PlayerStats from "./PlayerStats";
import MatchHistory from "./MatchHistory";
import SquadVisualizer from "./SquadVisualizer";
import RecentWinRate from "./RecentWinRate";
import GoalTypeTable from "./GoalTypeTable";
import SquadList from "./SquadList";
import { fetchPlayerStats } from "../Api/fifaApi";

const MATCH_TYPE_OPTIONS = [
  { value: 50, label: "공식경기" },
  { value: 52, label: "감독 모드" },
  { value: 40, label: "친선경기" },
];

const PlayerDetail = ({ ouid, userInfo }) => {
  const [playerStats, setPlayerStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [matchType, setMatchType] = useState(50);

  useEffect(() => {
    if (!ouid) return;
    setLoading(true);
    fetchPlayerStats(ouid)
      .then((data) => {
        setPlayerStats(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [ouid]);

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-6 px-2 md:px-0">
      {/* 경기 타입 선택 버튼 */}
      <div className="flex flex-wrap gap-2 py-4 justify-start">
        {MATCH_TYPE_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setMatchType(opt.value)}
            className={`text-lg px-4 py-2 rounded-md transition ${
              matchType === opt.value
                ? "text-white font-extrabold"
                : "text-gray-400 font-bold hover:text-green-400 bg-transparent shadow-none"
            }`}
            style={
              matchType === opt.value
                ? {
                    background: "transparent",
                    boxShadow: "none",
                    paddingBottom: "6px",
                    borderBottom: "3px solid white",
                    fontWeight: 800,
                  }
                : { background: "transparent", boxShadow: "none" }
            }
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* 상단 줄: 좌우 배치 → 모바일 세로 배치(아주 작을 때만) */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Stats + RecentWinRate 묶음 */}
        {/* sm 이상에서는 항상 flex-row(가로), sm 미만일 때만 flex-col(세로) */}
        <div className="bg-neutral-900 rounded-xl shadow-lg px-4 py-4 w-full lg:w-[70%] flex flex-col sm:flex-row justify-between items-start">
          {/* Stats (왼쪽) */}
          <div className="flex flex-col gap-16 min-w-[150px] sm:min-w-[200px] w-full sm:w-auto">
            {userInfo ? (
              <div>
                <div className="text-lg font-bold text-white mb-1">
                  <span className="font-bold">{userInfo.nickname}</span>
                </div>
                <div className="text-lg font-bold text-white mb-2">
                  LV: <span className="font-bold">{userInfo.level}</span>
                </div>
              </div>
            ) : (
              <div className="animate-pulse">
                <div className="h-6 w-32 bg-neutral-700 rounded mb-2" />
                <div className="h-6 w-20 bg-neutral-700 rounded" />
              </div>
            )}
            <PlayerStats stats={playerStats} loading={loading} />
          </div>

          {/* RecentWinRate (오른쪽) */}
          {/* 위와 같은 flex 설정이므로 항상 오른쪽에 붙음 */}
          <div className="mt-4 sm:mt-0 sm:ml-6 flex-shrink-0 w-full sm:w-[54%] flex items-stretch">
            <RecentWinRate ouid={ouid} matchType={matchType} />
          </div>
        </div>

        {/* GoalTypeTable (우측) */}
        <div className="bg-neutral-900 rounded-xl shadow-lg px-4 py-4 flex items-center justify-center w-full lg:w-[50%]">
          <GoalTypeTable ouid={ouid} matchType={matchType} />
        </div>
      </div>

      {/* 하단 줄: SquadVisualizer(왼쪽을 더 크게) + SquadList(오른쪽을 더 작게) */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* SquadVisualizer - 넓은 영역 (데스크탑 기준 약 75%) */}
        <div className="bg-neutral-900 rounded-xl shadow-lg p-4 w-full md:w-[75%] flex items-center justify-center">
          <SquadVisualizer ouid={ouid} />
        </div>

        {/* SquadList - 좁은 영역 (데스크탑 기준 약 45%) */}
        <div className="bg-neutral-900 rounded-xl shadow-lg p-4 w-full md:w-[45%] flex items-stretch">
          <div className="w-full h-full flex flex-col">
            <SquadList ouid={ouid} />
          </div>
        </div>
      </div>

      {/* 최근 경기 기록 */}
      <MatchHistory ouid={ouid} matchType={matchType} />
    </div>
  );
};

export default PlayerDetail;
