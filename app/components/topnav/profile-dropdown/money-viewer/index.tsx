import Modal from "@app/components/modal";
import type { AgentInfo } from "@app/services/agent/types";
import { formatNumber } from "@app/utils/data";
import { useTranslation } from "react-i18next";

interface Props {
    open: boolean
    onClose: () => void
    money: AgentInfo['agentCurrency']
}

export default function MoneyViewer(props: Props) {
    const { t } = useTranslation()
    return (
        <Modal
            open={props.open}
            onClose={props.onClose}
            size={{ width: 300 }}
            title={t('money')}
            body={
                <div>
                    {
                        props.money.map((currency, index) => {
                            return (
                                <div key={index} className="flex space-x-3 w-full p-1 hover:bg-base-content/10 rounded-field m-2">
                                    <span className="text-base-content/50">{currency.currency}</span>
                                    <span>{formatNumber(currency.balance)}</span>
                                </div>
                            )
                        })
                    }
                </div>
            }
        />
    )
}