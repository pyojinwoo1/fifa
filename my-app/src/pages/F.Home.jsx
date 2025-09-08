// src/pages/Fhome.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AdBanner from "../components/AdBanner"; // 광고 컴포넌트 추가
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
        style={{ background: "rgba(24,24,28,0.7)", zIndex: -1, pointerEvents: "none" }}
      />

      {/* 실제 콘텐츠 */}
      <Header />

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

      {/* 닉네임 검색 */}
      <div className="flex flex-col items-center mt-[40px] relative z-10 px-2 sm:px-0">
        <img
          src={logo1}
          alt="FC NOVA 메인 로고"
          className="w-60 sm:w-72 md:w-80 lg:w-96 mb-[-70px] md:mb-[-70px] lg:mb-[-100px]"
        />

        <div className="w-full max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl flex shadow-lg rounded-[20px] md:rounded-[30px] overflow-hidden bg-black border-[2px] md:border-[3px] border-green-500 mt-4 mx-4">
          <form onSubmit={handleSubmit} className="flex w-full">
            <input
              type="text"
              name="nickname"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder={placeholder}
              className="flex-1 px-4 py-3 md:px-6 md:py-4 bg-black text-white text-base md:text-lg rounded-l-[14px] md:rounded-l-[18px] focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-3 md:px-6 md:py-4 bg-[#333] text-white text-base md:text-lg rounded-r-[14px] md:rounded-r-[18px] hover:bg-[#444] transition duration-300"
            >
              검색
            </button>
          </form>
        </div>

        {/* 닉네임 검색창 바로 아래로 상단 배너 광고 배치 */}
        <div className="flex justify-center mt-4 mb-2 z-10 w-full px-2">
          <div
            className="
              w-full
              min-w-[300px]
              max-w-[360px]       /* 모바일 */
              sm:max-w-[468px]    /* 작은 태블릿 */
              md:max-w-[728px]    /* 태블릿/중간 화면 */
              lg:max-w-[900px]    /* 소형 데스크탑 */
              xl:max-w-[970px]    /* 데스크탑 최대폭 */
            "
            style={{
              height: "auto",
              minHeight: 60,
              maxHeight: 100,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <AdBanner
              slot="6520469443" // BIG-BANNER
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

        {/* 공지 영역 */}
        <div className="w-full flex flex-col items-center mt-10 sm:mt-12">
          <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full max-w-[70%] px-2 md:px-4 justify-center items-stretch">
            {[공지1, 공지2, 공지3, 공지4].map((img, i) => {
              const links = [
                "https://fconline.nexon.com/news/notice/view?n4ArticleSN=5576&n4PageNo=1&strSearch=&emSearchType=Title&n4ArticleCategorySN=1&n4ArticleCategory2SN=0&_=1757290375365",
                "https://fconline.nexon.com/news/notice/view?n4ArticleSN=5572&n4PageNo=1&strSearch=&emSearchType=Title&n4ArticleCategorySN=1&n4ArticleCategory2SN=0&_=1757290516269",
                "https://fconline.nexon.com/news/notice/view?n4ArticleSN=5544&n4PageNo=1&strSearch=&emSearchType=Title&n4ArticleCategorySN=1&n4ArticleCategory2SN=0&_=1757290606173",
                "https://fconline.nexon.com/news/notice/view?n4ArticleSN=2729&n4PageNo=1&strSearch=&emSearchType=Title&n4ArticleCategorySN=1&n4ArticleCategory2SN=0&_=1757290666289",
              ];
              const titles = [
                "(이벤트 시작 시간 변경) ICONS MATCH 레전드 출석부 이벤트 사전 안내",
                "[9/4(목) 갱신] 9월 유료화 상품 판매 안내",
                "(수정) 2025 NEXON ICONS MATCH 티켓 당첨자 대상 티켓 수령 방법 안내",
                "9/4(목) 현재 발생 중인 오류 안내",
              ];
              const contents = [
                "안녕하세요. GM 리버풀입니다. (9/3(수) 오후 6시 4분에 추가된 내용입니다.) ICONS MATCH 레전드 출석부 이벤트 시작 시간이 아래와 같이 변경되었습니다.",
                "안녕하세요. GM 리버풀입니다. 9월 4일(목) 판매중인 유료화 상품을 안내드립니다. 하단에 안내 드리는 내용을 참고하시고, 신규 출시된 유료화 상품명과 상품별 판매 위치를 확인해 주시기 바랍니다.",
                "안녕하세요. GM 네로입니다. FC 온라인 공식 홈페이지에서 진행된 이벤트를 통해, 2025 NEXON ICONS MATCH 티켓에 당첨되신 구단주님께 티켓 현장 수령 방법 안내드립니다",
                "안녕하세요. GM 비올라입니다. 현재 발생 중인 오류들을 안내 드립니다. 게임 내 오류로 인해 게임 이용에 불편을 끼쳐드려 죄송합니다.",
              ];
              const labels = ["공지", "공지", "공지", "공지"];
              const dates = ["2025.09.02", "2025.09.01", "2025.08.25", "2025.09.01"];

              return (
                <a
                  key={i}
                  href={links[i]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-[#18181c] rounded-2xl shadow-md overflow-hidden border border-[#222] hover:shadow-lg transition hover:scale-105"
                >
                  <img src={img} alt={`공지${i + 1}`} className="w-full h-32 sm:h-36 md:h-40 object-cover object-center" />
                  <div className="px-4 md:px-5 pt-2 md:pt-4 pb-2 md:pb-3">
                    <div className="text-white text-base font-semibold leading-tight mb-1 md:mb-2 line-clamp-2">
                      {titles[i]}
                    </div>
                    <div className="text-[#bdbdbd] text-sm leading-snug mb-2 md:mb-4 line-clamp-3">
                      {contents[i]}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#36d399] text-xs font-semibold">{labels[i]}</span>
                      <span className="text-[#bdbdbd] text-xs">{dates[i]}</span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          {/* 배너 영역 */}
          <div className="w-[70%] max-w-[80%] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-8 md:mt-12 px-2">
            {[배너1, 배너2, 배너3, 배너4].map((bnr, i) => (
              <a
                key={i}
                href={[
                  "https://events.fconline.nexon.com/250904/Gift?utm_source=pc&utm_medium=list&utm_campaign=250904_gift",
                  "https://events.fconline.nexon.com/250904/Attend?utm_source=pc&utm_medium=list&utm_campaign=250904_Attend",
                  "https://events.fconline.nexon.com/collabo250904/collabo?utm_source=pc&utm_medium=boardThumb&utm_campaign=250904_collabo",
                  "https://shop.fconline.nexon.com/Events/250904/LunarRabbitMarket?utm_source=pc&utm_medium=main&utm_campaign=250904_rabbitsss",
                ][i]}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={bnr} alt={`배너${i + 1}`} className="w-full h-auto rounded-lg shadow-md hover:scale-105 transition" />
              </a>
            ))}
          </div>

          <div className="w-[70%] max-w-[80%] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-3 mb-8 md:mb-12 px-2">
            {[배너5, 배너6, 배너7, 배너8].map((bnr, i) => (
              <a
                key={i}
                href={[
                  "https://fconline.nexon.com/news/notice/view?n4ArticleSN=5578",
                  "https://fconline.nexon.com/news/notice/view?n4ArticleSN=5557",
                  "https://events.fconline.nexon.com/EventsCalendar/Calendar?utm_source=pc&utm_medium=boardThumb&utm_campaign=250901_Calendar",
                  "https://events.fconline.nexon.com/250828/Integration?utm_source=pc&utm_medium=main&utm_campaign=250828_godofgold",
                ][i]}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={bnr} alt={`배너${i + 5}`} className="w-full h-auto rounded-lg shadow-md hover:scale-105 transition" />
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
