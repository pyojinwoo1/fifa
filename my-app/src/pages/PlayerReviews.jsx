import React, { useEffect, useState, useRef } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AdBanner from "../components/AdBanner"; // 광고 컴포넌트

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3001";
const PLACEHOLDER_URL = "https://via.placeholder.com/38?text=No+Image";

const PlayerReview = () => {
  const [seasons, setSeasons] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorSeasonImages, setErrorSeasonImages] = useState({});
  const [reviews, setReviews] = useState([]);
  const [filteredReviews, setFilteredReviews] = useState([]);
  const [reviewGuide, setReviewGuide] = useState("");
  const [playerName, setPlayerName] = useState("");
  const [reviewBoxOpen, setReviewBoxOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    seasonId: null,
    playerName: "",
    review: "",
    imageUrl: null,
    videoUrl: null,
  });
  const [userVotes, setUserVotes] = useState({});
  const contentRef = useRef(null);

  // 로컬스토리지에서 투표 기록 로드
  useEffect(() => {
    try {
      const savedVotes = localStorage.getItem("playerReviewVotes");
      if (savedVotes) setUserVotes(JSON.parse(savedVotes));
    } catch {
      setUserVotes({});
    }
  }, []);
  useEffect(() => {
    localStorage.setItem("playerReviewVotes", JSON.stringify(userVotes));
  }, [userVotes]);

  // 시즌 메타
  useEffect(() => {
    fetch(`${API_BASE}/api/season-meta`)
      .then((res) => res.json())
      .then((data) => {
        setSeasons(Array.isArray(data) ? data : []);
        setIsLoading(false);
        setErrorSeasonImages({});
      })
      .catch(() => setIsLoading(false));
  }, []);

  // 안내 문구 타이핑
  useEffect(() => {
    let i = 0;
    const text = "⚽ 선수후기";
    const interval = setInterval(() => {
      setReviewGuide(text.slice(0, i + 1));
      if (++i >= text.length) clearInterval(interval);
    }, 70);
    return () => clearInterval(interval);
  }, []);

  // 후기 불러오기
  const loadReviews = async () => {
    const q = new URLSearchParams();
    if (playerName.trim()) q.set("playerName", playerName.trim());
    const res = await fetch(`${API_BASE}/api/reviews?` + q.toString());
    if (!res.ok) throw new Error("리뷰 불러오기 실패");
    const data = await res.json();
    const items = data.items || [];
    setReviews(items);
    setFilteredReviews(items);
  };
  useEffect(() => {
    loadReviews().catch(console.error);
  }, [playerName]);

  const getSeasonImageUrl = (seasonId) =>
    errorSeasonImages[seasonId]
      ? PLACEHOLDER_URL
      : `${API_BASE}/proxy-season-image/${seasonId}`;

  const handleImageError = (seasonId) => {
    setErrorSeasonImages((prev) => ({ ...prev, [seasonId]: true }));
  };

  // 추천/비추천 투표
  const handleVote = async (id, type) => {
    setUserVotes((prevVotes) => {
      const currentVote = prevVotes[id] || null;

      setReviews((prevReviews) =>
        prevReviews.map((r) => {
          if (r.id !== id) return r;
          let likeChange = 0,
            dislikeChange = 0;

          if (currentVote === type) {
            if (type === "like") likeChange = -1;
            else dislikeChange = -1;
          } else if (currentVote === null) {
            if (type === "like") likeChange = 1;
            else dislikeChange = 1;
          } else {
            if (type === "like") {
              likeChange = 1;
              dislikeChange = -1;
            } else {
              likeChange = -1;
              dislikeChange = 1;
            }
          }
          return {
            ...r,
            likes: (r.likes || 0) + likeChange,
            dislikes: (r.dislikes || 0) + dislikeChange,
          };
        })
      );
      setFilteredReviews((prev) =>
        prev.map((r) =>
          r.id === id
            ? {
                ...r,
                likes:
                  (r.likes || 0) +
                  (currentVote === type
                    ? type === "like"
                      ? -1
                      : 0
                    : type === "like"
                    ? 1
                    : currentVote
                    ? -1
                    : 0),
                dislikes:
                  (r.dislikes || 0) +
                  (currentVote === type
                    ? type === "dislike"
                      ? -1
                      : 0
                    : type === "dislike"
                    ? 1
                    : currentVote
                    ? -1
                    : 0),
              }
            : r
        )
      );

      const likeDelta =
        currentVote === "like" && type === "like"
          ? -1
          : currentVote === "dislike" && type === "like"
          ? 1
          : currentVote === null && type === "like"
          ? 1
          : 0;

      const dislikeDelta =
        currentVote === "dislike" && type === "dislike"
          ? -1
          : currentVote === "like" && type === "dislike"
          ? 1
          : currentVote === null && type === "dislike"
          ? 1
          : 0;

      fetch(`${API_BASE}/api/reviews/${id}/vote`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ likeDelta, dislikeDelta }),
      }).catch(console.error);

      return { ...prevVotes, [id]: currentVote === type ? null : type };
    });
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!newReview.review || !newReview.seasonId || !newReview.playerName) {
      alert("시즌, 선수 이름, 후기 내용을 입력해주세요.");
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/api/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          seasonId: newReview.seasonId,
          playerName: newReview.playerName.trim(),
          review: newReview.review.trim(),
          imageUrl: newReview.imageUrl || null,
          videoUrl: newReview.videoUrl || null,
        }),
      });
      if (!res.ok) throw new Error("등록 실패");
      const created = await res.json();
      setReviews((prev) => [created, ...prev]);
      setFilteredReviews((prev) => [created, ...prev]);
      setNewReview({ seasonId: null, playerName: "", review: "", imageUrl: null, videoUrl: null });
      alert("후기가 등록되었습니다!");
      setReviewBoxOpen(false);
    } catch (err) {
      console.error(err);
      alert("등록 중 오류가 발생했습니다.");
    }
  };

  const applyFilter = () => {
    setFilteredReviews(reviews);
  };

  const handleResetSearch = () => {
    setPlayerName("");
  };

  const slideStyle = {
    maxHeight: reviewBoxOpen ? `${contentRef.current?.scrollHeight || 0}px` : "0px",
    overflow: "hidden",
    transition: "max-height 0.5s ease",
  };

  return (
    <div className="min-h-screen flex flex-col relative text-white">
      {/* 배경 */}
      <video autoPlay loop muted playsInline className="fixed top-0 left-0 w-full h-full object-cover z-[-1]">
        <source src="/122966-726547935_small.mp4" type="video/mp4" />
      </video>
      <div className="fixed top-0 left-0 w-full h-full bg-[rgba(24,24,28,0.7)] z-0 pointer-events-none" />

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

      {/* 타이틀 영역 margin-top 조정 */}
      <div className="flex w-full justify-center mt-4 sm:mt-6 lg:mt-8 px-4">
        <span className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-wider animate-pulse drop-shadow-2xl text-center">
          {reviewGuide}
        </span>
      </div>

      {/* 검색창 */}
      <div className="flex flex-col items-center mt-4 sm:mt-6 gap-3 z-10 px-4">
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 w-full max-w-[900px] p-4 flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            placeholder="선수 이름 검색"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            className="flex-1 border border-blue-400 rounded-lg px-4 py-2 bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:border-blue-500 text-sm sm:text-base"
          />
          <div className="flex gap-2">
            <button onClick={applyFilter} className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 hover:brightness-110 px-4 py-2 rounded-lg font-semibold shadow-md text-sm sm:text-base">
              검색
            </button>
            <button
              onClick={handleResetSearch}
              className="bg-gradient-to-r from-gray-500 to-gray-700 hover:brightness-110 px-4 py-2 rounded-lg font-semibold shadow-md text-sm sm:text-base whitespace-nowrap w-auto"
            >
              초기화
            </button>
          </div>
        </div>
      </div>

      {playerName && (
        <div className="flex justify-center mt-3 z-10 px-4">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 text-yellow-200 px-4 sm:px-6 py-2 rounded-full shadow font-semibold text-sm sm:text-base text-center">
            "{playerName}" 에 대한 후기
          </div>
        </div>
      )}

      {/* 작성 토글 */}
      <div className="flex justify-center mt-4 z-10 px-4">
        <button
          onClick={() => setReviewBoxOpen(!reviewBoxOpen)}
          className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-emerald-600 hover:brightness-110 text-white px-4 sm:px-6 py-2 rounded-lg shadow-lg font-semibold text-sm sm:text-base"
        >
          {reviewBoxOpen ? "▲ 후기 작성 닫기" : "▼ 후기 작성하기"}
        </button>
      </div>

      {/* 작성 폼 */}
      <div className="flex justify-center mt-2 z-10 px-4" style={slideStyle}>
        <div
          ref={contentRef}
          className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl w-full max-w-[900px] p-4 sm:p-6 border border-white/20"
        >
          <h2 className="text-lg sm:text-xl font-bold mb-4">후기 작성</h2>
          <div className="mb-3 flex flex-wrap gap-2">
            {isLoading ? (
              <p className="text-gray-200">시즌 로딩 중...</p>
            ) : (
              seasons.map((season) => {
                const isSelected = newReview.seasonId === season.seasonId;
                return (
                  <button
                    key={season.seasonId}
                    className={`rounded border transition transform hover:scale-110 ${
                      isSelected ? "border-green-400 scale-110 bg-green-300/20" : "border-white/20 bg-black/20 hover:shadow-lg"
                    }`}
                    style={{ width: "38px", height: "32px" }}
                    onClick={() =>
                      setNewReview({
                        ...newReview,
                        seasonId: isSelected ? null : season.seasonId,
                      })
                    }
                  >
                    <img
                      src={getSeasonImageUrl(season.seasonId)}
                      alt="시즌"
                      className="object-contain w-full h-full rounded"
                      onError={() => handleImageError(season.seasonId)}
                    />
                  </button>
                );
              })
            )}
          </div>
          <form onSubmit={handleReviewSubmit} className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="선수 이름"
              value={newReview.playerName}
              onChange={(e) => setNewReview({ ...newReview, playerName: e.target.value })}
              className="border border-blue-300 bg-white/10 text-white placeholder-gray-300 px-3 py-2 rounded text-sm sm:text-base"
            />
            <textarea
              placeholder="후기 내용"
              value={newReview.review}
              onChange={(e) => setNewReview({ ...newReview, review: e.target.value })}
              className="border border-blue-300 bg-white/10 text-white placeholder-gray-300 px-3 py-2 rounded min-h-[80px] text-sm sm:text-base"
            />
            <input
              type="file"
              accept="image/*"
              className="text-sm text-gray-300"
              onChange={(e) => setNewReview({ ...newReview, imageUrl: URL.createObjectURL(e.target.files[0]) })}
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:brightness-110 text-white px-4 py-2 rounded font-semibold shadow-lg text-sm sm:text-base mb-4"
            >
              등록하기
            </button>
          </form>
        </div>
      </div>

      {/* 후기 리스트 */}
      <div className="flex justify-center mt-6 mb-10 z-10 flex-1 px-4">
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl w-full max-w-[900px] p-4 sm:p-6 overflow-y-auto border border-white/20">
          {filteredReviews.length === 0 ? (
            <p className="text-gray-200 text-center py-8 text-sm sm:text-base">
              조건에 맞는 후기가 없습니다.
              <br />
              첫 후기를 남겨주세요!
            </p>
          ) : (
            filteredReviews.map((r) => (
              <div
                key={r.id}
                className="bg-white/20 backdrop-blur-sm border border-white/20 rounded-lg p-4 shadow-lg mb-3 transition hover:bg-white/30 hover:scale-[1.01]"
              >
                <div className="flex items-center mb-2 gap-2">
                  <img
                    src={getSeasonImageUrl(r.seasonId)}
                    alt="시즌"
                    className="w-8 h-6 rounded border border-white/20 object-contain"
                  />
                  <span className="font-semibold text-sm">{r.playerName}</span>
                </div>
                <p className="text-gray-100 mb-2 text-sm sm:text-base break-words">{r.review}</p>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs sm:text-sm text-gray-300">{r.date}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleVote(r.id, "like")}
                      className={`px-3 py-1 rounded-lg text-sm sm:text-base ${
                        userVotes[r.id] === "like" ? "bg-green-500 text-white" : "bg-gray-600 hover:bg-green-400"
                      }`}
                    >
                      👍 {r.likes ?? 0}
                    </button>
                    <button
                      onClick={() => handleVote(r.id, "dislike")}
                      className={`px-3 py-1 rounded-lg text-sm sm:text-base ${
                        userVotes[r.id] === "dislike" ? "bg-red-500 text-white" : "bg-gray-600 hover:bg-red-400"
                      }`}
                    >
                      👎 {r.dislikes ?? 0}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <Footer className="mt-auto" />
    </div>
  );
};

export default PlayerReview;
