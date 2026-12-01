import { useState } from 'react';
import { OfflineIndicator } from './components/common/PWAInstallButton';
import { GameplayScreen } from './components/game/GameplayScreen';
import { HomeScreen } from './components/home/HomeScreen';
import { IranMapScreen } from './components/map/IranMapScreen';
import { LevelMapScreen } from './components/map/LevelMapScreen';
import { DailyRewardModal } from './components/modals/DailyRewardModal';
import { MissionsModal } from './components/modals/MissionsModal';
import { SettingsModal } from './components/modals/SettingsModal';
import { ShopModal } from './components/modals/ShopModal';
import { StatsAndBadgesModal } from './components/modals/StatsAndBadgesModal';
import { useGameStore } from './hooks/useGameStore';
import { ScreenView } from './types/game';

export default function App() {
  const {
    progress,
    canClaimDailyLogin,
    getLevelSave,
    selectLevel,
    recordFoundWord,
    recordBonusWord,
    spendHintLetter,
    spendHintWord,
    completeLevel,
    claimDailyMission,
    claimDailyLoginReward,
    claimFreeChest,
    toggleSound,
    toggleVibration,
    setTheme,
    resetProgress,
  } = useGameStore();

  const [screen, setScreen] = useState<ScreenView>('home');
  const [playingLevelId, setPlayingLevelId] = useState<number>(() =>
    Math.min(progress.currentLevelId, progress.maxUnlockedLevelId)
  );
  const [mapCityId, setMapCityId] = useState<number | undefined>(undefined);
  const [bazaarImageError, setBazaarImageError] = useState(false);

  const [activeModal, setActiveModal] = useState<
    null | 'missions' | 'daily' | 'shop' | 'stats' | 'settings'
  >(null);

  const handleStartPlay = () => {
    const targetLevel = Math.min(
      progress.currentLevelId,
      progress.maxUnlockedLevelId
    );
    setPlayingLevelId(targetLevel);
    selectLevel(targetLevel);
    setScreen('play');
  };

  const handleSelectLevel = (levelId: number) => {
    setPlayingLevelId(levelId);
    selectLevel(levelId);
    setScreen('play');
  };

  const handleOpenLevelMap = (cityId?: number) => {
    setMapCityId(cityId);
    setScreen('levelMap');
  };

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-persian-cream text-[#3B2314]">
      {/* Optional Scenic Persian Bazaar Backdrop with legible creamy scrim */}
      {progress.settings.theme === 'bazaar' && !bazaarImageError && (
        <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none">
          <img
            src="./assets/aistudio/image-1796065989077_9562263c.jpeg"
            alt="پس‌زمینه بازار سنتی ایران"
            referrerPolicy="no-referrer"
            onError={() => setBazaarImageError(true)}
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFF8EB]/70 via-[#FFF4DA]/55 to-[#F8E2B4]/80" />
        </div>
      )}

      {/* Main Screen Router */}
      <div className="relative z-10">
        {screen === 'home' && (
          <HomeScreen
            progress={progress}
            canClaimDailyLogin={canClaimDailyLogin}
            onStartPlay={handleStartPlay}
            onOpenLevelMap={() => handleOpenLevelMap()}
            onOpenIranMap={() => setScreen('iranMap')}
            onOpenMissions={() => setActiveModal('missions')}
            onOpenDailyReward={() => setActiveModal('daily')}
            onOpenShop={() => setActiveModal('shop')}
            onOpenStats={() => setActiveModal('stats')}
            onOpenSettings={() => setActiveModal('settings')}
          />
        )}

        {screen === 'play' && (
          <GameplayScreen
            levelId={playingLevelId}
            coins={progress.coins}
            bonusMeterCount={progress.bonusMeterCount}
            levelSave={getLevelSave(playingLevelId)}
            onGoHome={() => setScreen('home')}
            onOpenLevelMap={() => handleOpenLevelMap()}
            onOpenShop={() => setActiveModal('shop')}
            onFoundWord={recordFoundWord}
            onBonusWord={recordBonusWord}
            onSpendHintLetter={spendHintLetter}
            onSpendHintWord={spendHintWord}
            onCompleteLevel={completeLevel}
            onNextLevel={(nextId) => {
              setPlayingLevelId(nextId);
              selectLevel(nextId);
            }}
          />
        )}

        {screen === 'levelMap' && (
          <LevelMapScreen
            progress={progress}
            initialCityId={mapCityId}
            onSelectLevel={handleSelectLevel}
            onGoHome={() => setScreen('home')}
            onOpenIranMap={() => setScreen('iranMap')}
            onOpenShop={() => setActiveModal('shop')}
          />
        )}

        {screen === 'iranMap' && (
          <IranMapScreen
            progress={progress}
            onGoHome={() => setScreen('home')}
            onOpenShop={() => setActiveModal('shop')}
            onOpenCityLevels={(cityId) => handleOpenLevelMap(cityId)}
          />
        )}
      </div>

      {/* Modals */}
      <MissionsModal
        open={activeModal === 'missions'}
        onClose={() => setActiveModal(null)}
        missions={progress.dailyMissions}
        onClaim={claimDailyMission}
      />

      <DailyRewardModal
        open={activeModal === 'daily'}
        onClose={() => setActiveModal(null)}
        loginStreak={progress.loginStreak}
        canClaim={canClaimDailyLogin}
        onClaim={claimDailyLoginReward}
      />

      <ShopModal
        open={activeModal === 'shop'}
        onClose={() => setActiveModal(null)}
        coins={progress.coins}
        maxUnlockedLevelId={progress.maxUnlockedLevelId}
        bonusMeterCount={progress.bonusMeterCount}
        claimedFreeChests={progress.claimedFreeChests}
        onClaimFreeChest={claimFreeChest}
      />

      <StatsAndBadgesModal
        open={activeModal === 'stats'}
        onClose={() => setActiveModal(null)}
        progress={progress}
      />

      <SettingsModal
        open={activeModal === 'settings'}
        onClose={() => setActiveModal(null)}
        settings={progress.settings}
        onToggleSound={toggleSound}
        onToggleVibration={toggleVibration}
        onSetTheme={setTheme}
        onResetProgress={resetProgress}
      />

      <OfflineIndicator />
    </div>
  );
}
