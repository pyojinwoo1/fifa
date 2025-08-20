import React from "react";

const Footer = ({ className = "" }) => {
  return (
    <footer
      className={`
        w-full bg-transparent text-gray-300 text-sm pt-10 pb-6 ${className}
      `}
      style={{
        background: "transparent",
        borderTop: "none",
        boxShadow: "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* 가운데: 데스크탑에만 */}
        <div className="hidden sm:block text-center text-xs sm:text-sm text-gray-400 w-auto flex-1">
          © 2025 주식회사 에이지엠. All rights reserved.
        </div>

        {/* 오른쪽 */}
        <div className="flex flex-col sm:flex-row items-center sm:items-center justify-center sm:justify-end w-full sm:w-auto text-center sm:text-right flex-shrink-0">
          <span className="text-xs sm:text-sm text-gray-400 break-words">
            [ 문의 ] jw00791@naver.com
          </span>
        </div>
      </div>
      {/* 모바일에서는 가운데만 중앙 정렬로 별도 표기 */}
      <div className="sm:hidden mt-4 text-center text-xs text-gray-400">
        © 2025 주식회사 에이지엠. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
