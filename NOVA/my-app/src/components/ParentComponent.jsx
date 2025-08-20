import React, { useState } from 'react';
import Modal from './Modal';
import PlayerDetailPopup from './PlayerDetailPopup';

const ParentComponent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [playerData, setPlayerData] = useState(null);

  const openPopup = (player) => {
    setPlayerData(player);
    setIsOpen(true);
  };

  const closePopup = () => {
    setIsOpen(false);
    setPlayerData(null);
  };

  return (
    <>
      {/* 예: 버튼 클릭 시 선수 정보 팝업 열기 */}
      <button onClick={() => openPopup(somePlayerObject)}>선수 상세 보기</button>

      {/* 모달 오픈시 배경 스크롤 차단 처리 */}
      <Modal isOpen={isOpen} onClose={closePopup}>
        <PlayerDetailPopup player={playerData} onClose={closePopup} />
      </Modal>
    </>
  );
};

export default ParentComponent;
