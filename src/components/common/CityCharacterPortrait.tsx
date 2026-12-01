import React, { useState } from 'react';
import { Lock } from 'lucide-react';

interface CityCharacterPortraitProps {
  cityId: number;
  locked?: boolean;
  size?: 'pin' | 'avatar' | 'card' | 'hero';
  className?: string;
}

/**
 * Generated high-detail painterly character portraits for flagship cities.
 * Secondary cities (7-11, 13-16) render crisp hand-crafted SVG portraits with regional attire & souvenirs.
 */
const CITY_IMAGE_MAP: Record<number, string> = {
  1: './src/assets/images/char_isfahan_1796116833402.jpg',
  2: './src/assets/images/char_shiraz_1796116834451.jpg',
  3: './src/assets/images/char_tehran_1796116835443.jpg',
  4: './src/assets/images/char_mashhad_1796116835720.jpg',
  5: './src/assets/images/char_tabriz_1796116835801.jpg',
  12: './src/assets/images/char_ahvaz_1796116836679.jpg',
};

interface CharacterConfig {
  bgTop: string;
  bgBottom: string;
  coat: string;
  coatTrim: string;
  shirt: string;
  skin: string;
  hair: string;
  gender: 'm' | 'f';
  hat: 'qajar' | 'felt' | 'turban' | 'papakh' | 'chafiyeh' | 'scarf' | 'sailor' | 'kurdish' | 'none';
  mustache: boolean;
  landmark: 'bridge' | 'dome' | 'mountain' | 'palms' | 'windcatcher' | 'sea' | 'forest';
  souvenirType: 'gaz' | 'faloodeh' | 'pottery' | 'saffron' | 'carpet' | 'baklava' | 'rosewater' | 'tea' | 'orange' | 'vase' | 'pistachio' | 'falafel' | 'fish' | 'pastry' | 'honey' | 'shells';
}

const CITY_CHARACTERS: Record<number, CharacterConfig> = {
  1: { bgTop: '#7DD3FC', bgBottom: '#FDE68A', coat: '#0F766E', coatTrim: '#FBBF24', shirt: '#FFFBEB', skin: '#EAB38F', hair: '#1F2937', gender: 'm', hat: 'qajar', mustache: true, landmark: 'bridge', souvenirType: 'gaz' },
  2: { bgTop: '#F9A8D4', bgBottom: '#FEF3C7', coat: '#7C2D12', coatTrim: '#F59E0B', shirt: '#FFFDF7', skin: '#E7B08A', hair: '#292524', gender: 'm', hat: 'felt', mustache: true, landmark: 'dome', souvenirType: 'faloodeh' },
  3: { bgTop: '#93C5FD', bgBottom: '#FDE68A', coat: '#1E3A8A', coatTrim: '#FBBF24', shirt: '#F8FAFC', skin: '#EBB896', hair: '#1C1917', gender: 'f', hat: 'scarf', mustache: false, landmark: 'mountain', souvenirType: 'pottery' },
  4: { bgTop: '#5EEAD4', bgBottom: '#FEF3C7', coat: '#0D9488', coatTrim: '#FDE047', shirt: '#FFFBEB', skin: '#E6AE87', hair: '#1F2937', gender: 'm', hat: 'turban', mustache: true, landmark: 'dome', souvenirType: 'saffron' },
  5: { bgTop: '#FCA5A5', bgBottom: '#FDE68A', coat: '#991B1B', coatTrim: '#F59E0B', shirt: '#FFFBEB', skin: '#EDC1A1', hair: '#27272A', gender: 'm', hat: 'papakh', mustache: true, landmark: 'mountain', souvenirType: 'carpet' },
  6: { bgTop: '#FCD34D', bgBottom: '#FDE68A', coat: '#92400E', coatTrim: '#FBBF24', shirt: '#FEF3C7', skin: '#E2A67E', hair: '#1F2937', gender: 'm', hat: 'felt', mustache: true, landmark: 'windcatcher', souvenirType: 'baklava' },
  7: { bgTop: '#FDA4AF', bgBottom: '#FFF1F2', coat: '#BE123C', coatTrim: '#FDE047', shirt: '#FFF1F2', skin: '#EAB694', hair: '#27272A', gender: 'f', hat: 'scarf', mustache: false, landmark: 'dome', souvenirType: 'rosewater' },
  8: { bgTop: '#6EE7B7', bgBottom: '#D1FAE5', coat: '#047857', coatTrim: '#F43F5E', shirt: '#FFFDF7', skin: '#F0C5A6', hair: '#292524', gender: 'f', hat: 'scarf', mustache: false, landmark: 'forest', souvenirType: 'tea' },
  9: { bgTop: '#86EFAC', bgBottom: '#FEF9C3', coat: '#15803D', coatTrim: '#FBBF24', shirt: '#FFFBEB', skin: '#EAC09F', hair: '#1C1917', gender: 'm', hat: 'felt', mustache: true, landmark: 'forest', souvenirType: 'orange' },
  10: { bgTop: '#A5B4FC', bgBottom: '#FEF3C7', coat: '#4338CA', coatTrim: '#FBBF24', shirt: '#F8FAFC', skin: '#E5AE87', hair: '#1F2937', gender: 'm', hat: 'felt', mustache: true, landmark: 'mountain', souvenirType: 'vase' },
  11: { bgTop: '#FDBA74', bgBottom: '#FEF3C7', coat: '#9A3412', coatTrim: '#FBBF24', shirt: '#FFFBEB', skin: '#DFA378', hair: '#1F2937', gender: 'm', hat: 'turban', mustache: true, landmark: 'windcatcher', souvenirType: 'pistachio' },
  12: { bgTop: '#7DD3FC', bgBottom: '#FDE68A', coat: '#F8FAFC', coatTrim: '#DC2626', shirt: '#FFFFFF', skin: '#D99B72', hair: '#18181B', gender: 'm', hat: 'chafiyeh', mustache: true, landmark: 'palms', souvenirType: 'falafel' },
  13: { bgTop: '#67E8F9', bgBottom: '#FEF08A', coat: '#0369A1', coatTrim: '#FDE047', shirt: '#FFFFFF', skin: '#DC9F76', hair: '#18181B', gender: 'm', hat: 'sailor', mustache: true, landmark: 'sea', souvenirType: 'fish' },
  14: { bgTop: '#C4B5FD', bgBottom: '#FDE68A', coat: '#5B21B6', coatTrim: '#FBBF24', shirt: '#FFFBEB', skin: '#E4AC84', hair: '#1F2937', gender: 'm', hat: 'kurdish', mustache: true, landmark: 'mountain', souvenirType: 'pastry' },
  15: { bgTop: '#93C5FD', bgBottom: '#E0F2FE', coat: '#1E40AF', coatTrim: '#FDE68A', shirt: '#F8FAFC', skin: '#F0C4A5', hair: '#27272A', gender: 'm', hat: 'papakh', mustache: true, landmark: 'mountain', souvenirType: 'honey' },
  16: { bgTop: '#D8B4FE', bgBottom: '#FED7AA', coat: '#9333EA', coatTrim: '#F59E0B', shirt: '#FFF7ED', skin: '#DA9B70', hair: '#18181B', gender: 'f', hat: 'scarf', mustache: false, landmark: 'sea', souvenirType: 'shells' },
};

function renderSouvenir(type: CharacterConfig['souvenirType']) {
  switch (type) {
    case 'baklava':
      return (
        <g transform="translate(26, 73)">
          <ellipse cx="24" cy="16" rx="24" ry="8" fill="#FDE68A" stroke="#B45309" strokeWidth="1.5" />
          <polygon points="15,8 21,13 15,18 9,13" fill="#D97706" stroke="#FFFBEB" strokeWidth="1" />
          <polygon points="25,7 31,12 25,17 19,12" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="1" />
          <polygon points="35,8 41,13 35,18 29,13" fill="#D97706" stroke="#FFFBEB" strokeWidth="1" />
        </g>
      );
    case 'rosewater':
      return (
        <g transform="translate(31, 67)">
          <path d="M12,10 L26,10 L30,27 L8,27 Z" fill="#FFE4E6" stroke="#E11D48" strokeWidth="1.5" />
          <rect x="15" y="4" width="8" height="6" rx="1.5" fill="#F59E0B" />
          <circle cx="19" cy="19" r="4.5" fill="#F43F5E" />
        </g>
      );
    case 'tea':
      return (
        <g transform="translate(27, 71)">
          <path d="M6,7 L20,7 L18,22 L8,22 Z" fill="#B45309" stroke="#FEF3C7" strokeWidth="1.5" />
          <circle cx="33" cy="16" r="8" fill="#D97706" stroke="#FEF3C7" strokeWidth="1.5" />
          <circle cx="33" cy="16" r="3" fill="#FDE68A" />
        </g>
      );
    case 'orange':
      return (
        <g transform="translate(28, 72)">
          <ellipse cx="22" cy="17" rx="22" ry="7" fill="#92400E" />
          <circle cx="14" cy="12" r="7" fill="#F97316" stroke="#FFEDD5" strokeWidth="1" />
          <circle cx="29" cy="12" r="7" fill="#FB923C" stroke="#FFEDD5" strokeWidth="1" />
          <path d="M21,5 Q25,2 27,6" stroke="#16A34A" strokeWidth="2.5" fill="none" />
        </g>
      );
    case 'vase':
      return (
        <g transform="translate(33, 68)">
          <path d="M12,4 L22,4 L20,10 C27,13 27,24 21,27 L13,27 C7,24 7,13 14,10 Z" fill="#0EA5E9" stroke="#E0F2FE" strokeWidth="1.5" />
          <circle cx="17" cy="18" r="3.5" fill="#FDE047" />
        </g>
      );
    case 'pistachio':
      return (
        <g transform="translate(27, 73)">
          <path d="M4,12 Q23,26 42,12 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="1.5" />
          <ellipse cx="14" cy="11" rx="4.5" ry="3" fill="#84CC16" stroke="#FEF3C7" strokeWidth="1" />
          <ellipse cx="23" cy="10" rx="4.5" ry="3" fill="#65A30D" stroke="#FEF3C7" strokeWidth="1" />
          <ellipse cx="32" cy="11" rx="4.5" ry="3" fill="#84CC16" stroke="#FEF3C7" strokeWidth="1" />
        </g>
      );
    case 'fish':
      return (
        <g transform="translate(26, 72)">
          <ellipse cx="24" cy="17" rx="22" ry="7" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
          <path d="M10,13 Q23,5 34,13 Q23,21 10,13 L4,9 L4,17 Z" fill="#FB923C" stroke="#7C2D12" strokeWidth="1.2" />
        </g>
      );
    case 'honey':
      return (
        <g transform="translate(32, 68)">
          <rect x="7" y="8" width="22" height="19" rx="5" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.5" />
          <rect x="10" y="3" width="16" height="5" rx="2" fill="#78350F" />
          <polygon points="18,12 22,15 22,20 18,23 14,20 14,15" fill="#FDE047" />
        </g>
      );
    case 'shells':
      return (
        <g transform="translate(26, 72)">
          <path d="M6,19 Q24,4 42,19 Z" fill="#F472B6" stroke="#FFFBEB" strokeWidth="1.5" />
          <circle cx="24" cy="16" r="4" fill="#FEF3C7" />
        </g>
      );
    default:
      return (
        <g transform="translate(28, 72)">
          <rect x="4" y="4" width="40" height="20" rx="5" fill="#D97706" stroke="#FEF3C7" strokeWidth="1.5" />
          <circle cx="16" cy="14" r="4" fill="#FFFBEB" />
          <circle cx="32" cy="14" r="4" fill="#FDE047" />
        </g>
      );
  }
}

export const CityCharacterPortrait: React.FC<CityCharacterPortraitProps> = ({
  cityId,
  locked = false,
  size = 'card',
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);
  const cfg = CITY_CHARACTERS[cityId] ?? CITY_CHARACTERS[1];
  const imgSrc = CITY_IMAGE_MAP[cityId];

  const dimClass =
    size === 'pin'
      ? 'w-full h-full'
      : size === 'avatar'
      ? 'w-12 h-12'
      : size === 'hero'
      ? 'w-32 h-32 sm:w-36 sm:h-36'
      : 'w-20 h-20 sm:w-22 sm:h-22';

  return (
    <div
      className={`relative overflow-hidden select-none ${dimClass} ${className}`}
    >
      {imgSrc && !imgError ? (
        <img
          src={imgSrc}
          alt="کاراکتر شهر"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover object-top ${
            locked ? 'grayscale opacity-55 contrast-75' : ''
          }`}
        />
      ) : (
        <svg
          viewBox="0 0 100 100"
          className={`w-full h-full ${locked ? 'grayscale opacity-55 contrast-75' : ''}`}
        >
          <defs>
            <linearGradient id={`bg-${cityId}-${size}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={cfg.bgTop} />
              <stop offset="100%" stopColor={cfg.bgBottom} />
            </linearGradient>
          </defs>

          <rect width="100" height="100" fill={`url(#bg-${cityId}-${size})`} />

          {cfg.landmark === 'dome' && (
            <g fill="#0F766E" fillOpacity="0.24">
              <path d="M25,75 Q50,30 75,75 Z" />
              <rect x="14" y="42" width="6" height="35" rx="2" />
              <rect x="80" y="42" width="6" height="35" rx="2" />
            </g>
          )}
          {cfg.landmark === 'mountain' && (
            <g fill="#1E3A8A" fillOpacity="0.2">
              <polygon points="0,80 35,34 65,80" />
              <polygon points="35,80 72,26 100,80" />
            </g>
          )}
          {cfg.landmark === 'windcatcher' && (
            <g fill="#92400E" fillOpacity="0.22">
              <rect x="14" y="34" width="16" height="44" rx="2" />
              <rect x="70" y="38" width="16" height="40" rx="2" />
            </g>
          )}
          {cfg.landmark === 'sea' && (
            <path d="M0,72 Q25,65 50,72 T100,72 L100,100 L0,100 Z" fill="#0284C7" fillOpacity="0.22" />
          )}
          {cfg.landmark === 'forest' && (
            <g fill="#065F46" fillOpacity="0.22">
              <circle cx="18" cy="60" r="14" />
              <circle cx="82" cy="58" r="15" />
            </g>
          )}

          <path d="M16,100 C18,74 30,66 50,66 C70,66 82,74 84,100 Z" fill={cfg.coat} />
          <path d="M39,66 L50,82 L61,66 Z" fill={cfg.shirt} />
          <path d="M36,68 L48,88 M64,68 L52,88" stroke={cfg.coatTrim} strokeWidth="2.5" strokeLinecap="round" />
          <rect x="44" y="55" width="12" height="13" rx="4" fill={cfg.skin} />

          {cfg.gender === 'f' && (
            <path
              d="M27,46 C26,22 74,22 73,46 C73,63 62,72 50,72 C38,72 27,63 27,46 Z"
              fill={cfg.coatTrim}
              stroke={cfg.coat}
              strokeWidth="2"
            />
          )}

          <ellipse cx="50" cy="43" rx="16.5" ry="18.5" fill={cfg.skin} />
          {cfg.gender === 'm' && (
            <path d="M33,39 C33,24 67,24 67,39 C62,31 38,31 33,39 Z" fill={cfg.hair} />
          )}

          <circle cx="43.5" cy="42" r="2" fill="#1F2937" />
          <circle cx="56.5" cy="42" r="2" fill="#1F2937" />
          <path d="M39,37 Q43.5,35 47,37 M53,37 Q56.5,35 61,37" stroke={cfg.hair} strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M44,51 Q50,55.5 56,51" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" fill="none" />

          {cfg.mustache && (
            <path d="M50,48 C46,46 40,48 39,51 C42,51 47,50 50,49 C53,50 58,51 61,51 C60,48 54,46 50,48 Z" fill={cfg.hair} />
          )}

          {cfg.hat === 'felt' && <path d="M34,29 C35,14 65,14 66,29 Z" fill="#78350F" />}
          {cfg.hat === 'papakh' && <rect x="33" y="13" width="34" height="16" rx="7" fill="#3F3F46" />}
          {cfg.hat === 'turban' && (
            <g>
              <ellipse cx="50" cy="24" rx="19" ry="9" fill="#FFFBEB" stroke="#0F766E" strokeWidth="1.5" />
              <path d="M35,23 Q50,18 65,23" stroke="#14B8A6" strokeWidth="2" fill="none" />
            </g>
          )}
          {cfg.hat === 'sailor' && (
            <g>
              <path d="M34,27 L38,16 L62,16 L66,27 Z" fill="#0F172A" />
              <rect x="34" y="25" width="32" height="4" rx="2" fill="#FBBF24" />
            </g>
          )}
          {cfg.hat === 'kurdish' && (
            <ellipse cx="50" cy="24" rx="18" ry="8" fill="#312E81" stroke="#FBBF24" strokeWidth="1.5" />
          )}

          {size !== 'pin' && size !== 'avatar' && renderSouvenir(cfg.souvenirType)}
        </svg>
      )}

      {locked && (
        <div className="absolute inset-0 bg-slate-900/35 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-slate-800/85 border border-white/70 flex items-center justify-center text-white shadow">
            <Lock className="w-4 h-4" />
          </div>
        </div>
      )}
    </div>
  );
};
