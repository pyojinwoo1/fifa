import React from 'react';

const getMatchTypeLabel = (type) => {
  if (type === 50) return "공식경기";
  if (type === 52) return "감독모드";
  if (type === 40) return "친선경기";
  return `기타(${type})`;
};

const MatchDetailPopup = ({ match, ouid }) => {
  if (!match || !ouid || !Array.isArray(match.matchInfo)) {
    return (
      <div className="text-white text-center py-16">
        경기 데이터를 불러오는 중...
      </div>
    );
  }

  const myInfo = match.matchInfo.find(info => info.ouid === ouid);
  const opponentInfo = match.matchInfo.find(info => info.ouid !== ouid);

  if (!myInfo || !opponentInfo) {
    return (
      <div className="text-white text-center py-12">
        경기 참가자 정보를 불러올 수 없습니다.
      </div>
    );
  }

  const getPassSuccessRate = (info) => {
    const success = info.pass?.passSuccess ?? 0;
    const tryCount = info.pass?.passTry ?? 0;
    return tryCount > 0 ? Math.round((success / tryCount) * 100) : "-";
  };

  // 메인 배경/포인트는 어두운 회색 위주로 정제
  const bg = "bg-gradient-to-br from-neutral-900/95 via-slate-900/95 to-neutral-800/90";
  const border = "border border-white/8";
  const box = "bg-white/5 backdrop-blur rounded-xl";

  return (
    <div
      className={`${bg} ${border} rounded-2xl shadow-xl p-7 md:p-9 max-w-xl mx-auto relative`}
      style={{
        minWidth: 320,
        fontFamily: "'Pretendard', 'Noto Sans KR', sans-serif",
      }}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-3">
        <div className="font-bold text-lg md:text-xl text-white mb-2">
          상세 경기 정보
        </div>
        <div className="text-xs text-gray-400 md:text-right">
          {match.matchDate?.replace('T', ' ').slice(0, 16) || "-"}
        </div>
      </div>
      {/* 점수 및 닉네임 */}
      <div className="flex justify-center items-end gap-7 mb-4">
        <div className="flex flex-col items-center">
          <span className="text-gray-200 text-sm font-semibold mb-1">{myInfo.nickname}</span>
          <span className="text-2xl md:text-3xl font-extrabold text-white drop-shadow">
            {myInfo.shoot?.goalTotalDisplay ?? 0}
          </span>
        </div>
        <span className="px-3 text-2xl font-bold text-gray-400 select-none">:</span>
        <div className="flex flex-col items-center">
          <span className="text-gray-200 text-sm font-semibold mb-1">{opponentInfo.nickname}</span>
          <span className="text-2xl md:text-3xl font-extrabold text-white drop-shadow">
            {opponentInfo.shoot?.goalTotalDisplay ?? 0}
          </span>
        </div>
      </div>
      <div className="mb-2">
        <span className="inline-block rounded-full px-3 py-1 bg-neutral-700/40 text-xs text-gray-200 tracking-wider font-medium shadow-none">
          {getMatchTypeLabel(match.matchType)}
        </span>
      </div>
      {/* 점유율 */}
      <div className="flex items-center justify-center gap-10 mb-5">
        <div className={`${box} px-3 py-2 flex flex-col items-center min-w-[58px] border border-white/10`}>
          <span className="font-semibod text-base text-gray-100">{myInfo.matchDetail?.possession ?? "-"}</span>
          <span className="text-[11px] text-gray-400">{myInfo.nickname}</span>
        </div>
        <div className="h-10 w-0.5 bg-neutral-600 rounded-full opacity-70" />
        <div className={`${box} px-3 py-2 flex flex-col items-center min-w-[58px] border border-white/10`}>
          <span className="font-semibod text-base text-gray-100">{opponentInfo.matchDetail?.possession ?? "-"}</span>
          <span className="text-[11px] text-gray-400">{opponentInfo.nickname}</span>
        </div>
      </div>
      {/* 주요 기록 */}
      <div className="grid grid-cols-2 gap-2 md:gap-3 bg-white/2 rounded-xl px-3 py-2 border border-white/5 shadow mb-1 text-[1.04rem]">
        <div>
          <span className="font-bold text-gray-200">슈팅</span> :{" "}
          <span className="font-extrabold text-white">{myInfo.shoot?.shootTotal ?? "-"}</span>
        </div>
        <div>
          <span className="font-bold text-gray-300">슈팅</span> :{" "}
          <span className="font-extrabold text-white">{opponentInfo.shoot?.shootTotal ?? "-"}</span>
        </div>

        <div>
          <span className="font-bold text-gray-200">유효슈팅</span> :{" "}
          <span className="font-extrabold text-white">{myInfo.shoot?.effectiveShootTotal ?? "-"}</span>
        </div>
        <div>
          <span className="font-bold text-gray-300">유효슈팅</span> :{" "}
          <span className="font-extrabold text-white">{opponentInfo.shoot?.effectiveShootTotal ?? "-"}</span>
        </div>

        <div>
          <span className="font-bold text-gray-200">패스성공률</span> :{" "}
          <span className="font-extrabold text-white">{getPassSuccessRate(myInfo)}%</span>
        </div>
        <div>
          <span className="font-bold text-gray-300">패스성공률</span> :{" "}
          <span className="font-extrabold text-white">{getPassSuccessRate(opponentInfo)}%</span>
        </div>

        <div>
          <span className="font-bold text-gray-200">파울</span> :{" "}
          <span className="font-extrabold text-yellow-300">{myInfo.matchDetail?.foul ?? "-"}</span>
        </div>
        <div>
          <span className="font-bold text-gray-300">파울</span> :{" "}
          <span className="font-extrabold text-yellow-300">{opponentInfo.matchDetail?.foul ?? "-"}</span>
        </div>

        <div>
          <span className="font-bold text-gray-200">드리블</span> :{" "}
          <span className="font-extrabold text-white">{myInfo.matchDetail?.dribble ?? "-"}</span>
        </div>
        <div>
          <span className="font-bold text-gray-300">드리블</span> :{" "}
          <span className="font-extrabold text-white">{opponentInfo.matchDetail?.dribble ?? "-"}</span>
        </div>

        <div>
          <span className="font-bold text-gray-200">오프사이드</span> :{" "}
          <span className="font-extrabold text-white">{myInfo.matchDetail?.offsideCount ?? "-"}</span>
        </div>
        <div>
          <span className="font-bold text-gray-300">오프사이드</span> :{" "}
          <span className="font-extrabold text-white">{opponentInfo.matchDetail?.offsideCount ?? "-"}</span>
        </div>
      </div>
    </div>
  );
};

export default MatchDetailPopup;

