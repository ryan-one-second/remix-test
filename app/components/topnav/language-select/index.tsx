import { LocaleSwitcher } from './swticher'
import { locales } from '@app/constants/locale'
import { useTranslation } from 'react-i18next';


export default function LanguageSelect() {
    const { i18n } = useTranslation();

    return (
        <LocaleSwitcher defaultValue={i18n.language} locales={locales} />
    )
}