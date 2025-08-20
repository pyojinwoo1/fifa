// src/pages/Fhome.jsx

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import logo1 from "../assets/logo1.png";
import 공지1 from "../assets/공지1.png";
import 공지2 from "../assets/공지2.png";
import 공지3 from "../assets/공지3.png";
import 공지4 from "../assets/공지4.png";
import 배너1 from "../assets/배너1.png";
import 배너2 from "../assets/배너2.png";
import 배너3 from "../assets/배너3.png";
import 배너4 from "../assets/배너4.png";
import 배너5 from "../assets/배너5.png";
import 배너6 from "../assets/배너6.png";
import 배너7 from "../assets/배너7.png";
import 배너8 from "../assets/배너8.png";

const Fhome = () => {
  const [nickname, setNickname] = useState("");
  const [placeholder, setPlaceholder] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nickname.trim()) {
      navigate(`/search?nickname=${encodeURIComponent(nickname)}`);
    }
  };

  useEffect(() => {
    let currentIndex = 0;
    const placeholderText = "닉네임을 입력하세요.";

    const interval = setInterval(() => {
      if (currentIndex <= placeholderText.length) {
        setPlaceholder(placeholderText.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* 비디오 배경 */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed top-0 left-0 w-full h-full object-cover z-[-2] pointer-events-none"
      >
        <source src="/122966-726547935_small.mp4" type="video/mp4" />
      </video>
      {/* 오버레이 */}
      <div
        className="fixed top-0 left-0 w-full h-full"
        style={{
          background: "rgba(24,24,28,0.7)",
          zIndex: -1,
          pointerEvents: "none",
        }}
      />
      {/* 실제 콘텐츠 */}
      <Header />
      <div className="flex flex-col items-center mt-8 sm:mt-[14px] relative z-10">
        <img
          src={logo1}
          alt="FC NOVA 메인 로고"
          className="w-60 pt-4 mb-[-40px] sm:w-72 md:w-80 lg:w-96 sm:mb-[-50px] md:mb-[-70px] lg:mb-[-80px]"
        />
        <div className="w-full max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl flex shadow-lg rounded-[20px] md:rounded-[30px] overflow-hidden bg-black border-[2px] md:border-[3px] border-green-500 mt-0 mx-4">
          <form onSubmit={handleSubmit} className="flex w-full">
            <input
              type="text"
              name="nickname"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder={placeholder}
              className="flex-1 px-4 py-4 md:px-6 md:py-4 bg-black text-white text-base md:text-lg rounded-l-[14px] md:rounded-l-[18px] focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-3 md:px-6 md:py-4 bg-[#333] text-white text-base md:text-lg rounded-r-[14px] md:rounded-r-[18px] hover:bg-[#444] transition duration-300"
            >
              검색
            </button>
          </form>
        </div>
        <div className="w-full flex flex-col items-center mt-10 sm:mt-12">
          {/* 공지 영역 */}
          <div
            className="
              grid 
              gap-3
              grid-cols-1 
              sm:grid-cols-2 
              lg:grid-cols-4 
              w-full 
              max-w-[1140px]
              px-2 
              md:px-4 
              justify-center
              items-stretch
              "
          >
            {/* 공지1 */}
            <a
              href="https://fconline.nexon.com/news/notice/view?n4articlesn=5523"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-[#18181c] rounded-2xl shadow-md overflow-hidden border border-[#222] hover:shadow-lg transition hover:scale-105"
            >
              <img
                src={공지1}
                alt="공지 이미지"
                className="w-full h-32 sm:h-36 md:h-40 object-cover object-center"
              />
              <div className="px-4 md:px-5 pt-2 md:pt-4 pb-2 md:pb-3">
                <div className="text-white text-base font-semibold leading-tight mb-1 md:mb-2 line-clamp-2">
                  8/7(목) 정기점검 (오전 2시 ~ 오후 1시)
                </div>
                <div className="text-[#bdbdbd] text-sm leading-snug mb-2 md:mb-4 line-clamp-3">
                  8/7(목)에는 아래 작업을 진행하기 위해 정기점검이 장시간 진행될 예정입니다. 정기점검이 안정적으로 종료될 수 있도록 최선을 다해 노력하겠습니다.
                  안정적인 게임 서비스를 제공해드리기 위한 시스템 서버 안정화 작업
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#36d399] text-xs font-semibold">점검</span>
                  <span className="text-[#bdbdbd] text-xs">2025.08.05</span>
                </div>
              </div>
            </a>
            {/* 공지2 */}
            <a
              href="https://fconline.nexon.com/news/notice/view?n4articlesn=5511"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-[#18181c] rounded-2xl shadow-md overflow-hidden border border-[#222] hover:shadow-lg transition hover:scale-105"
            >
              <img
                src={공지2}
                alt="공지 이미지"
                className="w-full h-32 sm:h-36 md:h-40 object-cover object-center"
              />
              <div className="px-4 md:px-5 pt-2 md:pt-4 pb-2 md:pb-3">
                <div className="text-white text-base font-semibold leading-tight mb-1 md:mb-2 line-clamp-2">
                  8월 주요 업데이트 사전 안내
                </div>
                <div className="text-[#bdbdbd] text-sm leading-snug mb-2 md:mb-4 line-clamp-3">
                  안녕하세요. FC ONLINE입니다.
                  선수 강화 단계별 혜택 개편, 신규 콘텐츠를 포함한 8월 업데이트에 대해 사전 안내 드립니다.
                  ■ 강화 단계별 혜택 개편 안내
                  · (모든 클래스) 5강부터 일반 특성을 획득할 수 있습니다.
                  과거 출시 클래스를 포함한 모든 클래스는 8월 업데이트 이후 5강만 달성해도 일반 특성 1종을 획득할 수 있게 됩니다.
                  8강에 부여되었던 일반 특성 획득 혜택을 5강에 배치함으로써 많은 구단주님들이 적극적으로 활용하고 계시는 5~7강 단계 선수에 대한 플레이 경험을 개선하고자 합니다.
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#36d399] text-xs font-semibold">공지</span>
                  <span className="text-[#bdbdbd] text-xs">2025.07.29</span>
                </div>
              </div>
            </a>
            {/* 공지3 */}
            <a
              href="https://fconline.nexon.com/news/notice/view?n4articlesn=5499"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-[#18181c] rounded-2xl shadow-md overflow-hidden border border-[#222] hover:shadow-lg transition hover:scale-105"
            >
              <img
                src={공지3}
                alt="공지 이미지"
                className="w-full h-32 sm:h-36 md:h-40 object-cover object-center"
              />
              <div className="px-4 md:px-5 pt-2 md:pt-4 pb-2 md:pb-3">
                <div className="text-white text-base font-semibold leading-tight mb-1 md:mb-2 line-clamp-2">
                  11th Next Field 업데이트 이후 조정 예정 사항 사전 안내
                </div>
                <div className="text-[#bdbdbd] text-sm leading-snug mb-2 md:mb-4 line-clamp-3">
                  안녕하세요 FC온라인 Gameplay 팀입니다.
                  2025년 6월 26일 적용된 11th Next Field 업데이트 이후, 많은 구단주님들께서 큰 관심을 보내주신 점 진심으로 감사드립니다.
                  많은 관심과 애정만큼, 다양한 의견과 우려의 메시지를 보내 주고 계시며, Gameplay팀은 그 목소리에 깊이 공감하고 있습니다.
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#36d399] text-xs font-semibold">공지</span>
                  <span className="text-[#bdbdbd] text-xs">2025.07.17</span>
                </div>
              </div>
            </a>
            {/* 공지4 */}
            <a
              href="https://fconline.nexon.com/news/notice/view?n4articlesn=5498"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-[#18181c] rounded-2xl shadow-md overflow-hidden border border-[#222] hover:shadow-lg transition hover:scale-105"
            >
              <img
                src={공지4}
                alt="공지 이미지"
                className="w-full h-32 sm:h-36 md:h-40 object-cover object-center"
              />
              <div className="px-4 md:px-5 pt-2 md:pt-4 pb-2 md:pb-3">
                <div className="text-white text-base font-semibold leading-tight mb-1 md:mb-2 line-clamp-2">
                  7/17(목) 공식경기 비정상 플레이 이용자 제재 안내
                </div>
                <div className="text-[#bdbdbd] text-sm leading-snug mb-2 md:mb-4 line-clamp-3">
                  안녕하세요. GM거너스입니다.
                  공식경기에서 의도적인 접속 끊김을 비정상적으로 활용한 계정이 확인되어
                  운영 정책에 따라 게임 이용 제한을 적용하였습니다.
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#36d399] text-xs font-semibold">공지</span>
                  <span className="text-[#bdbdbd] text-xs">2025-07-17</span>
                </div>
              </div>
            </a>
          </div>
          {/* 배너 영역 */}
          <div className="w-full flex flex-wrap justify-center gap-2 mt-8 md:mt-12 mb-4 md:mb-1 px-1">
            {/* 한 행에 4개, 모바일-테블릿에선 자동 줄바꿈 */}
            {[배너1, 배너2, 배너3, 배너4].map((bnr, i) => (
              <a
                key={i}
                href={
                  [
                    "https://events.fconline.nexon.com/250619/iconmatch?utm_source=pc&utm_medium=list&utm_campaign=250619_iconmatch",
                    "https://fconline.nexon.com/news/events/view?n4ArticleSN=2978",
                    "https://shop.fconline.nexon.com/events/250731/IMPass?utm_source=pc&utm_medium=main&utm_campaign=250731_IMPASS1",
                    "https://events.fconline.nexon.com/250731/rename?utm_source=pc&utm_medium=main&utm_campaign=250731_rename",
                  ][i]
                }
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0"
              >
                <img
                  src={bnr}
                  alt={`배너${i + 1}`}
                  className="h-12 sm:h-14 md:h-16 rounded-lg shadow-md hover:scale-105 transition w-auto"
                />
              </a>
            ))}
          </div>
          <div className="w-full flex flex-wrap justify-center gap-2 mt-0 mb-8 md:mb-12 px-1">
            {[배너5, 배너6, 배너7, 배너8].map((bnr, i) => (
              <a
                key={i}
                href={
                  [
                    "https://events.fconline.nexon.com/250626/attend?utm_source=pc&utm_medium=main&utm_campaign=250626_attend",
                    "https://events.fconline.nexon.com/250724/Challenge?utm_source=pc&utm_medium=main&utm_campaign=250724_challenge",
                    "https://shop.fconline.nexon.com/Events/250724/SummerSnowball?utm_source=pc&utm_medium=main&utm_campaign=250724_coolcoolfesta",
                    "https://events.fconline.nexon.com/250710/iconsmatch?utm_source=pc&utm_medium=list&utm_campaign=250710_iconsmatch5",
                  ][i]
                }
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0"
              >
                <img
                  src={bnr}
                  alt={`배너${i + 5}`}
                  className="h-12 sm:h-14 md:h-16 rounded-lg shadow-md hover:scale-105 transition w-auto"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
      <main className="flex-1 flex flex-col items-center"></main>
      <Footer />
    </div>
  );
};

export default Fhome;

