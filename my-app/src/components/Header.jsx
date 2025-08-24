import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo1 from "../assets/logo1.png";

const Header = () => {
  const [nickname, setNickname] = useState("");
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (nickname.trim()) {
      navigate(`/search?nickname=${encodeURIComponent(nickname)}`);
      setNickname("");
    }
  };

  return (
    <header className="w-full fixed top-0 z-50 bg-neutral-700/30 backdrop-blur-sm border-b border-white/20 px-0 transition-all duration-200">
      <div className="flex items-center justify-between h-16 w-full">
        {/* 좌측: 로고 + 메뉴 */}
        <div className="flex items-center flex-shrink-0">
          <Link to="/" className="pl-4">
            <img src={logo1} alt="로고" className="w-32 min-w-[8rem]" />
          </Link>
          <nav className="flex items-center gap-6 ml-6 text-white font-bold">
            <Link
              to="/fatchnote"
              className="hover:text-green-400 transition"
            >
              피파 패치노트
            </Link>
            <Link
              to="/playerreview"
              className="hover:text-green-400 transition"
            >
              선수 후기
            </Link>
          </nav>
        </div>
        {/* 우측: 검색창 (sm 미만에서는 숨김) */}
        <div className="hidden sm:flex items-center pr-4 ml-auto">
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center border-2 border-white/60 rounded-full overflow-hidden"
          >
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="닉네임 검색"
              className="px-3 py-2 w-full bg-transparent text-white placeholder-gray-300 focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 text-white hover:text-green-400 transition whitespace-nowrap"
            >
              검색
            </button>
          </form>
        </div>
      </div>
    </header>
  );
};

export default Header;
