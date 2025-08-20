import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const notices = [
  // 1. 점검
  {
    id: 1,
    category: "점검",
    title: "8/7(목) 정기점검 (오전 2시 ~ 오후 1시)",
    date: "2024-08-06",
    detail: (
      <>
        <section className="mb-3">
          <div className="text-lg font-bold text-pink-700 flex items-center mb-2">
            <span className="mr-2">🛠️</span> 점검 개요
          </div>
          <ul className="list-disc ml-6 mb-2 text-base">
            <li>일정: 8/7(목) 오전 2시 ~ 오후 1시 (11시간)</li>
            <li>정기 시스템 안정화, 서버 최적화, DB 성능 개선, 신규 기능 적용 등 진행</li>
          </ul>
        </section>
        <section className="bg-pink-50 rounded-lg p-3 mb-2">
          <div className="font-semibold text-pink-600 mb-1">✅ 점검 영향</div>
          <ul className="list-disc ml-4 text-sm">
            <li>모든 게임/웹/모바일 서비스 점검 시간 동안 이용 불가</li>
            <li>점검 후 전체 서비스 순차 정상화</li>
          </ul>
        </section>
        <section>
          <div className="font-semibold text-gray-700 mb-1">💡 참고</div>
          <ul className="list-disc ml-4 text-sm">
            <li>예정보다 빠른 조기 오픈 시 공지 예정</li>
            <li>점검 종료 후 접속 시 보상 지급될 수 있음</li>
          </ul>
        </section>
      </>
    )
  },
  {
    id: 2,
    category: "점검",
    title: "(완료) 7/31(목) 정기점검 (오전 3시 ~ 낮 12시 40분)",
    date: "2024-07-29",
    detail: (
      <>
        <section className="mb-3">
          <div className="text-lg font-bold text-blue-700 flex items-center mb-2">
            <span className="mr-2">🔧</span> 점검 요약
          </div>
          <ul className="list-disc ml-6 mb-2 text-base">
            <li>7/31(목) 오전 3시 ~ 낮 12시 40분, 총 9시간 40분 소요</li>
            <li>서버 스케일링, 보안 패치, 이벤트 및 신규 컨텐츠 적용</li>
          </ul>
        </section>
        <section className="bg-blue-50 rounded-lg p-3 mb-2">
          <div className="font-semibold text-blue-600 mb-1">📢 패치 내용</div>
          <ul className="list-disc ml-4 text-sm">
            <li>버그 수정, 밸런스 조정, 시스템 이벤트 데이터 반영</li>
            <li>긴급 보안 취약점 개선</li>
          </ul>
        </section>
        <section>
          <div className="font-semibold text-gray-700 mb-1">✅ 점검 완료</div>
          <ul className="list-disc ml-4 text-sm">
            <li>예정 시간 내 정상 종료 및 전체 서비스 재개</li>
          </ul>
        </section>
      </>
    )
  },
  {
    id: 3,
    category: "점검",
    title: "(완료) 7/24(목) 정기점검 (오전 2시 ~ 오후 2시)",
    date: "2024-07-22",
    detail: (
      <>
        <section className="mb-3">
          <div className="text-lg font-bold text-green-700 flex items-center mb-2">
            <span className="mr-2">⚙️</span> 장시간 점검
          </div>
          <ul className="list-disc ml-6 mb-2 text-base">
            <li>7/24(목) 오전 2시 ~ 오후 2시 (12시간)</li>
            <li>대규모 시스템 안정화, DB 백업, 하드웨어 점검</li>
          </ul>
        </section>
        <section className="bg-green-50 rounded-lg p-3 mb-2">
          <div className="font-semibold text-green-700 mb-1">🛡️ 주요 작업</div>
          <ul className="list-disc ml-4 text-sm">
            <li>서버 장비 업그레이드 및 네트워크 최적화</li>
            <li>맞춤형 지원 패치 진행</li>
          </ul>
        </section>
        <section>
          <div className="font-semibold text-gray-700 mb-1">💡 안내</div>
          <ul className="list-disc ml-4 text-sm">
            <li>점검 후 순차적 오픈, 일부 기능 정상화 시간 소요 예상</li>
          </ul>
        </section>
      </>
    )
  },
  {
    id: 4,
    category: "점검",
    title: "(조기 오픈) 7/17(목) 정기점검 (오전 3시 ~ 오전 11시)",
    date: "2024-07-15",
    detail: (
      <>
        <section className="mb-3">
          <div className="text-lg font-bold text-violet-700 flex items-center mb-2">
            <span className="mr-2">🚀</span> 조기 오픈
          </div>
          <ul className="list-disc ml-6 mb-2 text-base">
            <li>예정보다 이른 오전 11시 종료 (8시간)</li>
            <li>긴급 패치·안정화 진행 및 서비스 속 복구</li>
          </ul>
        </section>
        <section className="bg-violet-50 rounded-lg p-3 mb-2">
          <div className="font-semibold text-violet-700 mb-1">⏰ 조기 오픈 사유</div>
          <ul className="list-disc ml-4 text-sm">
            <li>효율적 작업 완료로 빠른 서비스 재개</li>
            <li>이용자 불편 최소화에 중점</li>
          </ul>
        </section>
      </>
    )
  },
  {
    id: 5,
    category: "점검",
    title: "(조기 오픈) 7/10(목) 정기점검 (오전 3시 ~ 오전 11시 15분)",
    date: "2024-07-08",
    detail: (
      <>
        <section className="mb-3">
          <div className="text-lg font-bold text-purple-700 flex items-center mb-2">
            <span className="mr-2">⏩</span> 조기 오픈
          </div>
          <ul className="list-disc ml-6 mb-2 text-base">
            <li>오전 3시 ~ 오전 11시 15분, 당초 계획보다 45분 조기 오픈</li>
            <li>서버/모바일 전체 시스템 및 데이터 안정화</li>
          </ul>
        </section>
        <section className="bg-purple-50 rounded-lg p-3 mb-2">
          <div className="font-semibold text-purple-700 mb-1">💡 참고</div>
          <ul className="list-disc ml-4 text-sm">
            <li>신속 작업 마감, 서비스 차질 최소화</li>
          </ul>
        </section>
      </>
    )
  },
  {
    id: 6,
    category: "점검",
    title: "(완료) 7/3(목) 정기점검 (오전 4시 ~ 낮 12시)",
    date: "2024-07-01",
    detail: (
      <>
        <section className="mb-3">
          <div className="text-lg font-bold text-sky-700 flex items-center mb-2">
            <span className="mr-2">🌐</span> 정기 점검
          </div>
          <ul className="list-disc ml-6 mb-2 text-base">
            <li>7/3(목) 오전 4시 ~ 낮 12시 (8시간)</li>
            <li>친구 시스템, 랭킹, 알림 등 기능 강화 및 서버 안정화</li>
          </ul>
        </section>
        <section className="bg-sky-50 rounded-lg p-3 mb-2">
          <div className="font-semibold text-sky-700 mb-1">📄 주요 내용</div>
          <ul className="list-disc ml-4 text-sm">
            <li>시스템 최적화 및 편의성 개선</li>
            <li>앱 연동 기능 일부 개선</li>
          </ul>
        </section>
      </>
    )
  },
  {
    id: 7,
    category: "점검",
    title: "(완료) 6/26(목) 정기점검 (PC: 오전 2시~오후 1시 30분, 모바일: 오후 5시 완료)",
    date: "2024-06-24",
    detail: (
      <>
        <section className="mb-3">
          <div className="text-lg font-bold text-teal-700 flex items-center mb-2">
            <span className="mr-2">💻</span> PC/모바일 분할 점검
          </div>
          <ul className="list-disc ml-6 mb-2 text-base">
            <li>PC: 오전 2시~오후 1시 30분 / 모바일: 오후 5시까지</li>
            <li>모든 서비스 플랫폼 분할로 순차 점검 진행</li>
          </ul>
        </section>
        <section className="bg-teal-50 rounded-lg p-3 mb-2">
          <div className="font-semibold text-teal-700 mb-1">🟢 점검 완료</div>
          <ul className="list-disc ml-4 text-sm">
            <li>PC/모바일 동일하게 정상 재개</li>
          </ul>
        </section>
        <section>
          <div className="font-semibold text-gray-700 mb-1">💡 안내</div>
          <ul className="list-disc ml-4 text-sm">
            <li>점검 시간 중 플랫폼 간 연쇄 이용 불가</li>
          </ul>
        </section>
      </>
    )
  },
  {
    id: 8,
    category: "점검",
    title: "(조기 오픈) 6/19(목) 정기점검 (오전 3시 30분 ~ 오후 2시 10분)",
    date: "2024-06-17",
    detail: (
      <>
        <section className="mb-3">
          <div className="text-lg font-bold text-amber-700 flex items-center mb-2">
            <span className="mr-2">✅</span> 조기 오픈 및 점검 개요
          </div>
          <ul className="list-disc ml-6 mb-2 text-base">
            <li>오전 3시 30분 ~ 오후 2시 10분, 예상보다 빠른 서비스 정상화</li>
            <li>신규 시즌 선수 데이터 대규모 반영</li>
          </ul>
        </section>
        <section className="bg-amber-50 rounded-lg p-3 mb-2">
          <div className="font-semibold text-amber-700 mb-1">👀 유의사항</div>
          <ul className="list-disc ml-4 text-sm">
            <li>점검 직후 바로 적용된 내용 확인 필요</li>
          </ul>
        </section>
      </>
    )
  },

  // 2. 공지
  {
    id: 101,
    category: "공지",
    title: "쏘니의 훈련캠프 ‘Son이 가요! Son이 가!’ 당첨자 발표",
    date: "6일 전",
    detail: (
      <>
        <section className="mb-2">
          <div className="font-bold text-blue-700 flex items-center mb-1">
            <span className="mr-2">🎉</span>
            당첨자 안내
          </div>
          <ul className="ml-2 mb-2 text-[1.05em]">
            <li>‘Son이 가요! Son이 가!’ 훈련캠프 이벤트 당첨자 명단 공개</li>
            <li>당첨된 유저는 별도 개별 안내와 보상 예정</li>
          </ul>
        </section>
        <section className="mt-4 flex flex-col gap-1 text-[0.99em]">
          <div className="flex items-center text-blue-700">
            <span className="mr-2">🔗</span>
            자세한 명단, 당첨 정보는 공식 홈페이지 참조
          </div>
        </section>
      </>
    )
  },
  {
    id: 102,
    category: "공지",
    title: "7/10(목) 신규 에이전트 안내",
    date: "6일 전",
    detail: (
      <>
        <section className="mb-2">
          <div className="font-bold text-blue-700 flex items-center mb-1">
            <span className="mr-2">🆕</span>
            신규 에이전트 출시!
          </div>
          <ul className="ml-2 mb-2 text-[1.05em]">
            <li>7월 10일, 새로운 에이전트 시스템 도입 공지</li>
            <li>스카우터·전력분석실 등 다양한 연동 기능 확장</li>
          </ul>
        </section>
        <section>
          <div className="flex items-center text-green-700">
            <span className="mr-2">💡</span>
            능력치, 영입 조건 등 공식 사이트에서 확인 가능
          </div>
        </section>
      </>
    )
  },
  {
    id: 103,
    category: "공지",
    title: "7/10(목) 전력분석실 업데이트 안내",
    date: "6일 전",
    detail: (
      <>
        <section className="mb-2">
          <div className="font-bold text-blue-700 flex items-center mb-1">
            <span className="mr-2">🔍</span>
            전력분석실 개편
          </div>
          <ul className="ml-2 mb-2 text-[1.05em]">
            <li>전력분석실 UI/UX 전면 개선, 기능 강화</li>
            <li>개별 선수 비교, 리포트 공유 등 신규 기능 추가</li>
          </ul>
        </section>
      </>
    )
  },
  {
    id: 104,
    category: "공지",
    title: "7/10(목) 신규 스카우터 추가 및 일부 스카우터 최대 투입 금액 상향 안내",
    date: "6일 전",
    detail: (
      <>
        <section className="mb-2">
          <div className="font-bold text-blue-700 flex items-center mb-1">
            <span className="mr-2">🧑‍💼</span>
            스카우터 정책 변경
          </div>
          <ul className="ml-2 mb-2 text-[1.05em]">
            <li>신규 스카우터 1종 추가, 영입 선수 범위 확대</li>
            <li>일부 스카우터 최대 투입금 2,000억 BP까지 상향</li>
          </ul>
        </section>
      </>
    )
  },
  {
    id: 105,
    category: "공지",
    title: "25TOTS 온 더 비치 라이브 방송 구매 특전 & 채팅/시청 이벤트 당첨자 발표",
    date: "7.7(월)",
    detail: (
      <>
        <section className="mb-2">
          <div className="font-bold text-blue-700 flex items-center mb-1">
            <span className="mr-2">🎁</span>
            라이브방송 이벤트 당첨
          </div>
          <ul className="ml-2 mb-2 text-[1.05em]">
            <li>25TOTS 온 더 비치 다양한 채널 이벤트 당첨자 안내</li>
            <li>구매, 채팅, 시청 등 부문별 세부 명단 공개</li>
          </ul>
        </section>
      </>
    )
  },
  {
    id: 106,
    category: "공지",
    title: "[7/15(화) 갱신] 7/3(목) 무점검 패치 안내 (PC 버전)",
    date: "7.4(금)",
    detail: (
      <>
        <section className="mb-2">
          <div className="font-bold text-blue-700 flex items-center mb-1">
            <span className="mr-2">🛠️</span>
            무점검 패치
          </div>
          <ul className="ml-2 mb-2 text-[1.05em]">
            <li>7/3(목) 무점검 서버패치(PC), 7/15 갱신 현황 안내</li>
            <li>게임 중단 없이 즉시 패치 반영</li>
          </ul>
        </section>
        <section>
          <div className="flex items-center text-green-700">
            <span className="mr-2">💡</span>
            서비스 유지, 상세 패치내용 홈페이지 참고
          </div>
        </section>
      </>
    )
  },
  {
    id: 107,
    category: "공지",
    title: "7/3(목) 단기 트레이드 의뢰 '트로피컬 프리미엄 스카우터' 진행 안내",
    date: "7.3(목)",
    detail: (
      <>
        <section className="mb-2">
          <div className="font-bold text-blue-700 flex items-center mb-1">
            <span className="mr-2">🌴</span>
            단기 트레이드&프리미엄
          </div>
          <ul className="ml-2 mb-2 text-[1.05em]">
            <li>기간 한정 트로피컬 프리미엄 스카우터 의뢰 진행 안내</li>
            <li>특화된 시즌 영입 기회 - 마감 일정 주의!</li>
          </ul>
        </section>
        <section>
          <div className="flex items-center text-pink-600">
            <span className="mr-2">💡</span>
            일정 마감 주의, 단기 이벤트
          </div>
        </section>
      </>
    )
  },
  {
    id: 108,
    category: "공지",
    title: "No.7 베컴의 난 둘 다 데이비드 베컴 싸인 유니폼 지급 이벤트 당첨자 발표",
    date: "7.3(목)",
    detail: (
      <>
        <section className="mb-2">
          <div className="font-bold text-blue-700 flex items-center mb-1">
            <span className="mr-2">🎉</span>
            베컴 유니폼 이벤트 당첨
          </div>
          <ul className="ml-2 mb-2 text-[1.05em]">
            <li>데이비드 베컴 싸인 유니폼 지급 이벤트 당첨자 발표</li>
            <li>당첨자 개별 연락 및 상품 발송 예정</li>
          </ul>
        </section>
      </>
    )
  },

  // 3. 이벤트
  {
    id: 201,
    category: "이벤트",
    title: "[25TOTS 5강 획득 기회!] '익스트림 버닝' 기념 접속 이벤트 사전 안내",
    date: "18시간 전",
    detail: (
      <>
        <section className="mb-2">
          <div className="font-bold text-pink-700 flex items-center mb-1">
            <span className="mr-2">🔥</span>
            대규모 버닝 이벤트 예고
          </div>
          <ul className="ml-2 mb-2 text-base">
            <li>25TOTS 5강 확정 획득 기회, 대규모 버닝 시즌!</li>
            <li>이벤트 기간 중 접속 시 누구나 다양한 보상 수령 가능</li>
          </ul>
        </section>
        <section className="bg-pink-50 rounded-lg p-3 mb-2">
          <div className="font-semibold text-pink-700 mb-1">🎁 보상 및 혜택</div>
          <ul className="list-disc ml-4 text-sm">
            <li>5강 선수팩, BP, 다양한 포인트 즉시 지급</li>
            <li>추첨을 통한 초대형 슈퍼 보상 추가 제공</li>
          </ul>
        </section>
        <section>
          <div className="flex items-center text-pink-600">
            <span className="mr-2">💬</span> 이벤트 기간 내 매일 출석 추천!
          </div>
        </section>
      </>
    )
  },
  {
    id: 202,
    category: "이벤트",
    title: "아무런 이유 없이 드리는 보상",
    date: "6일 전",
    detail: (
      <>
        <section className="mb-2">
          <div className="font-bold text-orange-700 flex items-center mb-1">
            <span className="mr-2">🎊</span>
            이유 없는 깜짝 선물!
          </div>
          <ul className="ml-2 mb-2 text-base">
            <li>모든 이용자에게 즉시 제공되는 특별 보상</li>
            <li>계정당 1회 지급, 별도의 조건 없이 수령 가능</li>
          </ul>
        </section>
        <section className="bg-orange-50 rounded-lg p-3 mb-2">
          <div className="font-semibold text-orange-700 mb-1">🎁 보상 내역</div>
          <ul className="list-disc ml-4 text-sm">
            <li>아이템, BP 등 랜덤 선물</li>
            <li>접속 시 자동 보상 수령</li>
          </ul>
        </section>
      </>
    )
  },
  {
    id: 203,
    category: "이벤트",
    title: "[24KB 8강, 1조 BP 기회!] 7월 A매치 2,3차전 기념 접속 이벤트 사전 안내",
    date: "7.8(화)",
    detail: (
      <>
        <section className="mb-2">
          <div className="font-bold text-blue-700 flex items-center mb-1">
            <span className="mr-2">⚽</span>
            7월 A매치 접속 이벤트
          </div>
          <ul className="ml-2 mb-2 text-base">
            <li>24KB 8강 진출 기념, 1조 BP 획득 찬스!</li>
            <li>2·3차전 경기와 연계, 특별 출석 이벤트</li>
          </ul>
        </section>
        <section className="bg-blue-50 rounded-lg p-3 mb-2">
          <div className="font-semibold text-blue-700 mb-1">🎁 보상/내용</div>
          <ul className="list-disc ml-4 text-sm">
            <li>접속 시 1조 BP 및 서프라이즈 아이템 지급</li>
            <li>추첨을 통해 추가 슈퍼 보상 제공</li>
          </ul>
        </section>
        <section>
          <div className="flex items-center text-blue-700">
            <span className="mr-2">💡</span>
            선수단 관리, 이벤트 출석 필수!
          </div>
        </section>
      </>
    )
  },
  {
    id: 204,
    category: "이벤트",
    title: "7/7(월) 7월 A매치 기념! 1차 접속 이벤트 사전 안내",
    date: "7.3(목)",
    detail: (
      <>
        <section className="mb-2">
          <div className="font-bold text-lime-700 flex items-center mb-1">
            <span className="mr-2">🌟</span>
            7월 A매치 1차 특별 접속
          </div>
          <ul className="ml-2 mb-2 text-base">
            <li>7/7 당일 첫 접속 시 한정 아이템 제공</li>
            <li>선착순 한정 수량, 빠른 참여 필수!</li>
          </ul>
        </section>
        <section className="bg-lime-50 rounded-lg p-3 mb-2">
          <div className="font-semibold text-lime-700 mb-1">🎁 자세한 내용</div>
          <ul className="list-disc ml-4 text-sm">
            <li>한정판 아이템 및 BP 등 깜짝 보상</li>
            <li>응모 완료 시 자동 지급</li>
          </ul>
        </section>
      </>
    )
  },
  {
    id: 205,
    category: "이벤트",
    title: "7/5(토) Chill한 7월 여름 시작! 토요일 접속 이벤트 안내",
    date: "7.1(화)",
    detail: (
      <>
        <section className="mb-2">
          <div className="font-bold text-cyan-700 flex items-center mb-1">
            <span className="mr-2">❄️</span>
            Chill한 여름 특별 접속
          </div>
          <ul className="ml-2 mb-2 text-base">
            <li>7월 첫 토요일, 출석만 해도 쿨한 여름 보상 지급</li>
          </ul>
        </section>
        <section className="bg-cyan-50 rounded-lg p-3 mb-2">
          <div className="font-semibold text-cyan-700 mb-1">🎁 보상/상품</div>
          <ul className="list-disc ml-4 text-sm">
            <li>한정 부스트 아이템, BP 등 다양한 여름 선물</li>
          </ul>
        </section>
      </>
    )
  },
  {
    id: 206,
    category: "이벤트",
    title: "(FCOM 모바일 한정) 특별 수수료 할인 쿠폰 지급 안내",
    date: "6.26(목)",
    detail: (
      <>
        <section className="mb-2">
          <div className="font-bold text-violet-700 flex items-center mb-1">
            <span className="mr-2">📱</span>
            FCOM 모바일 전용! 수수료 할인 쿠폰 지급
          </div>
          <ul className="ml-2 mb-2 text-base">
            <li>모바일 앱 한정, FCOM 쿠폰 무료 지급</li>
            <li>쿠폰 등록 즉시 수수료 할인 혜택</li>
          </ul>
        </section>
        <section className="bg-violet-50 rounded-lg p-3 mb-2">
          <div className="font-semibold text-violet-700 mb-1">🎟️ 쿠폰 정보</div>
          <ul className="list-disc ml-4 text-sm">
            <li>FCOM 앱(모바일)에서만 사용 가능</li>
            <li>쿠폰 등록 시 즉시 할인 적용</li>
          </ul>
        </section>
      </>
    )
  },
  {
    id: 207,
    category: "이벤트",
    title: "여름맞이 수수료 할인 쿠폰 지급 안내",
    date: "6.26(목)",
    detail: (
      <>
        <section className="mb-2">
          <div className="font-bold text-yellow-700 flex items-center mb-1">
            <span className="mr-2">☀️</span>
            여름맞이 전용 쿠폰
          </div>
          <ul className="ml-2 mb-2 text-base">
            <li>모든 유저에게 게임쿠폰 지급, 계정당 1회</li>
            <li>플랫폼 구분없이 누구나 혜택</li>
          </ul>
        </section>
        <section className="bg-yellow-50 rounded-lg p-3 mb-2">
          <div className="font-semibold text-yellow-700 mb-1">🎟️ 쿠폰 혜택</div>
          <ul className="list-disc ml-4 text-sm">
            <li>게임 내 쿠폰 등록 후 수수료 즉시 할인</li>
          </ul>
        </section>
      </>
    )
  },
  {
    id: 208,
    category: "이벤트",
    title: "여름 맞이 강화 부스트 이벤트 안내",
    date: "6.24(화)",
    detail: (
      <>
        <section className="mb-2">
          <div className="font-bold text-lime-700 flex items-center mb-1">
            <span className="mr-2">📈</span>
            여름 한정 강화이벤트
          </div>
          <ul className="ml-2 mb-2 text-base">
            <li>여름 시즌 한정 강화 확률 UP, 추가 보상 제공</li>
          </ul>
        </section>
        <section className="bg-lime-50 rounded-lg p-3 mb-2">
          <div className="font-semibold text-lime-700 mb-1">⚡ 이벤트 혜택</div>
          <ul className="list-disc ml-4 text-sm">
            <li>성공 시 추가 에너지·아이템 즉시 지급</li>
            <li>이벤트 기간 내 강화 시 전용 보너스 적용</li>
          </ul>
        </section>
      </>
    )
  }
];


const categories = ["점검", "공지", "이벤트"];

export default function FCNews() {
  const [selectedCat, setSelectedCat] = useState("점검");
  const [openId, setOpenId] = useState(null);

  const filtered = notices.filter(({ category }) => category === selectedCat);
  const openDetail = (id) => setOpenId(id);
  const closeDetail = () => setOpenId(null);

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
        style={{
          background: "rgba(24,24,28,0.7)",
          zIndex: -1,
          pointerEvents: "none",
        }}
      />
      <Header />

      <main className="flex-1 flex flex-col items-center pt-24 relative z-10 text-black px-2 sm:px-4">
        <div className="w-full max-w-4xl flex flex-col items-center">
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
                  }
                  focus:outline-none`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 리스트 */}
          <div className="w-full bg-white/95 rounded-2xl shadow-2xl px-4 sm:px-8 py-6 text-black backdrop-blur-md">
            {filtered.length ? (
              filtered.map(({ id, category, title, date }) => (
                <div
                  key={id}
                  className="mb-6 sm:mb-7 pb-5 border-b border-gray-200 last:mb-0 last:pb-0 last:border-b-0 flex items-center justify-between cursor-pointer group"
                  onClick={() => openDetail(id)}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2 py-1 rounded text-xs sm:text-sm font-bold
                        bg-yellow-100 text-yellow-800 border border-yellow-300
                        whitespace-nowrap`}
                    >
                      {category}
                    </span>
                    <span className="font-bold text-base sm:text-lg group-hover:underline whitespace-pre-line max-w-[calc(100vw-100px)]">
                      {title}
                    </span>
                  </div>
                  <span className="text-sm sm:text-base text-gray-500 whitespace-nowrap">{date}</span>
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

      {/* 팝업 모달 */}
      {openId && (
        <Modal onClose={closeDetail}>
          <NoticeDetail notice={notices.find(n => n.id === openId)} />
        </Modal>
      )}
      <Footer />
    </div>
  );
}

function Modal({ children, onClose }) {
  React.useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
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
  return (
    <section>
      <h2 className="text-2xl sm:text-3xl font-bold mb-4">{notice.title}</h2>
      <time className="block text-gray-500 mb-3 text-sm sm:text-base">{notice.date}</time>
      <div className="prose max-w-none space-y-3 text-black text-sm sm:text-base">{notice.detail}</div>
    </section>
  );
}