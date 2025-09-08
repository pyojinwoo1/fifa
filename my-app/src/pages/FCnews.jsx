import React, { useEffect, useMemo, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { db } from "../firebase"; // 경로 확인: pages/에서 ../firebase 가 맞습니다
import {
  collection,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
} from "firebase/firestore";
import AdBanner from "../components/AdBanner"; // 광고 컴포넌트

const categories = ["공지", "점검", "이벤트"];

export default function FCNews() {
  const [selectedCat, setSelectedCat] = useState("점검");
  const [rows, setRows] = useState([]); // Firestore에서 읽어온 글들
  const [openId, setOpenId] = useState(null); // 모달 오픈용
  const [loading, setLoading] = useState(true);

  // 카테고리 변경 시 실시간 구독
  useEffect(() => {
    setLoading(true);
    const q = query(
      collection(db, "notices"),
      where("type", "==", selectedCat),
      orderBy("createdAt", "desc"),
      limit(50)
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setRows(list);
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setLoading(false);
      }
    );
    return () => unsub();
  }, [selectedCat]);

  const openDetail = (id) => setOpenId(id);
  const closeDetail = () => setOpenId(null);

  const selected = useMemo(() => rows.find((r) => r.id === openId), [rows, openId]);

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* 비디오 배경 */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed top-0 left-0 w-full h-full object-cover z-[-2]"
        style={{ pointerEvents: "none" }}
      >
        <source src="/122966-726547935_small.mp4" type="video/mp4" />
      </video>
      {/* 어두운 오버레이 */}
      <div
        className="fixed top-0 left-0 w-full h-full"
        style={{ background: "rgba(24,24,28,0.7)", zIndex: -1, pointerEvents: "none" }}
      />
      <Header />

      {/* 상단 광고 배너 - 반응형 크기, 위치 이쁘게 */}
      <div className="flex justify-center mt-16 mb-2 z-10 w-full px-2">
        <div
          className="
            w-full
            min-w-[300px]
            max-w-[360px]      /* 모바일 */
            sm:max-w-[468px]   /* 작은 태블릿 */
            md:max-w-[728px]   /* 태블릿/중간 화면 */
            lg:max-w-[900px]   /* 소형 데스크탑 */
            xl:max-w-[970px]   /* 데스크탑 최대폭 */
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

      <main className="flex-1 flex flex-col items-center pt-20 relative z-10 text-black px-2 sm:px-4">
        <div className="w-full max-w-4xl flex flex-col items-center relative">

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

          {/* 카테고리 탭 */}
          <div className="flex gap-3 mb-10 text-sm sm:text-base">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-3 sm:px-4 py-2 rounded-full font-semibold transition
                  ${
                    selectedCat === cat
                      ? "bg-green-500 text-white shadow-lg"
                      : "bg-gray-400/80 text-gray-800 hover:bg-gray-500 hover:text-white"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 리스트 */}
          <div className="w-full bg-white/95 rounded-2xl shadow-2xl px-4 sm:px-8 py-6 text-black backdrop-blur-md">
            {loading ? (
              <div className="text-center text-gray-500 py-14">불러오는 중…</div>
            ) : rows.length ? (
              rows.map(({ id, type, title, createdAt }) => (
                <div
                  key={id}
                  className="mb-6 sm:mb-7 pb-5 border-b border-gray-200 last:mb-0 last:pb-0 last:border-b-0 flex items-center justify-between cursor-pointer group"
                  onClick={() => openDetail(id)}
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 rounded text-xs sm:text-sm font-bold bg-yellow-100 text-yellow-800 border border-yellow-300 whitespace-nowrap">
                      {type}
                    </span>
                    <span className="font-bold text-base sm:text-lg group-hover:underline whitespace-pre-line max-w-[calc(100vw-100px)]">
                      {title}
                    </span>
                  </div>
                  <span className="text-sm sm:text-base text-gray-500 whitespace-nowrap">
                    {fmtDate(createdAt)}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center text-gray-500 py-20 text-sm sm:text-base">
                해당 카테고리 공지가 없습니다.
              </div>
            )}
          </div>
        </div>
      </main>

      {/* 상세 모달 */}
      {openId && (
        <Modal onClose={closeDetail}>
          <NoticeDetail notice={selected} />
        </Modal>
      )}
      <Footer />
    </div>
  );
}

function Modal({ children, onClose }) {
  React.useEffect(() => {
    const handler = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      className="fixed z-50 inset-0 flex items-center justify-center bg-black/50"
      style={{ backdropFilter: "blur(2px)" }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-full sm:max-w-xl p-6 sm:p-8 relative text-black border border-green-400 mx-4 sm:mx-0"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
        <button
          className="absolute top-5 right-5 text-gray-300 hover:text-green-400 text-2xl transition focus:outline-none"
          onClick={onClose}
          aria-label="닫기"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

function NoticeDetail({ notice }) {
  if (!notice) return null;

  // 관리자에서 저장한 필드 이름 중 아무거나 대응: contentHtml | content | bodyHtml
  const html = notice.contentHtml || notice.content || notice.bodyHtml || "";

  return (
    <section>
      <h2 className="text-2xl sm:text-3xl font-bold mb-4">{notice.title}</h2>
      <time className="block text-gray-500 mb-3 text-sm sm:text-base">{fmtDate(notice.createdAt)}</time>

      {/* 필요 시 DOMPurify로 sanitize 가능 */}
      <div
        className="prose max-w-none space-y-3 text-black text-sm sm:text-base"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </section>
  );
}

function fmtDate(ts) {
  if (!ts) return "";
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleDateString("ko-KR", { year: "numeric", month: "2-digit", day: "2-digit" });
}
