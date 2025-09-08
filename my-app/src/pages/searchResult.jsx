import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PlayerDetail from "../components/PlayerDetail";
import AdBanner from "../components/AdBanner"; // 광고 컴포넌트

// 스켈레톤 반응형
const PlayerDetailSkeleton = () => (
  <div className="w-full max-w-5xl mx-auto flex flex-col gap-4">
    <div className="flex flex-col md:flex-row gap-3 md:gap-4">
      <div className="bg-neutral-900 rounded-xl shadow-lg py-2 px-2 md:px-4 flex flex-col md:flex-row items-center md:items-stretch gap-3 md:gap-6 flex-1 animate-pulse md:min-w-[320px]">
        <div className="flex flex-col gap-4 justify-center flex-1 w-full">
          <div className="h-6 w-3/5 bg-neutral-700 rounded mb-2" />
          <div className="h-6 w-2/5 bg-neutral-700 rounded mb-2" />
          <div className="h-10 md:h-14 w-full bg-neutral-700 rounded" />
        </div>
        <div className="w-32 h-32 md:w-40 md:h-40 bg-neutral-800 rounded-xl" />
      </div>
      <div className="bg-neutral-900 rounded-xl shadow-lg py-2 px-2 md:px-4 flex items-center justify-center flex-1 min-w-[0] animate-pulse">
        <div className="w-full max-w-lg">
          <div className="h-6 w-32 md:w-48 bg-neutral-700 rounded mb-4 mx-auto" />
          <div className="w-full bg-neutral-800 rounded-xl overflow-hidden">
            <div className="flex flex-row">
              <div className="h-8 w-1/3 bg-neutral-700" />
              <div className="h-8 w-1/3 bg-neutral-700" />
              <div className="h-8 w-1/3 bg-neutral-700" />
            </div>
            {[...Array(5)].map((_, i) => (
              <div className="flex flex-row" key={i}>
                <div className="h-8 w-1/3 bg-neutral-800" />
                <div className="h-8 w-1/3 bg-neutral-800" />
                <div className="h-8 w-1/3 bg-neutral-800" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    <div className="flex flex-col md:flex-row gap-3 md:gap-4 mt-4">
      <div className="bg-neutral-900 w-full md:w-1/2 rounded-xl shadow-lg p-3 md:p-4 flex items-center justify-center animate-pulse">
        <div className="w-[200px] md:w-[300px] h-[240px] md:h-[480px] bg-neutral-800 rounded-2xl" />
      </div>
      <div className="bg-neutral-900 w-full md:w-1/2 rounded-xl shadow-lg p-3 md:p-4 flex items-center justify-center animate-pulse">
        <div className="w-full h-24 md:h-40 bg-neutral-800 rounded-xl" />
      </div>
    </div>
    <div className="w-full max-w-4xl flex flex-col gap-2 bg-neutral-800 rounded-xl p-3 md:p-6 mt-4 animate-pulse">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="w-full rounded-lg bg-neutral-700 p-2 md:p-4">
          <div className="h-5 md:h-6 w-1/3 bg-neutral-600 rounded mb-1 md:mb-2" />
          <div className="h-3 md:h-4 w-2/3 bg-neutral-600 rounded" />
        </div>
      ))}
    </div>
  </div>
);

// "유저없음" 메시지 컴포넌트
const NotFoundUser = ({ onHome }) => (
  <div
    className="flex flex-col items-center justify-center w-full min-h-[380px]
      bg-gradient-to-br from-neutral-900/80 via-slate-900/80 to-black/80
      rounded-2xl border border-white/10 shadow-[0_2px_32px_2px_rgba(128,180,190,0.06)]
      px-8 py-10 mb-12 relative"
    style={{
      backdropFilter: "blur(8px)",
      WebkitBackdropFilter: "blur(8px)",
      boxShadow: "0 8px 42px 7px rgba(0,110,150,0.13)",
    }}
  >
    <div className="mb-4 animate-bounce text-5xl md:text-7xl">😓</div>
    <div className="font-extrabold text-2xl md:text-3xl !text-white mt-2 mb-3 text-center drop-shadow shadow-black">
      유저 정보를<br />찾을 수 없습니다
    </div>
    <div className="text-md md:text-lg text-sky-100/80 mb-6 text-center max-w-md">
      입력한 닉네임에 해당하는 유저를 찾을 수 없어요.
      <br />
      <span className="text-sky-300/80 font-semibold">닉네임이 정확한지 다시 확인해보세요.</span>
    </div>
    <button
      className="px-7 py-3 rounded-xl border border-sky-300 bg-gradient-to-r from-sky-600 to-teal-500 
        text-white text-lg font-bold shadow-lg hover:from-emerald-500 hover:to-sky-600 hover:scale-105 transition mt-4"
      onClick={onHome}
    >
      홈으로 돌아가기
    </button>
  </div>
);

const SearchResult = () => {
  const [searchParams] = useSearchParams();
  const nickname = searchParams.get("nickname") || "";
  const [userInfo, setUserInfo] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!nickname) return;
    setUserInfo(null);
    setError("");
    fetch(`/api/search?nickname=${encodeURIComponent(nickname)}`)
      .then((res) => {
        if (!res.ok) throw new Error("유저 정보를 찾을 수 없습니다.");
        return res.json();
      })
      .then((data) => setUserInfo(data))
      .catch((err) => setError(err.message));
  }, [nickname]);

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* 배경 비디오 */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed top-0 left-0 w-full h-full object-cover z-[-1] pointer-events-none"
      >
        <source src="/122966-726547935_small.mp4" type="video/mp4" />
      </video>
      <div
        className="fixed top-0 left-0 w-full h-full"
        style={{ background: "rgba(24,24,28,0.7)", zIndex: 0, pointerEvents: "none" }}
      />

      <Header />

      {/* 상단 광고 영역 너비 및 높이 조절 - 반응형 */}
      <div className="flex justify-center mt-16 mb-2 z-10 w-full px-2">
        <div
          className="
            w-full
            min-w-[300px]
            max-w-[360px]    /* 모바일 */
            sm:max-w-[468px] /* 작은 태블릿 */
            md:max-w-[728px] /* 태블릿/중간 화면 */
            lg:max-w-[900px] /* 소형 데스크탑 */
            xl:max-w-[970px] /* 데스크탑 최대폭 */
          "
          style={{
            height: "auto",
            minHeight: 60,
            maxHeight: 100, // 데스크탑에서 충분한 높이
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AdBanner
            slot="6520469443"
            style={{
              display: "block",
              width: "100%",
              minHeight: 60,
              maxHeight: 90,
              margin: "0 auto",
            }}
          />
        </div>
      </div>

      <main className="flex-1 flex flex-col items-center w-full px-2" style={{ minHeight: "60vh" }}>
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center mt-24 md:mt-28 z-10 relative">
          {/* 좌측 광고 - xl 이상에서만 표시 */}
          <div className="hidden xl:block fixed top-[120px] left-0 z-20">
            <AdBanner
              slot="5642502043" // SIDE-LEFT
              style={{ display: "block", width: 160, height: 600, margin: "0 auto" }}
            />
          </div>

          {/* 우측 광고 - xl 이상에서만 표시 */}
          <div className="hidden xl:block fixed top-[120px] right-0 z-20">
            <AdBanner
              slot="6927895060" // SIDE-RIGHT
              style={{ display: "block", width: 160, height: 600, margin: "0 auto" }}
            />
          </div>

          {error && <NotFoundUser onHome={() => (window.location.href = "/")} />}
          {!error && !userInfo && (
            <div className="text-white mb-10 w-full max-w-6xl mx-auto">
              <PlayerDetailSkeleton />
            </div>
          )}
          {userInfo && (
            <div className="text-white mb-10 w-full max-w-6xl mx-auto">
              <PlayerDetail ouid={userInfo.ouid} userInfo={userInfo} />
            </div>
          )}
        </div>
      </main>

      <Footer className="mt-auto z-10" />
    </div>
  );
};

export default SearchResult;
