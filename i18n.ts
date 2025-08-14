import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import cn from '/locales/cn/translation.json';
import en from '/locales/en/translation.json';
import id from '/locales/id/translation.json';
import ind from '/locales/in/translation.json';
import jp from '/locales/jp/translation.json';
import ko from '/locales/ko/translation.json';
import pk from '/locales/pk/translation.json';
import pt from '/locales/pt/translation.json';
import th from '/locales/th/translation.json';
import vn from '/locales/vn/translation.json';

i18n
    .use(initReactI18next)
    .init({
        resources: {
            cn: { translation: cn },
            en: { translation: en },
            id: { translation: id },
            in: { translation: ind },
            jp: { translation: jp },
            ko: { translation: ko },
            pk: { translation: pk },
            pt: { translation: pt },
            th: { translation: th },
            vn: { translation: vn },
        },
        lng: "en",
        keySeparator: false,
        interpolation: { escapeValue: false }
    });

export default i18n;