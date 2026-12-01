import { LevelData } from "../types/game";
import { getCityByLevel } from "./cities";
import { COMMON_WORDS_LIST } from "./persianDictionary";
import { canFormFromLetters, splitLetters } from "../utils/persian";

export const TOTAL_CURATED_LEVELS = 320;

export const CURATED_LEVELS: LevelData[] = [
  {
    "id": 1,
    "cityId": 1,
    "letters": [
      "ا",
      "م",
      "س",
      "ل"
    ],
    "words": [
      "سلام",
      "سالم",
      "سال",
      "مال"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 2,
    "cityId": 1,
    "letters": [
      "ر",
      "ن",
      "ا",
      "ب"
    ],
    "words": [
      "انبر",
      "بار",
      "ناب",
      "ران",
      "ابر"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 3,
    "cityId": 1,
    "letters": [
      "ه",
      "ا",
      "ر",
      "ب"
    ],
    "words": [
      "بهار",
      "راه",
      "ابر",
      "بها"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 4,
    "cityId": 1,
    "letters": [
      "ی",
      "ا",
      "د",
      "ر"
    ],
    "words": [
      "دریا",
      "دیار",
      "یار",
      "یاد",
      "دار"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 5,
    "cityId": 1,
    "letters": [
      "ا",
      "ر",
      "ه",
      "س",
      "ت"
    ],
    "words": [
      "ستاره",
      "راست",
      "سار",
      "تار",
      "راه"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 6,
    "cityId": 1,
    "letters": [
      "س",
      "ی",
      "ر",
      "ا"
    ],
    "words": [
      "اسیر",
      "ساری",
      "سرای",
      "سیار"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 7,
    "cityId": 1,
    "letters": [
      "ا",
      "م",
      "ر",
      "س"
    ],
    "words": [
      "رسام",
      "سرما",
      "ارس",
      "ارم"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 8,
    "cityId": 1,
    "letters": [
      "ر",
      "م",
      "ا",
      "د"
    ],
    "words": [
      "مادر",
      "مدار",
      "مراد",
      "ارم"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 9,
    "cityId": 1,
    "letters": [
      "م",
      "ی",
      "ن",
      "ا"
    ],
    "words": [
      "امین",
      "ایمن",
      "میان",
      "مینا"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 10,
    "cityId": 1,
    "letters": [
      "م",
      "ن",
      "د",
      "ا"
    ],
    "words": [
      "دامن",
      "نادم",
      "نماد",
      "امن"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 11,
    "cityId": 1,
    "letters": [
      "م",
      "ا",
      "ه",
      "ر"
    ],
    "words": [
      "اهرم",
      "ماهر",
      "مهار",
      "ارم"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 12,
    "cityId": 1,
    "letters": [
      "ا",
      "ر",
      "و",
      "د"
    ],
    "words": [
      "دارو",
      "داور",
      "وارد",
      "دار"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 13,
    "cityId": 1,
    "letters": [
      "و",
      "ی",
      "ر",
      "ا"
    ],
    "words": [
      "راوی",
      "رویا",
      "یارو",
      "یاور"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 14,
    "cityId": 1,
    "letters": [
      "ل",
      "ک",
      "ا",
      "م"
    ],
    "words": [
      "کامل",
      "کلام",
      "کمال",
      "مالک"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 15,
    "cityId": 1,
    "letters": [
      "ز",
      "ا",
      "ر",
      "م"
    ],
    "words": [
      "مزار",
      "ارز",
      "ارم",
      "امر"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 16,
    "cityId": 1,
    "letters": [
      "ن",
      "ی",
      "ب",
      "ا"
    ],
    "words": [
      "بانی",
      "بیان",
      "بینا",
      "نایب"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 17,
    "cityId": 1,
    "letters": [
      "م",
      "خ",
      "ر",
      "ا"
    ],
    "words": [
      "خرام",
      "خرما",
      "خمار",
      "رخام"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 18,
    "cityId": 1,
    "letters": [
      "ک",
      "و",
      "ر",
      "د"
    ],
    "words": [
      "دکور",
      "رکود",
      "درک",
      "درو"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 19,
    "cityId": 1,
    "letters": [
      "و",
      "م",
      "ا",
      "ر"
    ],
    "words": [
      "اروم",
      "ارم",
      "امر",
      "رام"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 20,
    "cityId": 1,
    "letters": [
      "ل",
      "ح",
      "ا",
      "م"
    ],
    "words": [
      "حامل",
      "محال",
      "ملاح",
      "الم"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 21,
    "cityId": 2,
    "letters": [
      "ا",
      "س",
      "ت",
      "ر"
    ],
    "words": [
      "راست",
      "ستار",
      "ارس",
      "تار"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 22,
    "cityId": 2,
    "letters": [
      "ا",
      "ن",
      "ر",
      "م"
    ],
    "words": [
      "رمان",
      "ارم",
      "امر",
      "امن"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 23,
    "cityId": 2,
    "letters": [
      "ی",
      "ر",
      "و",
      "ز"
    ],
    "words": [
      "روزی",
      "زیور",
      "وزیر",
      "روز"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 24,
    "cityId": 2,
    "letters": [
      "و",
      "ک",
      "ش",
      "ر"
    ],
    "words": [
      "روکش",
      "کشور",
      "کورش",
      "رشک"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 25,
    "cityId": 2,
    "letters": [
      "ن",
      "ا",
      "س",
      "ر"
    ],
    "words": [
      "سرنا",
      "ارس",
      "انس",
      "راس"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 26,
    "cityId": 2,
    "letters": [
      "د",
      "س",
      "ر",
      "و"
    ],
    "words": [
      "سرود",
      "درس",
      "درو",
      "دور"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 27,
    "cityId": 2,
    "letters": [
      "و",
      "ا",
      "ر",
      "س"
    ],
    "words": [
      "سوار",
      "ارس",
      "راس",
      "رسا"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 28,
    "cityId": 2,
    "letters": [
      "ن",
      "ا",
      "س",
      "ی"
    ],
    "words": [
      "سینا",
      "انس",
      "این",
      "سان"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 29,
    "cityId": 2,
    "letters": [
      "ر",
      "ش",
      "م",
      "ا"
    ],
    "words": [
      "شمار",
      "ارم",
      "امر",
      "راش"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 30,
    "cityId": 2,
    "letters": [
      "م",
      "ا",
      "د",
      "ع"
    ],
    "words": [
      "عماد",
      "عمدا",
      "مدعا",
      "دام"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 31,
    "cityId": 2,
    "letters": [
      "ا",
      "ر",
      "ق",
      "م"
    ],
    "words": [
      "قمار",
      "ارم",
      "امر",
      "رام"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 32,
    "cityId": 2,
    "letters": [
      "ی",
      "ا",
      "ب",
      "ر"
    ],
    "words": [
      "ابری",
      "باری",
      "برای",
      "ابر"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 33,
    "cityId": 2,
    "letters": [
      "ف",
      "س",
      "ر",
      "ا"
    ],
    "words": [
      "افسر",
      "فارس",
      "ارس",
      "راس"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 34,
    "cityId": 2,
    "letters": [
      "ا",
      "ق",
      "ب",
      "ر"
    ],
    "words": [
      "براق",
      "ابر",
      "بار",
      "برق"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 35,
    "cityId": 2,
    "letters": [
      "ل",
      "ج",
      "م",
      "ا"
    ],
    "words": [
      "جمال",
      "مجال",
      "ملجا",
      "اجل"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 36,
    "cityId": 2,
    "letters": [
      "ر",
      "و",
      "ن",
      "د"
    ],
    "words": [
      "درون",
      "روند",
      "نورد",
      "درو"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 37,
    "cityId": 2,
    "letters": [
      "و",
      "م",
      "ر",
      "س"
    ],
    "words": [
      "رسوم",
      "سمور",
      "رسم",
      "روس"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 38,
    "cityId": 2,
    "letters": [
      "ش",
      "ر",
      "و",
      "ی"
    ],
    "words": [
      "رویش",
      "شوری",
      "یورش",
      "روش"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 39,
    "cityId": 2,
    "letters": [
      "ه",
      "ر",
      "ا",
      "ز"
    ],
    "words": [
      "زهرا",
      "هزار",
      "ارز",
      "راز"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 40,
    "cityId": 2,
    "letters": [
      "ا",
      "ب",
      "س",
      "ر"
    ],
    "words": [
      "سراب",
      "ابر",
      "ارس",
      "اسب"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 41,
    "cityId": 3,
    "letters": [
      "ی",
      "س",
      "ر",
      "د"
    ],
    "words": [
      "سردی",
      "درس",
      "دری",
      "دیر"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 42,
    "cityId": 3,
    "letters": [
      "و",
      "ر",
      "ت",
      "س"
    ],
    "words": [
      "سورت",
      "ترس",
      "تور",
      "توس"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 43,
    "cityId": 3,
    "letters": [
      "ی",
      "ک",
      "ش",
      "ر"
    ],
    "words": [
      "شریک",
      "رشک",
      "ریش",
      "ریک"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 44,
    "cityId": 3,
    "letters": [
      "م",
      "ع",
      "ا",
      "ل"
    ],
    "words": [
      "عالم",
      "عامل",
      "علما",
      "الم"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 45,
    "cityId": 3,
    "letters": [
      "ل",
      "ا",
      "ه",
      "ک"
    ],
    "words": [
      "کلاه",
      "هلاک",
      "اله",
      "اهل"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 46,
    "cityId": 3,
    "letters": [
      "م",
      "ا",
      "گ",
      "ر"
    ],
    "words": [
      "گرما",
      "ارگ",
      "ارم",
      "اگر"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 47,
    "cityId": 3,
    "letters": [
      "د",
      "م",
      "و",
      "ر"
    ],
    "words": [
      "مورد",
      "درو",
      "دور",
      "دوم"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 48,
    "cityId": 3,
    "letters": [
      "م",
      "ی",
      "ر",
      "ا"
    ],
    "words": [
      "امیر",
      "ارم",
      "امر",
      "رام"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 49,
    "cityId": 3,
    "letters": [
      "ر",
      "ز",
      "ب",
      "ا"
    ],
    "words": [
      "بارز",
      "براز",
      "ابر",
      "ارز"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 50,
    "cityId": 3,
    "letters": [
      "ش",
      "ب",
      "ا",
      "ر"
    ],
    "words": [
      "بارش",
      "شراب",
      "ابر",
      "بار"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 51,
    "cityId": 3,
    "letters": [
      "م",
      "ا",
      "س",
      "ت"
    ],
    "words": [
      "تماس",
      "ماست",
      "اسم",
      "تاس"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 52,
    "cityId": 3,
    "letters": [
      "ه",
      "ل",
      "ج",
      "ا"
    ],
    "words": [
      "جاهل",
      "اجل",
      "اله",
      "اهل"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 53,
    "cityId": 3,
    "letters": [
      "ر",
      "ج",
      "ب",
      "ا"
    ],
    "words": [
      "جبار",
      "ابر",
      "باج",
      "بار"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 54,
    "cityId": 3,
    "letters": [
      "ر",
      "ا",
      "ز",
      "د"
    ],
    "words": [
      "دراز",
      "ارز",
      "دار",
      "درز"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 55,
    "cityId": 3,
    "letters": [
      "م",
      "ی",
      "ر",
      "س"
    ],
    "words": [
      "رسمی",
      "مسیر",
      "میسر",
      "رسم"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 56,
    "cityId": 3,
    "letters": [
      "ه",
      "ر",
      "ن",
      "د"
    ],
    "words": [
      "رنده",
      "دره",
      "دهن",
      "رند"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 57,
    "cityId": 3,
    "letters": [
      "ا",
      "ر",
      "ی",
      "ز"
    ],
    "words": [
      "زاری",
      "زیرا",
      "ارز",
      "راز"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 58,
    "cityId": 3,
    "letters": [
      "ا",
      "ن",
      "ز",
      "م"
    ],
    "words": [
      "زمان",
      "نماز",
      "امن",
      "زمن"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 59,
    "cityId": 3,
    "letters": [
      "ن",
      "س",
      "ا",
      "ک"
    ],
    "words": [
      "ساکن",
      "سکان",
      "انس",
      "ساک"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 60,
    "cityId": 3,
    "letters": [
      "ا",
      "م",
      "ل",
      "ش"
    ],
    "words": [
      "شامل",
      "شمال",
      "الم",
      "شال"
    ],
    "difficulty": "easy",
    "rewardCoins": 20
  },
  {
    "id": 61,
    "cityId": 4,
    "letters": [
      "م",
      "ا",
      "ن",
      "د",
      "ر"
    ],
    "words": [
      "درمان",
      "دامن",
      "رمان",
      "مادر",
      "مدار"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 62,
    "cityId": 4,
    "letters": [
      "ا",
      "ر",
      "د",
      "ی",
      "و"
    ],
    "words": [
      "دیوار",
      "دارو",
      "داور",
      "دایر",
      "دریا"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 63,
    "cityId": 4,
    "letters": [
      "ن",
      "م",
      "ی",
      "د",
      "ا"
    ],
    "words": [
      "میدان",
      "امید",
      "امین",
      "ایمن",
      "دامن"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 64,
    "cityId": 4,
    "letters": [
      "ی",
      "م",
      "ا",
      "ن",
      "س"
    ],
    "words": [
      "سیمان",
      "یاسمن",
      "امین",
      "ایمن",
      "سمین"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 65,
    "cityId": 4,
    "letters": [
      "ا",
      "و",
      "ر",
      "س",
      "م"
    ],
    "words": [
      "سماور",
      "اروم",
      "رسام",
      "رسوم",
      "سرما"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 66,
    "cityId": 4,
    "letters": [
      "ا",
      "ن",
      "د",
      "و",
      "ر"
    ],
    "words": [
      "دوران",
      "اروند",
      "دارو",
      "داور",
      "درون"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 67,
    "cityId": 4,
    "letters": [
      "ب",
      "س",
      "ی",
      "ر",
      "ا"
    ],
    "words": [
      "سیراب",
      "ابری",
      "اسیر",
      "باری",
      "برای"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 68,
    "cityId": 4,
    "letters": [
      "ع",
      "ا",
      "د",
      "ن",
      "م"
    ],
    "words": [
      "معادن",
      "دامن",
      "عماد",
      "عمدا",
      "مانع"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 69,
    "cityId": 4,
    "letters": [
      "د",
      "ا",
      "ر",
      "ب",
      "ی"
    ],
    "words": [
      "بیدار",
      "ابری",
      "ادبی",
      "باری",
      "باید"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 70,
    "cityId": 4,
    "letters": [
      "ا",
      "ن",
      "ه",
      "م",
      "د"
    ],
    "words": [
      "همدان",
      "دامن",
      "دانه",
      "دهان",
      "ماده"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 71,
    "cityId": 4,
    "letters": [
      "ه",
      "م",
      "ی",
      "ا",
      "ن"
    ],
    "words": [
      "میانه",
      "امین",
      "ایمن",
      "ماهی",
      "مایه"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 72,
    "cityId": 4,
    "letters": [
      "ی",
      "ل",
      "ا",
      "ن",
      "م"
    ],
    "words": [
      "میلان",
      "امین",
      "ایمن",
      "مالی",
      "میان"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 73,
    "cityId": 4,
    "letters": [
      "ا",
      "ر",
      "ه",
      "س",
      "ی"
    ],
    "words": [
      "سیاره",
      "اسیر",
      "راهی",
      "ساری",
      "سایه"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 74,
    "cityId": 4,
    "letters": [
      "س",
      "ی",
      "ف",
      "ا",
      "ر"
    ],
    "words": [
      "فارسی",
      "اسیر",
      "افسر",
      "ساری",
      "سرای"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 75,
    "cityId": 4,
    "letters": [
      "ن",
      "م",
      "ا",
      "ش",
      "ی"
    ],
    "words": [
      "ماشین",
      "نمایش",
      "امین",
      "ایمن",
      "منشا"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 76,
    "cityId": 4,
    "letters": [
      "ع",
      "ا",
      "د",
      "ل",
      "م"
    ],
    "words": [
      "معادل",
      "عادل",
      "عالم",
      "عامل",
      "علما"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 77,
    "cityId": 4,
    "letters": [
      "ز",
      "ا",
      "ن",
      "م",
      "ی"
    ],
    "words": [
      "میزان",
      "امین",
      "ایمن",
      "زمان",
      "زمین"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 78,
    "cityId": 4,
    "letters": [
      "ا",
      "ن",
      "و",
      "ی",
      "ر"
    ],
    "words": [
      "ویران",
      "راوی",
      "روان",
      "رویا",
      "نوار"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 79,
    "cityId": 4,
    "letters": [
      "ز",
      "د",
      "ی",
      "ر",
      "و"
    ],
    "words": [
      "دیروز",
      "روزی",
      "زیور",
      "وزیر",
      "درز"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 80,
    "cityId": 4,
    "letters": [
      "ق",
      "د",
      "ا",
      "ر",
      "م"
    ],
    "words": [
      "مقدار",
      "قادر",
      "قمار",
      "مادر",
      "مدار"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 81,
    "cityId": 5,
    "letters": [
      "م",
      "ز",
      "د",
      "ن",
      "ا"
    ],
    "words": [
      "نامزد",
      "دامن",
      "زمان",
      "نادم",
      "نماد"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 82,
    "cityId": 5,
    "letters": [
      "و",
      "د",
      "ن",
      "م",
      "ر"
    ],
    "words": [
      "نمرود",
      "درون",
      "روند",
      "مدرن",
      "منور"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 83,
    "cityId": 5,
    "letters": [
      "ب",
      "ر",
      "و",
      "د",
      "ا"
    ],
    "words": [
      "روداب",
      "بارو",
      "باور",
      "دارو",
      "داور"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 84,
    "cityId": 5,
    "letters": [
      "و",
      "س",
      "ت",
      "ا",
      "ر"
    ],
    "words": [
      "روستا",
      "راست",
      "ستار",
      "سوار",
      "سورت"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 85,
    "cityId": 5,
    "letters": [
      "م",
      "ا",
      "ن",
      "ک",
      "ر"
    ],
    "words": [
      "کرمان",
      "رمان",
      "کمان",
      "کنار",
      "مکان"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 86,
    "cityId": 5,
    "letters": [
      "ا",
      "ب",
      "م",
      "ر",
      "د"
    ],
    "words": [
      "مرداب",
      "مادر",
      "مبدا",
      "مدار",
      "مراد"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 87,
    "cityId": 5,
    "letters": [
      "ر",
      "م",
      "س",
      "ا",
      "ف"
    ],
    "words": [
      "مسافر",
      "افسر",
      "رسام",
      "سرما",
      "فارس"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 88,
    "cityId": 5,
    "letters": [
      "ر",
      "د",
      "ا",
      "ب",
      "س"
    ],
    "words": [
      "سرداب",
      "سراب",
      "ابر",
      "ادب",
      "ارس"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 89,
    "cityId": 5,
    "letters": [
      "ا",
      "ر",
      "ز",
      "م",
      "ب"
    ],
    "words": [
      "مبارز",
      "بارز",
      "براز",
      "مربا",
      "مزار"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 90,
    "cityId": 5,
    "letters": [
      "و",
      "ر",
      "م",
      "ز",
      "د"
    ],
    "words": [
      "مزدور",
      "زمرد",
      "مورد",
      "درز",
      "درو"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 91,
    "cityId": 5,
    "letters": [
      "ر",
      "م",
      "ش",
      "ا",
      "و"
    ],
    "words": [
      "مشاور",
      "اروم",
      "شمار",
      "شورا",
      "ارم"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 92,
    "cityId": 5,
    "letters": [
      "ع",
      "ا",
      "ن",
      "ی",
      "م"
    ],
    "words": [
      "معانی",
      "امین",
      "ایمن",
      "عیان",
      "مانع"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 93,
    "cityId": 5,
    "letters": [
      "ا",
      "ح",
      "ل",
      "م",
      "ر"
    ],
    "words": [
      "مراحل",
      "حامل",
      "حرام",
      "محال",
      "ملاح"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 94,
    "cityId": 5,
    "letters": [
      "ج",
      "ر",
      "م",
      "ه",
      "ا"
    ],
    "words": [
      "مهاجر",
      "اهرم",
      "جامه",
      "ماهر",
      "مهار"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 95,
    "cityId": 5,
    "letters": [
      "ر",
      "ه",
      "م",
      "و",
      "ا"
    ],
    "words": [
      "هموار",
      "اروم",
      "اهرم",
      "ماهر",
      "مهار"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 96,
    "cityId": 5,
    "letters": [
      "ک",
      "س",
      "ا",
      "ن",
      "ی"
    ],
    "words": [
      "یکسان",
      "اینک",
      "ساکن",
      "سکان",
      "سینا"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 97,
    "cityId": 5,
    "letters": [
      "ا",
      "د",
      "ر",
      "ب",
      "ه"
    ],
    "words": [
      "بهادر",
      "باده",
      "باره",
      "برده",
      "بهار"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 98,
    "cityId": 5,
    "letters": [
      "ا",
      "ر",
      "ب",
      "ی",
      "م"
    ],
    "words": [
      "بیمار",
      "ابری",
      "امیر",
      "باری",
      "برای"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 99,
    "cityId": 5,
    "letters": [
      "ه",
      "ر",
      "س",
      "ا",
      "ن"
    ],
    "words": [
      "رسانه",
      "سرنا",
      "نهار",
      "هراس",
      "ارس"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 100,
    "cityId": 5,
    "letters": [
      "م",
      "ر",
      "ا",
      "ه",
      "گ"
    ],
    "words": [
      "گمراه",
      "اهرم",
      "گرما",
      "ماهر",
      "مهار"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 101,
    "cityId": 6,
    "letters": [
      "ا",
      "ع",
      "د",
      "م",
      "س"
    ],
    "words": [
      "مساعد",
      "ساعد",
      "عماد",
      "عمدا",
      "مدعا"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 102,
    "cityId": 6,
    "letters": [
      "ر",
      "ت",
      "م",
      "ه",
      "ا"
    ],
    "words": [
      "مهارت",
      "اهرم",
      "ترمه",
      "ماهر",
      "مهار"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 103,
    "cityId": 6,
    "letters": [
      "د",
      "م",
      "ی",
      "ل",
      "ا"
    ],
    "words": [
      "میلاد",
      "امید",
      "دایم",
      "مادی",
      "مالی"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 104,
    "cityId": 6,
    "letters": [
      "ل",
      "ا",
      "و",
      "ر",
      "د"
    ],
    "words": [
      "دلاور",
      "دارو",
      "داور",
      "وارد",
      "والد"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 105,
    "cityId": 6,
    "letters": [
      "ب",
      "ا",
      "ز",
      "س",
      "ر"
    ],
    "words": [
      "سرباز",
      "بارز",
      "براز",
      "سراب",
      "ابر"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 106,
    "cityId": 6,
    "letters": [
      "ا",
      "خ",
      "س",
      "و",
      "ر"
    ],
    "words": [
      "سوراخ",
      "خاور",
      "خروس",
      "خسرو",
      "خوار"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 107,
    "cityId": 6,
    "letters": [
      "ر",
      "ش",
      "ن",
      "ا",
      "و"
    ],
    "words": [
      "شناور",
      "روان",
      "روشن",
      "شنوا",
      "شورا"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 108,
    "cityId": 6,
    "letters": [
      "د",
      "ی",
      "ن",
      "ه",
      "م"
    ],
    "words": [
      "مدینه",
      "مدنی",
      "مهدی",
      "میهن",
      "ندیم"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 109,
    "cityId": 6,
    "letters": [
      "ج",
      "و",
      "ر",
      "ن",
      "ا"
    ],
    "words": [
      "ناجور",
      "جارو",
      "جوار",
      "جوان",
      "روان"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 110,
    "cityId": 6,
    "letters": [
      "و",
      "س",
      "ن",
      "ا",
      "م"
    ],
    "words": [
      "ناموس",
      "سمنو",
      "مونس",
      "اسم",
      "امن"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 111,
    "cityId": 6,
    "letters": [
      "د",
      "ن",
      "و",
      "م",
      "ی"
    ],
    "words": [
      "نومید",
      "مدنی",
      "موید",
      "مینو",
      "ندیم"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 112,
    "cityId": 6,
    "letters": [
      "ج",
      "ر",
      "ا",
      "ن",
      "ه"
    ],
    "words": [
      "هجران",
      "هنجار",
      "جهان",
      "نجار",
      "نهار"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 113,
    "cityId": 6,
    "letters": [
      "ک",
      "ا",
      "ر",
      "ه",
      "م"
    ],
    "words": [
      "همکار",
      "اهرم",
      "ماهر",
      "مهار",
      "ارم"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 114,
    "cityId": 6,
    "letters": [
      "ل",
      "ا",
      "ه",
      "ی",
      "و"
    ],
    "words": [
      "هیولا",
      "اهلی",
      "لایه",
      "واله",
      "والی"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 115,
    "cityId": 6,
    "letters": [
      "ی",
      "ب",
      "ه",
      "ا",
      "ر"
    ],
    "words": [
      "بهاری",
      "ابری",
      "باره",
      "باری",
      "برای"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 116,
    "cityId": 6,
    "letters": [
      "ی",
      "و",
      "ا",
      "ن",
      "د"
    ],
    "words": [
      "دیوان",
      "دنیا",
      "نوید",
      "وادی",
      "این"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 117,
    "cityId": 6,
    "letters": [
      "ب",
      "ا",
      "ه",
      "ر",
      "و"
    ],
    "words": [
      "روباه",
      "بارو",
      "باره",
      "باور",
      "بهار"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 118,
    "cityId": 6,
    "letters": [
      "ا",
      "د",
      "ف",
      "ر",
      "ی"
    ],
    "words": [
      "فریاد",
      "دایر",
      "دریا",
      "دیار",
      "ردیف"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 119,
    "cityId": 6,
    "letters": [
      "ک",
      "م",
      "ب",
      "ا",
      "ر"
    ],
    "words": [
      "مبارک",
      "رکاب",
      "مربا",
      "مرکب",
      "ابر"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 120,
    "cityId": 6,
    "letters": [
      "ج",
      "ا",
      "و",
      "ر",
      "م"
    ],
    "words": [
      "مجاور",
      "اروم",
      "جارو",
      "جوار",
      "ارم"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 121,
    "cityId": 7,
    "letters": [
      "ج",
      "ا",
      "ن",
      "م",
      "ر"
    ],
    "words": [
      "مرجان",
      "رمان",
      "نجار",
      "ارم",
      "امر"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 122,
    "cityId": 7,
    "letters": [
      "ا",
      "د",
      "م",
      "ر",
      "د"
    ],
    "words": [
      "مرداد",
      "مادر",
      "مداد",
      "مدار",
      "مراد"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 123,
    "cityId": 7,
    "letters": [
      "ک",
      "م",
      "ش",
      "ت",
      "ر"
    ],
    "words": [
      "مشترک",
      "شرکت",
      "کمتر",
      "ترش",
      "ترک"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 124,
    "cityId": 7,
    "letters": [
      "ن",
      "ق",
      "ا",
      "ر",
      "م"
    ],
    "words": [
      "منقار",
      "رمان",
      "قمار",
      "ارم",
      "امر"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 125,
    "cityId": 7,
    "letters": [
      "ب",
      "و",
      "د",
      "ن",
      "ا"
    ],
    "words": [
      "نابود",
      "بانو",
      "بدان",
      "بودن",
      "ادب"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 126,
    "cityId": 7,
    "letters": [
      "ا",
      "ن",
      "و",
      "ج",
      "د"
    ],
    "words": [
      "وجدان",
      "جادو",
      "جواد",
      "جوان",
      "نجوا"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 127,
    "cityId": 7,
    "letters": [
      "ن",
      "ی",
      "ز",
      "د",
      "ا"
    ],
    "words": [
      "یزدان",
      "دنیا",
      "زیاد",
      "زیان",
      "نیاز"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 128,
    "cityId": 7,
    "letters": [
      "ی",
      "م",
      "ا",
      "ن",
      "ا"
    ],
    "words": [
      "ایمان",
      "امان",
      "امین",
      "ایام",
      "ایمن"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 129,
    "cityId": 7,
    "letters": [
      "پ",
      "و",
      "ر",
      "ش",
      "ی"
    ],
    "words": [
      "شیپور",
      "پیرو",
      "پیشو",
      "رویش",
      "شوری"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 130,
    "cityId": 7,
    "letters": [
      "ا",
      "ن",
      "ع",
      "م",
      "ر"
    ],
    "words": [
      "عمران",
      "رمان",
      "مانع",
      "معنا",
      "ارم"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 131,
    "cityId": 7,
    "letters": [
      "س",
      "ف",
      "ر",
      "د",
      "و"
    ],
    "words": [
      "فردوس",
      "سرود",
      "درس",
      "درو",
      "دور"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 132,
    "cityId": 7,
    "letters": [
      "و",
      "ر",
      "ا",
      "ن",
      "ف"
    ],
    "words": [
      "فوران",
      "روان",
      "نوار",
      "وافر",
      "ران"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 133,
    "cityId": 7,
    "letters": [
      "ا",
      "ن",
      "ه",
      "ک",
      "ر"
    ],
    "words": [
      "کرانه",
      "کناره",
      "کنار",
      "نهار",
      "ران"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 134,
    "cityId": 7,
    "letters": [
      "ا",
      "ر",
      "ک",
      "ش",
      "ت"
    ],
    "words": [
      "کشتار",
      "ارتش",
      "تارک",
      "تراش",
      "راکت"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 135,
    "cityId": 7,
    "letters": [
      "ن",
      "ل",
      "ی",
      "و",
      "ا"
    ],
    "words": [
      "لیوان",
      "والی",
      "ویلا",
      "ویلن",
      "اول"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 136,
    "cityId": 7,
    "letters": [
      "د",
      "ا",
      "ر",
      "ا",
      "م"
    ],
    "words": [
      "مدارا",
      "ادار",
      "دارا",
      "مادر",
      "مدار"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 137,
    "cityId": 7,
    "letters": [
      "ر",
      "س",
      "ه",
      "م",
      "د"
    ],
    "words": [
      "مدرسه",
      "سرمه",
      "مدرس",
      "مرده",
      "همسر"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 138,
    "cityId": 7,
    "letters": [
      "ا",
      "د",
      "م",
      "ی",
      "ع"
    ],
    "words": [
      "میعاد",
      "امید",
      "دایم",
      "عماد",
      "عمدا"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 139,
    "cityId": 7,
    "letters": [
      "ت",
      "ن",
      "د",
      "ا",
      "م"
    ],
    "words": [
      "ندامت",
      "تمنا",
      "دامن",
      "نادم",
      "نماد"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 140,
    "cityId": 7,
    "letters": [
      "ک",
      "ب",
      "ا",
      "ر",
      "ی"
    ],
    "words": [
      "یکبار",
      "ابری",
      "باری",
      "برای",
      "رکاب"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 141,
    "cityId": 8,
    "letters": [
      "ج",
      "ا",
      "ب",
      "س",
      "ن"
    ],
    "words": [
      "سنجاب",
      "جانب",
      "جناب",
      "نساج",
      "اسب"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 142,
    "cityId": 8,
    "letters": [
      "و",
      "ز",
      "ف",
      "ی",
      "ر"
    ],
    "words": [
      "فیروز",
      "روزی",
      "زیور",
      "فوری",
      "وزیر"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 143,
    "cityId": 8,
    "letters": [
      "ا",
      "ک",
      "ل",
      "ی",
      "س"
    ],
    "words": [
      "کلیسا",
      "سیلک",
      "ایل",
      "ساک",
      "سال"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 144,
    "cityId": 8,
    "letters": [
      "د",
      "ا",
      "ف",
      "ع",
      "م"
    ],
    "words": [
      "مدافع",
      "دفاع",
      "عماد",
      "عمدا",
      "مدعا"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 145,
    "cityId": 8,
    "letters": [
      "ا",
      "س",
      "م",
      "م",
      "ر"
    ],
    "words": [
      "مراسم",
      "رسام",
      "سرما",
      "ارس",
      "ارم"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 146,
    "cityId": 8,
    "letters": [
      "و",
      "ع",
      "م",
      "ش",
      "ر"
    ],
    "words": [
      "مشروع",
      "شروع",
      "شعور",
      "روش",
      "روم"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 147,
    "cityId": 8,
    "letters": [
      "ر",
      "م",
      "ن",
      "ا",
      "ظ"
    ],
    "words": [
      "مناظر",
      "رمان",
      "منظر",
      "ناظر",
      "ناظم"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 148,
    "cityId": 8,
    "letters": [
      "ن",
      "ش",
      "و",
      "ر",
      "م"
    ],
    "words": [
      "منشور",
      "روشن",
      "منور",
      "نرمش",
      "روش"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 149,
    "cityId": 8,
    "letters": [
      "ا",
      "م",
      "ی",
      "ن",
      "ظ"
    ],
    "words": [
      "نظامی",
      "امین",
      "ایمن",
      "میان",
      "مینا"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 150,
    "cityId": 8,
    "letters": [
      "ز",
      "ی",
      "ن",
      "و",
      "ا"
    ],
    "words": [
      "نوازی",
      "زانو",
      "زیان",
      "نیاز",
      "این"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 151,
    "cityId": 8,
    "letters": [
      "ه",
      "ن",
      "و",
      "ا",
      "ل"
    ],
    "words": [
      "نواله",
      "لانه",
      "ناله",
      "نهال",
      "واله"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 152,
    "cityId": 8,
    "letters": [
      "و",
      "ز",
      "ا",
      "د",
      "ن"
    ],
    "words": [
      "نوزاد",
      "زانو",
      "دان",
      "دوا",
      "دوز"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 153,
    "cityId": 8,
    "letters": [
      "ک",
      "ن",
      "ش",
      "و",
      "ا"
    ],
    "words": [
      "واکنش",
      "شنوا",
      "کاوش",
      "شان",
      "شکن"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 154,
    "cityId": 8,
    "letters": [
      "د",
      "ه",
      "و",
      "ا",
      "ل"
    ],
    "words": [
      "والده",
      "لوده",
      "والد",
      "واله",
      "اله"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 155,
    "cityId": 8,
    "letters": [
      "ل",
      "و",
      "س",
      "ا",
      "ی"
    ],
    "words": [
      "وسایل",
      "سوال",
      "والی",
      "ویلا",
      "اول"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 156,
    "cityId": 8,
    "letters": [
      "ن",
      "ج",
      "ی",
      "ر",
      "ا"
    ],
    "words": [
      "انجیر",
      "جاری",
      "ناجی",
      "نجار",
      "این"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 157,
    "cityId": 8,
    "letters": [
      "ر",
      "و",
      "ن",
      "ک",
      "ا"
    ],
    "words": [
      "کارون",
      "روان",
      "کنار",
      "نوار",
      "نوکر"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 158,
    "cityId": 8,
    "letters": [
      "ا",
      "ن",
      "س",
      "ب",
      "ل"
    ],
    "words": [
      "سبلان",
      "بالن",
      "سالن",
      "سنبل",
      "لباس"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 159,
    "cityId": 8,
    "letters": [
      "م",
      "ا",
      "ق",
      "ل",
      "ی"
    ],
    "words": [
      "اقلیم",
      "قالی",
      "قایم",
      "قیام",
      "مالی"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 160,
    "cityId": 8,
    "letters": [
      "م",
      "د",
      "ا",
      "ن",
      "چ"
    ],
    "words": [
      "چمدان",
      "دامن",
      "نادم",
      "نماد",
      "امن"
    ],
    "difficulty": "medium",
    "rewardCoins": 25
  },
  {
    "id": 161,
    "cityId": 9,
    "letters": [
      "و",
      "د",
      "ا",
      "ر",
      "ن",
      "م"
    ],
    "words": [
      "نمودار",
      "اروند",
      "درمان",
      "دوران",
      "نمرود"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 162,
    "cityId": 9,
    "letters": [
      "م",
      "ا",
      "ن",
      "ر",
      "ی",
      "س"
    ],
    "words": [
      "ریسمان",
      "سیمان",
      "یاسمن",
      "اسیر",
      "امیر"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 163,
    "cityId": 9,
    "letters": [
      "ا",
      "ر",
      "س",
      "پ",
      "ی",
      "د"
    ],
    "words": [
      "سپیدار",
      "اسیر",
      "پرید",
      "پیدا",
      "دایر"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 164,
    "cityId": 9,
    "letters": [
      "ه",
      "ا",
      "ر",
      "و",
      "م",
      "ی"
    ],
    "words": [
      "ارومیه",
      "هموار",
      "اروم",
      "امیر",
      "اهرم"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 165,
    "cityId": 9,
    "letters": [
      "ی",
      "ر",
      "م",
      "ن",
      "د",
      "ه"
    ],
    "words": [
      "هیرمند",
      "مدینه",
      "رنده",
      "مدرن",
      "مدنی"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 166,
    "cityId": 9,
    "letters": [
      "ر",
      "ب",
      "ا",
      "ن",
      "م",
      "ه"
    ],
    "words": [
      "مهربان",
      "انبه",
      "اهرم",
      "باره",
      "بهار"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 167,
    "cityId": 9,
    "letters": [
      "ب",
      "ا",
      "ن",
      "م",
      "ی",
      "ز"
    ],
    "words": [
      "میزبان",
      "میزان",
      "امین",
      "ایمن",
      "بازی"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 168,
    "cityId": 9,
    "letters": [
      "ا",
      "ر",
      "ن",
      "ا",
      "م",
      "د"
    ],
    "words": [
      "نامدار",
      "درمان",
      "مدارا",
      "ادار",
      "امان"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 169,
    "cityId": 9,
    "letters": [
      "ت",
      "م",
      "س",
      "ا",
      "ف",
      "ر"
    ],
    "words": [
      "مسافرت",
      "مسافت",
      "مسافر",
      "افسر",
      "تماس"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 170,
    "cityId": 9,
    "letters": [
      "ه",
      "ر",
      "م",
      "ا",
      "ن",
      "ق"
    ],
    "words": [
      "قهرمان",
      "منقار",
      "اهرم",
      "رمان",
      "قاره"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 171,
    "cityId": 9,
    "letters": [
      "ا",
      "ب",
      "و",
      "ر",
      "ن",
      "ش"
    ],
    "words": [
      "نشابور",
      "شناور",
      "بارش",
      "بارو",
      "بانو"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 172,
    "cityId": 9,
    "letters": [
      "ا",
      "ن",
      "ه",
      "و",
      "ی",
      "ر"
    ],
    "words": [
      "ویرانه",
      "ویران",
      "راوی",
      "راهی",
      "روان"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 173,
    "cityId": 9,
    "letters": [
      "د",
      "ه",
      "ی",
      "ا",
      "ب",
      "ن"
    ],
    "words": [
      "یابنده",
      "ناهید",
      "ادبی",
      "انبه",
      "باده"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 174,
    "cityId": 9,
    "letters": [
      "ر",
      "س",
      "ب",
      "ز",
      "و",
      "ا"
    ],
    "words": [
      "سبزوار",
      "سرباز",
      "بارز",
      "بارو",
      "باور"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 175,
    "cityId": 9,
    "letters": [
      "ر",
      "ز",
      "ب",
      "ا",
      "ن",
      "م"
    ],
    "words": [
      "مرزبان",
      "مبارز",
      "بارز",
      "براز",
      "رمان"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 176,
    "cityId": 9,
    "letters": [
      "ش",
      "ی",
      "ا",
      "ر",
      "ه",
      "و"
    ],
    "words": [
      "هوشیار",
      "راوی",
      "راهی",
      "رویا",
      "رویش"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 177,
    "cityId": 9,
    "letters": [
      "و",
      "ر",
      "د",
      "ل",
      "ا",
      "ج"
    ],
    "words": [
      "لاجورد",
      "دلاور",
      "جادو",
      "جارو",
      "جدال"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 178,
    "cityId": 9,
    "letters": [
      "د",
      "ه",
      "و",
      "ر",
      "ز",
      "ی"
    ],
    "words": [
      "ورزیده",
      "دیروز",
      "دوره",
      "روزه",
      "روزی"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 179,
    "cityId": 9,
    "letters": [
      "ر",
      "ی",
      "ا",
      "د",
      "آ",
      "و"
    ],
    "words": [
      "یادآور",
      "دیوار",
      "آورد",
      "دارو",
      "داور"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 180,
    "cityId": 9,
    "letters": [
      "ر",
      "د",
      "ب",
      "ی",
      "ل",
      "ا"
    ],
    "words": [
      "اردبیل",
      "بیدار",
      "ابری",
      "ادبی",
      "باری"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 181,
    "cityId": 10,
    "letters": [
      "ر",
      "س",
      "ت",
      "ه",
      "و",
      "ا"
    ],
    "words": [
      "وارسته",
      "روستا",
      "ستاره",
      "راست",
      "ستار"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 182,
    "cityId": 10,
    "letters": [
      "ن",
      "ا",
      "ک",
      "ه",
      "و",
      "ل"
    ],
    "words": [
      "هولناک",
      "نواله",
      "کاهو",
      "کلان",
      "کلاه"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 183,
    "cityId": 10,
    "letters": [
      "ی",
      "ن",
      "م",
      "ی",
      "ا",
      "د"
    ],
    "words": [
      "میادین",
      "میدان",
      "امید",
      "امین",
      "ایمن"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 184,
    "cityId": 10,
    "letters": [
      "د",
      "خ",
      "و",
      "ر",
      "ش",
      "ی"
    ],
    "words": [
      "خورشید",
      "خرید",
      "خورش",
      "خویش",
      "رشید"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 185,
    "cityId": 10,
    "letters": [
      "و",
      "ه",
      "س",
      "ا",
      "ر",
      "ک"
    ],
    "words": [
      "کوهسار",
      "سوار",
      "سوره",
      "کاسه",
      "کاهو"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 186,
    "cityId": 10,
    "letters": [
      "ب",
      "ل",
      "م",
      "ه",
      "ق",
      "ا"
    ],
    "words": [
      "قابلمه",
      "مقابل",
      "مقاله",
      "قابل",
      "قالب"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 187,
    "cityId": 10,
    "letters": [
      "ب",
      "ن",
      "د",
      "ک",
      "م",
      "ر"
    ],
    "words": [
      "کمربند",
      "بندر",
      "کندر",
      "مدرک",
      "مدرن"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 188,
    "cityId": 10,
    "letters": [
      "ن",
      "ی",
      "ن",
      "و",
      "ر",
      "ا"
    ],
    "words": [
      "نورانی",
      "نینوا",
      "ویران",
      "یونان",
      "راوی"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 189,
    "cityId": 10,
    "letters": [
      "ه",
      "د",
      "ر",
      "ی",
      "ا",
      "چ"
    ],
    "words": [
      "دریاچه",
      "چادر",
      "چاره",
      "چیده",
      "چیره"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 190,
    "cityId": 10,
    "letters": [
      "ا",
      "ن",
      "ش",
      "ج",
      "و",
      "د"
    ],
    "words": [
      "دانشجو",
      "وجدان",
      "جادو",
      "جواد",
      "جوان"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 191,
    "cityId": 10,
    "letters": [
      "ا",
      "و",
      "ن",
      "د",
      "د",
      "م"
    ],
    "words": [
      "دماوند",
      "دامن",
      "دوام",
      "مداد",
      "مواد"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 192,
    "cityId": 10,
    "letters": [
      "ا",
      "ن",
      "ه",
      "پ",
      "ر",
      "و"
    ],
    "words": [
      "پروانه",
      "پارو",
      "پاره",
      "پروا",
      "پونه"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 193,
    "cityId": 10,
    "letters": [
      "ن",
      "ی",
      "ب",
      "ا",
      "ر",
      "ا"
    ],
    "words": [
      "بارانی",
      "ایران",
      "باران",
      "نایاب",
      "ابری"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 194,
    "cityId": 10,
    "letters": [
      "ن",
      "ب",
      "ی",
      "س",
      "ت",
      "و"
    ],
    "words": [
      "بیستون",
      "بستنی",
      "بستن",
      "بیست",
      "ستون"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 195,
    "cityId": 10,
    "letters": [
      "ی",
      "ر",
      "و",
      "ز",
      "ه",
      "ف"
    ],
    "words": [
      "فیروزه",
      "فیروز",
      "روزه",
      "روزی",
      "ریزه"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 196,
    "cityId": 10,
    "letters": [
      "س",
      "ا",
      "ل",
      "ه",
      "گ",
      "و"
    ],
    "words": [
      "گوساله",
      "ساله",
      "سوال",
      "سوله",
      "گواه"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 197,
    "cityId": 10,
    "letters": [
      "س",
      "ا",
      "ن",
      "ه",
      "ر",
      "ا"
    ],
    "words": [
      "هراسان",
      "رسانه",
      "ناهار",
      "انار",
      "سارا"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 198,
    "cityId": 10,
    "letters": [
      "ا",
      "ن",
      "ز",
      "ع",
      "ف",
      "ر"
    ],
    "words": [
      "زعفران",
      "عرفان",
      "فرزان",
      "زارع",
      "عارف"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 199,
    "cityId": 10,
    "letters": [
      "ه",
      "ف",
      "ا",
      "ل",
      "و",
      "د"
    ],
    "words": [
      "فالوده",
      "فولاد",
      "والده",
      "لوده",
      "والد"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 200,
    "cityId": 10,
    "letters": [
      "ه",
      "ل",
      "و",
      "ا",
      "ن",
      "پ"
    ],
    "words": [
      "پهلوان",
      "نواله",
      "پونه",
      "پهلو",
      "پهنا"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 201,
    "cityId": 11,
    "letters": [
      "ا",
      "د",
      "ا",
      "ر",
      "و",
      "ف"
    ],
    "words": [
      "وفادار",
      "ادار",
      "دارا",
      "دارو",
      "داور"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 202,
    "cityId": 11,
    "letters": [
      "گ",
      "ا",
      "ر",
      "ی",
      "ا",
      "د"
    ],
    "words": [
      "یادگار",
      "ادار",
      "دارا",
      "دایر",
      "دریا"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 203,
    "cityId": 11,
    "letters": [
      "ا",
      "ر",
      "س",
      "ز",
      "ا",
      "و"
    ],
    "words": [
      "سزاوار",
      "سارا",
      "سوار",
      "وزرا",
      "ارز"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 204,
    "cityId": 11,
    "letters": [
      "ن",
      "ن",
      "ر",
      "د",
      "ب",
      "ا"
    ],
    "words": [
      "نردبان",
      "راندن",
      "بدان",
      "بندر",
      "نادر"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 205,
    "cityId": 11,
    "letters": [
      "ی",
      "ل",
      "و",
      "ف",
      "ر",
      "ن"
    ],
    "words": [
      "نیلوفر",
      "فوری",
      "نیرو",
      "ویلن",
      "رفو"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 206,
    "cityId": 11,
    "letters": [
      "ر",
      "م",
      "ن",
      "د",
      "ه",
      "ن"
    ],
    "words": [
      "هنرمند",
      "رنده",
      "مدرن",
      "مرده",
      "نمره"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 207,
    "cityId": 11,
    "letters": [
      "د",
      "ا",
      "ر",
      "ه",
      "و",
      "ا"
    ],
    "words": [
      "هوادار",
      "ادار",
      "دارا",
      "دارو",
      "داور"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 208,
    "cityId": 11,
    "letters": [
      "ن",
      "ه",
      "ی",
      "ا",
      "ر",
      "ا"
    ],
    "words": [
      "یارانه",
      "ایران",
      "ناهار",
      "انار",
      "راهی"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 209,
    "cityId": 11,
    "letters": [
      "چ",
      "م",
      "ا",
      "ر",
      "پ",
      "ی"
    ],
    "words": [
      "مارپیچ",
      "امیر",
      "پرچم",
      "پیام",
      "ارم"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 210,
    "cityId": 11,
    "letters": [
      "ا",
      "ر",
      "ن",
      "گ",
      "ی",
      "ن"
    ],
    "words": [
      "نارنگی",
      "رنگین",
      "گریان",
      "نیرنگ",
      "گران"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 211,
    "cityId": 11,
    "letters": [
      "ل",
      "ا",
      "ن",
      "ا",
      "م",
      "و"
    ],
    "words": [
      "مولانا",
      "ملوان",
      "امان",
      "مانا",
      "ماوا"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 212,
    "cityId": 11,
    "letters": [
      "ی",
      "ا",
      "ن",
      "ن",
      "م",
      "ا"
    ],
    "words": [
      "نمایان",
      "ایمان",
      "امان",
      "امین",
      "ایام"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 213,
    "cityId": 11,
    "letters": [
      "ا",
      "ل",
      "ن",
      "و",
      "ن",
      "ه"
    ],
    "words": [
      "نونهال",
      "نواله",
      "لانه",
      "ناله",
      "نهال"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 214,
    "cityId": 11,
    "letters": [
      "د",
      "س",
      "ر",
      "ب",
      "ل",
      "ن"
    ],
    "words": [
      "سربلند",
      "بلند",
      "بندر",
      "دلبر",
      "سنبل"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 215,
    "cityId": 11,
    "letters": [
      "ا",
      "د",
      "ب",
      "و",
      "د",
      "ی"
    ],
    "words": [
      "یادبود",
      "ادبی",
      "باید",
      "دیبا",
      "وادی"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 216,
    "cityId": 11,
    "letters": [
      "د",
      "آ",
      "ل",
      "و",
      "ز",
      "ر"
    ],
    "words": [
      "زردآلو",
      "آورد",
      "آرد",
      "آلو",
      "آور"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 217,
    "cityId": 11,
    "letters": [
      "ی",
      "چ",
      "ه",
      "ق",
      "ا",
      "ل"
    ],
    "words": [
      "قالیچه",
      "اهلی",
      "چاله",
      "قالی",
      "لایه"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 218,
    "cityId": 11,
    "letters": [
      "ن",
      "ه",
      "و",
      "ا",
      "ر",
      "و"
    ],
    "words": [
      "وارونه",
      "روان",
      "نوار",
      "نهار",
      "ران"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 219,
    "cityId": 11,
    "letters": [
      "ن",
      "ز",
      "ا",
      "ه",
      "د",
      "ا"
    ],
    "words": [
      "زاهدان",
      "دانا",
      "دانه",
      "دهان",
      "زاده"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 220,
    "cityId": 11,
    "letters": [
      "م",
      "س",
      "ا",
      "ی",
      "ه",
      "ه"
    ],
    "words": [
      "همسایه",
      "سایه",
      "سهام",
      "سیاه",
      "سیما"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 221,
    "cityId": 12,
    "letters": [
      "ق",
      "ل",
      "و",
      "ا",
      "ب",
      "ا"
    ],
    "words": [
      "باقلوا",
      "بالا",
      "قابل",
      "قالب",
      "قبول"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 222,
    "cityId": 12,
    "letters": [
      "ت",
      "ا",
      "ر",
      "پ",
      "ر",
      "س"
    ],
    "words": [
      "پرستار",
      "راست",
      "ستار",
      "ارس",
      "پرا"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 223,
    "cityId": 12,
    "letters": [
      "ن",
      "ه",
      "ص",
      "ب",
      "ح",
      "ا"
    ],
    "words": [
      "صبحانه",
      "انبه",
      "بهان",
      "صاحب",
      "صباح"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 224,
    "cityId": 12,
    "letters": [
      "ه",
      "ع",
      "ص",
      "ر",
      "ا",
      "ن"
    ],
    "words": [
      "عصرانه",
      "عرصه",
      "عنصر",
      "ناصر",
      "نهار"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 225,
    "cityId": 12,
    "letters": [
      "و",
      "ف",
      "ا",
      "ن",
      "ی",
      "ط"
    ],
    "words": [
      "طوفانی",
      "طوفان",
      "طواف",
      "این",
      "طیف"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 226,
    "cityId": 12,
    "letters": [
      "ا",
      "ه",
      "د",
      "ر",
      "گ"
    ],
    "words": [
      "درگاه",
      "گرده",
      "ارگ",
      "اگر",
      "دار",
      "دره"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 227,
    "cityId": 12,
    "letters": [
      "ت",
      "ر",
      "س",
      "ا",
      "ل"
    ],
    "words": [
      "رسالت",
      "راست",
      "ستار",
      "ارس",
      "تار",
      "تاس"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 228,
    "cityId": 12,
    "letters": [
      "ق",
      "ا",
      "ب",
      "ت",
      "ر"
    ],
    "words": [
      "رقابت",
      "براق",
      "تبار",
      "ابر",
      "بار",
      "برق"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 229,
    "cityId": 12,
    "letters": [
      "ض",
      "ا",
      "ن",
      "ر",
      "م"
    ],
    "words": [
      "رمضان",
      "رمان",
      "ضامن",
      "ضمان",
      "ارم",
      "امر"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 230,
    "cityId": 12,
    "letters": [
      "ا",
      "ب",
      "س",
      "ر",
      "خ"
    ],
    "words": [
      "سرخاب",
      "خراب",
      "راسخ",
      "سراب",
      "ابر",
      "ارس"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 231,
    "cityId": 12,
    "letters": [
      "ن",
      "س",
      "و",
      "ز",
      "ا"
    ],
    "words": [
      "سوزان",
      "نوساز",
      "زانو",
      "سوزن",
      "انس",
      "ساز"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 232,
    "cityId": 12,
    "letters": [
      "ش",
      "ا",
      "ی",
      "ر",
      "ع"
    ],
    "words": [
      "عشایر",
      "شاعر",
      "شایع",
      "شعار",
      "عیار",
      "راش"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 233,
    "cityId": 12,
    "letters": [
      "ا",
      "م",
      "ل",
      "ع",
      "و"
    ],
    "words": [
      "عوامل",
      "عالم",
      "عامل",
      "علما",
      "علوم",
      "عوام"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 234,
    "cityId": 12,
    "letters": [
      "ا",
      "ن",
      "ق",
      "ر",
      "ب"
    ],
    "words": [
      "قربان",
      "براق",
      "نقاب",
      "ابر",
      "بار",
      "برق"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 235,
    "cityId": 12,
    "letters": [
      "ت",
      "ک",
      "ر",
      "ا",
      "م"
    ],
    "words": [
      "کرامت",
      "تارک",
      "راکت",
      "کمتر",
      "ارم",
      "امر"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 236,
    "cityId": 12,
    "letters": [
      "ج",
      "ا",
      "ه",
      "د",
      "م"
    ],
    "words": [
      "مجاهد",
      "جاده",
      "جامه",
      "جهاد",
      "ماده",
      "جام"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 237,
    "cityId": 12,
    "letters": [
      "ر",
      "ا",
      "ب",
      "م",
      "ح"
    ],
    "words": [
      "محراب",
      "مرحبا",
      "حرام",
      "مربا",
      "ابر",
      "ارم"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 238,
    "cityId": 12,
    "letters": [
      "ت",
      "ب",
      "م",
      "ر",
      "ا"
    ],
    "words": [
      "مراتب",
      "تبار",
      "مربا",
      "ابر",
      "ارم",
      "امر"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 239,
    "cityId": 12,
    "letters": [
      "ح",
      "م",
      "ص",
      "ا",
      "ل"
    ],
    "words": [
      "مصالح",
      "حاصل",
      "حامل",
      "صالح",
      "صلاح",
      "محال"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 240,
    "cityId": 12,
    "letters": [
      "ق",
      "ا",
      "ب",
      "ل",
      "م"
    ],
    "words": [
      "مقابل",
      "قابل",
      "قالب",
      "الم",
      "بال",
      "بام"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 241,
    "cityId": 13,
    "letters": [
      "ا",
      "س",
      "ب",
      "م",
      "ن"
    ],
    "words": [
      "مناسب",
      "اسب",
      "اسم",
      "امن",
      "انس",
      "بام"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 242,
    "cityId": 13,
    "letters": [
      "ن",
      "ع",
      "م",
      "و",
      "ا"
    ],
    "words": [
      "موانع",
      "عوام",
      "مانع",
      "معنا",
      "امن",
      "عام"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 243,
    "cityId": 13,
    "letters": [
      "د",
      "ن",
      "ا",
      "ه",
      "ی"
    ],
    "words": [
      "ناهید",
      "دانه",
      "دنیا",
      "دهان",
      "نهاد",
      "هادی"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 244,
    "cityId": 13,
    "letters": [
      "ا",
      "م",
      "و",
      "ن",
      "ه"
    ],
    "words": [
      "هامون",
      "نامه",
      "همان",
      "امن",
      "مان",
      "ماه"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 245,
    "cityId": 13,
    "letters": [
      "د",
      "ا",
      "ر",
      "ه",
      "ش"
    ],
    "words": [
      "هشدار",
      "راشد",
      "شاهد",
      "دار",
      "دره",
      "راد"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 246,
    "cityId": 13,
    "letters": [
      "ا",
      "ه",
      "ه",
      "م",
      "ر"
    ],
    "words": [
      "همراه",
      "اهرم",
      "ماهر",
      "مهار",
      "مهره",
      "همره"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 247,
    "cityId": 13,
    "letters": [
      "ر",
      "ا",
      "ن",
      "گ",
      "و"
    ],
    "words": [
      "انگور",
      "روان",
      "گران",
      "نگار",
      "نوار",
      "ارگ"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 248,
    "cityId": 13,
    "letters": [
      "و",
      "م",
      "ا",
      "ن",
      "ت"
    ],
    "words": [
      "تومان",
      "تمنا",
      "توان",
      "اتو",
      "امن",
      "تون"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 249,
    "cityId": 13,
    "letters": [
      "م",
      "ا",
      "ر",
      "ت",
      "ی"
    ],
    "words": [
      "تیمار",
      "امیر",
      "ارم",
      "امر",
      "تار",
      "تمر"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 250,
    "cityId": 13,
    "letters": [
      "ا",
      "ر",
      "د",
      "ی",
      "د"
    ],
    "words": [
      "دیدار",
      "دایر",
      "دریا",
      "دیار",
      "داد",
      "دار"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 251,
    "cityId": 13,
    "letters": [
      "ت",
      "س",
      "ن",
      "و",
      "ا"
    ],
    "words": [
      "سنوات",
      "توان",
      "ستان",
      "ستون",
      "اتو",
      "انس"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 252,
    "cityId": 13,
    "letters": [
      "ی",
      "ل",
      "ا",
      "ب",
      "س"
    ],
    "words": [
      "سیلاب",
      "لباس",
      "اسب",
      "ایل",
      "بال",
      "بلی"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 253,
    "cityId": 13,
    "letters": [
      "ا",
      "ب",
      "ه",
      "ع",
      "ر"
    ],
    "words": [
      "عرابه",
      "باره",
      "بهار",
      "راهب",
      "عابر",
      "ابر"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 254,
    "cityId": 13,
    "letters": [
      "ی",
      "ل",
      "ف",
      "ا",
      "م"
    ],
    "words": [
      "فامیل",
      "فیلم",
      "مالی",
      "الم",
      "ایل",
      "فال"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 255,
    "cityId": 13,
    "letters": [
      "ن",
      "گ",
      "ر",
      "ی",
      "ا"
    ],
    "words": [
      "گریان",
      "گران",
      "گیرا",
      "نگار",
      "ارگ",
      "اگر"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 256,
    "cityId": 13,
    "letters": [
      "و",
      "ا",
      "ز",
      "م",
      "ل"
    ],
    "words": [
      "لوازم",
      "زالو",
      "زوال",
      "لازم",
      "لزوم",
      "الم"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 257,
    "cityId": 13,
    "letters": [
      "ن",
      "ن",
      "د",
      "م",
      "ا"
    ],
    "words": [
      "مانند",
      "دامن",
      "نادم",
      "نماد",
      "امن",
      "دام"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 258,
    "cityId": 13,
    "letters": [
      "ا",
      "ب",
      "م",
      "ر",
      "غ"
    ],
    "words": [
      "مرغاب",
      "غبار",
      "غراب",
      "مربا",
      "ابر",
      "ارم"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 259,
    "cityId": 13,
    "letters": [
      "ر",
      "م",
      "س",
      "ت",
      "ق"
    ],
    "words": [
      "مستقر",
      "قسمت",
      "مسرت",
      "ترس",
      "تمر",
      "رست"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 260,
    "cityId": 13,
    "letters": [
      "س",
      "ک",
      "ی",
      "ن",
      "م"
    ],
    "words": [
      "مسکین",
      "سمین",
      "کمین",
      "مسکن",
      "نسیم",
      "سمن"
    ],
    "difficulty": "hard",
    "rewardCoins": 30
  },
  {
    "id": 261,
    "cityId": 14,
    "letters": [
      "ا",
      "ن",
      "ی",
      "م",
      "ه",
      "ر",
      "ب"
    ],
    "words": [
      "مهربانی",
      "مهربان",
      "بهاری",
      "بیمار",
      "میانه",
      "ابری"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 262,
    "cityId": 14,
    "letters": [
      "و",
      "ر",
      "ن",
      "ی",
      "ش",
      "ا",
      "ب"
    ],
    "words": [
      "نیشابور",
      "نشابور",
      "شناور",
      "ویران",
      "ابری",
      "بارش"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 263,
    "cityId": 14,
    "letters": [
      "ر",
      "ا",
      "م",
      "ی",
      "د",
      "و",
      "ا"
    ],
    "words": [
      "امیدوار",
      "دیوار",
      "مدارا",
      "ادار",
      "اروم",
      "امید"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 264,
    "cityId": 14,
    "letters": [
      "ر",
      "و",
      "ا",
      "ر",
      "ی",
      "د",
      "م"
    ],
    "words": [
      "مروارید",
      "دیوار",
      "اروم",
      "امید",
      "امیر",
      "دارو"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 265,
    "cityId": 14,
    "letters": [
      "و",
      "د",
      "گ",
      "ا",
      "ه",
      "ف",
      "ر"
    ],
    "words": [
      "فرودگاه",
      "درگاه",
      "دارو",
      "داور",
      "دوره",
      "رفاه"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 266,
    "cityId": 14,
    "letters": [
      "ی",
      "د",
      "ا",
      "ن",
      "ج",
      "ا",
      "و"
    ],
    "words": [
      "جاویدان",
      "ایوان",
      "دیوان",
      "وجدان",
      "جادو",
      "جواد"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 267,
    "cityId": 14,
    "letters": [
      "ب",
      "ا",
      "ن",
      "س",
      "ا",
      "ی",
      "ه"
    ],
    "words": [
      "سایهبان",
      "نایاب",
      "انبه",
      "بانی",
      "بهان",
      "بیان"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 268,
    "cityId": 14,
    "letters": [
      "ا",
      "ر",
      "و",
      "ر",
      "ز",
      "ش",
      "ک"
    ],
    "words": [
      "ورزشکار",
      "ارزش",
      "روکش",
      "شرار",
      "شکار",
      "شورا"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 269,
    "cityId": 14,
    "letters": [
      "ن",
      "د",
      "ش",
      "ت",
      "س",
      "ت",
      "ا"
    ],
    "words": [
      "دشتستان",
      "دستان",
      "دانش",
      "ستاد",
      "ستان",
      "شانس"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 270,
    "cityId": 14,
    "letters": [
      "ا",
      "ز",
      "ا",
      "ر",
      "چ",
      "ه",
      "ب"
    ],
    "words": [
      "بازارچه",
      "بارز",
      "باره",
      "براز",
      "بهار",
      "چاره"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 271,
    "cityId": 14,
    "letters": [
      "ا",
      "پ",
      "ی",
      "م",
      "ا",
      "ه",
      "و"
    ],
    "words": [
      "هواپیما",
      "ایام",
      "پایه",
      "پویا",
      "پیام",
      "ماوا"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 272,
    "cityId": 14,
    "letters": [
      "د",
      "ا",
      "د",
      "ی",
      "ج",
      "ا",
      "م"
    ],
    "words": [
      "جامدادی",
      "داماد",
      "امید",
      "ایام",
      "جدید",
      "دایم"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 273,
    "cityId": 14,
    "letters": [
      "ب",
      "ا",
      "غ",
      "چ",
      "ه",
      "ا",
      "ر"
    ],
    "words": [
      "چهارباغ",
      "باره",
      "بهار",
      "چاره",
      "چراغ",
      "راهب"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 274,
    "cityId": 14,
    "letters": [
      "پ",
      "ل",
      "س",
      "ی",
      "و",
      "س",
      "ه"
    ],
    "words": [
      "سیوسهپل",
      "وسیله",
      "پلیس",
      "پهلو",
      "پیله",
      "سوله"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 275,
    "cityId": 14,
    "letters": [
      "ز",
      "س",
      "ر",
      "ا",
      "ف",
      "ر",
      "ا"
    ],
    "words": [
      "سرافراز",
      "افسر",
      "سارا",
      "فارس",
      "فرار",
      "فراز"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 276,
    "cityId": 14,
    "letters": [
      "ق",
      "ش",
      "ج",
      "ه",
      "ا",
      "ن",
      "ن"
    ],
    "words": [
      "نقشجهان",
      "نشانه",
      "جهان",
      "شانه",
      "نشان",
      "نقاش"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 277,
    "cityId": 14,
    "letters": [
      "ش",
      "ی",
      "د",
      "ن",
      "ی",
      "ن",
      "و"
    ],
    "words": [
      "نوشیدنی",
      "نشین",
      "نوید",
      "نوین",
      "دوش",
      "دین"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 278,
    "cityId": 14,
    "letters": [
      "ت",
      "گ",
      "ا",
      "ه",
      "ا",
      "ی",
      "س"
    ],
    "words": [
      "ایستگاه",
      "ایست",
      "سایه",
      "سیاه",
      "گیاه",
      "هستی"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 279,
    "cityId": 14,
    "letters": [
      "ر",
      "ر",
      "س",
      "ت",
      "گ",
      "ا"
    ],
    "words": [
      "رستگار",
      "راست",
      "ستار",
      "سترگ",
      "ارس",
      "ارگ"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 280,
    "cityId": 14,
    "letters": [
      "گ",
      "ه",
      "ب",
      "ا",
      "ن",
      "ن"
    ],
    "words": [
      "نگهبان",
      "انبه",
      "بهان",
      "گناه",
      "نگاه",
      "نهان"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 281,
    "cityId": 15,
    "letters": [
      "ک",
      "ش",
      "ا",
      "ن",
      "ک",
      "ه"
    ],
    "words": [
      "کهکشان",
      "شانه",
      "کاهش",
      "شان",
      "شاه",
      "شکن"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 282,
    "cityId": 15,
    "letters": [
      "ن",
      "ا",
      "ج",
      "ا",
      "س",
      "ف"
    ],
    "words": [
      "اسفناج",
      "نساج",
      "انس",
      "جان",
      "جنس",
      "سان"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 283,
    "cityId": 15,
    "letters": [
      "ا",
      "ن",
      "ن",
      "ا",
      "و",
      "د"
    ],
    "words": [
      "ناودان",
      "نادان",
      "نانوا",
      "دانا",
      "دان",
      "دوا"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 284,
    "cityId": 15,
    "letters": [
      "ه",
      "د",
      "و",
      "چ",
      "ر",
      "خ"
    ],
    "words": [
      "دوچرخه",
      "چرخه",
      "دوره",
      "چرخ",
      "خرد",
      "خود"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 285,
    "cityId": 15,
    "letters": [
      "ا",
      "و",
      "ب",
      "ا",
      "ن",
      "ن"
    ],
    "words": [
      "ناوبان",
      "نانوا",
      "بانو",
      "ناب",
      "نان",
      "ناو"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 286,
    "cityId": 15,
    "letters": [
      "ا",
      "ک",
      "ا",
      "ن",
      "ن",
      "ی"
    ],
    "words": [
      "نیاکان",
      "اینک",
      "کیان",
      "این",
      "کان",
      "کین"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 287,
    "cityId": 15,
    "letters": [
      "ق",
      "ا",
      "ل",
      "پ",
      "ر",
      "ت"
    ],
    "words": [
      "پرتقال",
      "قاتل",
      "پرا",
      "تار",
      "تاق",
      "تال"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 288,
    "cityId": 15,
    "letters": [
      "چ",
      "ه",
      "د",
      "ف",
      "ت",
      "ر"
    ],
    "words": [
      "دفترچه",
      "دفتر",
      "تره",
      "چتر",
      "چفت",
      "دره"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 289,
    "cityId": 15,
    "letters": [
      "ی",
      "آ",
      "ف",
      "ت",
      "ا",
      "ب"
    ],
    "words": [
      "آفتابی",
      "آفتاب",
      "بافت",
      "بیتا",
      "یافت",
      "آبی"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 290,
    "cityId": 15,
    "letters": [
      "ص",
      "ا",
      "ح",
      "ب",
      "ه",
      "م"
    ],
    "words": [
      "مصاحبه",
      "مصباح",
      "صاحب",
      "صباح",
      "بام",
      "بها"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 291,
    "cityId": 15,
    "letters": [
      "س",
      "ی",
      "ق",
      "ی",
      "م",
      "و"
    ],
    "words": [
      "موسیقی",
      "سوم",
      "سوی",
      "سیم",
      "قسم",
      "قوس"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 292,
    "cityId": 15,
    "letters": [
      "ن",
      "ی",
      "ن",
      "ن",
      "ا",
      "ز"
    ],
    "words": [
      "نازنین",
      "زیان",
      "نیاز",
      "این",
      "زین",
      "ناز"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 293,
    "cityId": 15,
    "letters": [
      "ا",
      "ن",
      "ن",
      "ا",
      "گ",
      "ه"
    ],
    "words": [
      "ناگهان",
      "گناه",
      "نگاه",
      "نهان",
      "نهنگ",
      "گاه"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 294,
    "cityId": 15,
    "letters": [
      "ن",
      "ن",
      "ا",
      "و",
      "گ",
      "ا"
    ],
    "words": [
      "ناوگان",
      "نانوا",
      "گاو",
      "گون",
      "نان",
      "ناو"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 295,
    "cityId": 15,
    "letters": [
      "ل",
      "ب",
      "ا",
      "ل",
      "و",
      "آ"
    ],
    "words": [
      "آلبالو",
      "وبال",
      "آلو",
      "آوا",
      "اول",
      "بال"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 296,
    "cityId": 15,
    "letters": [
      "ف",
      "ه",
      "ا",
      "ن",
      "ا",
      "ص"
    ],
    "words": [
      "اصفهان",
      "صاف",
      "صفا",
      "صنف",
      "فنا",
      "ناف"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 297,
    "cityId": 15,
    "letters": [
      "ی",
      "ن",
      "ی",
      "ش",
      "ی",
      "ر"
    ],
    "words": [
      "شیرینی",
      "شیرین",
      "ریش",
      "شیر",
      "نشر",
      "نیر"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 298,
    "cityId": 15,
    "letters": [
      "ا",
      "ن",
      "ب",
      "ا",
      "غ",
      "ب"
    ],
    "words": [
      "باغبان",
      "بابا",
      "باب",
      "باغ",
      "غنا",
      "ناب"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 299,
    "cityId": 15,
    "letters": [
      "ه",
      "ه",
      "ی",
      "چ",
      "گ",
      "ا"
    ],
    "words": [
      "هیچگاه",
      "گیاه",
      "چاه",
      "چای",
      "گاه",
      "هیچ"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 300,
    "cityId": 15,
    "letters": [
      "ا",
      "ف",
      "ظ",
      "ی",
      "ه",
      "ح"
    ],
    "words": [
      "حافظیه",
      "حافظ",
      "حفاظ",
      "حفظ",
      "حیا",
      "حیف"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 301,
    "cityId": 16,
    "letters": [
      "ت",
      "ر",
      "ی",
      "م",
      "ش"
    ],
    "words": [
      "مشتری",
      "ترش",
      "تمر",
      "تیر",
      "تیم",
      "رشت"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 302,
    "cityId": 16,
    "letters": [
      "و",
      "ر",
      "م",
      "ش",
      "ه"
    ],
    "words": [
      "مشهور",
      "شوره",
      "شوهر",
      "روش",
      "روم",
      "شرم"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 303,
    "cityId": 16,
    "letters": [
      "ف",
      "م",
      "ع",
      "ا",
      "ر"
    ],
    "words": [
      "معارف",
      "عارف",
      "معاف",
      "معرف",
      "ارم",
      "امر"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 304,
    "cityId": 16,
    "letters": [
      "ق",
      "ا",
      "ل",
      "ه",
      "م"
    ],
    "words": [
      "مقاله",
      "لقمه",
      "الم",
      "اله",
      "اهل",
      "قال"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 305,
    "cityId": 16,
    "letters": [
      "ز",
      "و",
      "ی",
      "م",
      "ن"
    ],
    "words": [
      "منزوی",
      "زمین",
      "مینو",
      "زمن",
      "زین",
      "موز"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 306,
    "cityId": 16,
    "letters": [
      "ک",
      "ت",
      "ن",
      "ی",
      "م"
    ],
    "words": [
      "نیمکت",
      "کمین",
      "متین",
      "مکنت",
      "تنک",
      "تیم"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 307,
    "cityId": 16,
    "letters": [
      "ه",
      "پ",
      "ر",
      "ن",
      "د"
    ],
    "words": [
      "پرنده",
      "پرده",
      "رنده",
      "پدر",
      "پرد",
      "پره"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 308,
    "cityId": 16,
    "letters": [
      "ل",
      "ب",
      "ر",
      "ز",
      "ا"
    ],
    "words": [
      "البرز",
      "بارز",
      "براز",
      "زابل",
      "ابر",
      "ارز"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 309,
    "cityId": 16,
    "letters": [
      "ت",
      "ا",
      "ن",
      "د",
      "س"
    ],
    "words": [
      "دستان",
      "ستاد",
      "ستان",
      "اسد",
      "انس",
      "تاس"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 310,
    "cityId": 16,
    "letters": [
      "ا",
      "ل",
      "د",
      "ن",
      "ب"
    ],
    "words": [
      "دنبال",
      "بالن",
      "بدان",
      "بلند",
      "ادب",
      "باد"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 311,
    "cityId": 16,
    "letters": [
      "ن",
      "س",
      "ا",
      "م",
      "ا"
    ],
    "words": [
      "سامان",
      "امان",
      "مانا",
      "اسم",
      "اما",
      "امن"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 312,
    "cityId": 16,
    "letters": [
      "ی",
      "ر",
      "ا",
      "ز",
      "ش"
    ],
    "words": [
      "شیراز",
      "ارزش",
      "ریزش",
      "زاری",
      "زیرا",
      "ارز"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 313,
    "cityId": 16,
    "letters": [
      "م",
      "ا",
      "ر",
      "ط",
      "و"
    ],
    "words": [
      "طومار",
      "اروم",
      "طارم",
      "ارم",
      "امر",
      "رام"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 314,
    "cityId": 16,
    "letters": [
      "م",
      "ه",
      "ق",
      "و",
      "ر"
    ],
    "words": [
      "قورمه",
      "ورقه",
      "رقم",
      "رمق",
      "روم",
      "قمر"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 315,
    "cityId": 16,
    "letters": [
      "ز",
      "ک",
      "ا",
      "ر",
      "ی"
    ],
    "words": [
      "کاریز",
      "زاری",
      "زیرا",
      "زیرک",
      "ارز",
      "راز"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 316,
    "cityId": 16,
    "letters": [
      "ی",
      "ه",
      "ا",
      "ن",
      "ک"
    ],
    "words": [
      "کیهان",
      "اینک",
      "کیان",
      "کینه",
      "این",
      "کان"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 317,
    "cityId": 16,
    "letters": [
      "د",
      "ا",
      "ب",
      "گ",
      "ر"
    ],
    "words": [
      "گرداب",
      "ابر",
      "ادب",
      "ارگ",
      "اگر",
      "باد"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 318,
    "cityId": 16,
    "letters": [
      "ی",
      "ا",
      "ل",
      "و",
      "ب"
    ],
    "words": [
      "لوبیا",
      "والی",
      "وبال",
      "ویلا",
      "اول",
      "ایل"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 319,
    "cityId": 16,
    "letters": [
      "ی",
      "م",
      "س",
      "ا",
      "و"
    ],
    "words": [
      "مساوی",
      "سیما",
      "اسم",
      "سام",
      "سای",
      "سوا"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  },
  {
    "id": 320,
    "cityId": 16,
    "letters": [
      "س",
      "ع",
      "و",
      "د",
      "م"
    ],
    "words": [
      "مسعود",
      "عمود",
      "موعد",
      "دوم",
      "سعد",
      "سمع"
    ],
    "difficulty": "pro",
    "rewardCoins": 40
  }
];

/**
 * Returns level data for any levelId (1..320 curated, 321+ dynamically generated from dictionary).
 */
export function getLevelById(levelId: number): LevelData {
  const safeId = Math.max(1, levelId);
  const curated = CURATED_LEVELS[safeId - 1];
  if (curated) return curated;

  // Deterministic expansion beyond level 320
  const pool = COMMON_WORDS_LIST.filter((w) => splitLetters(w).length >= 5);
  const root = pool[(safeId * 37) % pool.length];
  const letters = splitLetters(root);
  const sub = COMMON_WORDS_LIST.filter((w) => canFormFromLetters(w, letters)).slice(0, 6);
  const city = getCityByLevel(safeId);
  return {
    id: safeId,
    cityId: city.id,
    letters: [...letters.slice(1), letters[0]],
    words: sub.length >= 3 ? sub : [root],
    difficulty: "pro",
    rewardCoins: 45,
  };
}
