import PageTitle from "@app/components/typography/page-title";
import { useTranslation } from "react-i18next";

export default function UserSettlement() {
    const { t } = useTranslation()
    return (
        <main className="p-8">
            <PageTitle title={t('user_settlement')} />
        </main>
    )
}