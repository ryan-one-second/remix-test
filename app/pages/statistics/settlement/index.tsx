import PageTitle from "@app/components/typography/page-title";
import { useTranslation } from "react-i18next";

export default function Settlement() {
    const { t } = useTranslation()
    return (
        <main className="p-8">
            <PageTitle title={t('settlement')} />
        </main>
    )
}