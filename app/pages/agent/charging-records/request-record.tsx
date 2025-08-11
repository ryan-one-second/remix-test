import Button from "@app/components/button/button";
import Modal from "@app/components/modal";
import StatusChip from "@app/components/typography/status-chip";
import { ApiStatusCode } from "@app/enums/status-code";
import type { ChargingRecordData } from "@app/services/transaction/types";
import { useAgentStore } from "@app/stores/agent/store";
import { useTransactionStore } from "@app/stores/transaction/store";
import { formatNumber } from "@app/utils/data";
import { displayDate } from "@app/utils/date";
import { AGENT_RECHARGE_STATUS_LABELS } from "@app/utils/str";
import { CloseCircle } from "iconsax-reactjs";
import { useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { useShallow } from "zustand/react/shallow";

interface Props {
    open: boolean
    onClose: () => void
    requestRecord: ChargingRecordData
}

export default function RequestRecord(props: Props) {
    const { t } = useTranslation()
    const info = useAgentStore(state => state.info)

    const [approveRechargeRequestLoading, declineRechargeRequestLoading, approveRechargeRequest, declineRechargeRequest] =
        useTransactionStore(useShallow(state => [
            state.approveRechargeRequestLoading,
            state.declineRechargeRequestLoading,
            state.approveRechargeRequest,
            state.declineRechargeRequest,
        ]))

    const [successTitle, setSuccessTitle] = useState<string>('')

    const isPending = props.requestRecord.status === 'reg'
    const statusLabel = AGENT_RECHARGE_STATUS_LABELS[props.requestRecord.status]

    const treeParts = props.requestRecord.agent_tree?.split('|') || []
    const currentAgent = info?.agentid
    const requester = props.requestRecord.agentid

    const isAncestor = currentAgent && treeParts.includes(currentAgent) && currentAgent !== requester

    const availableBalance = info?.agentCurrency.find(e => e.currency === props.requestRecord.currency)

    return (
        <>
            <Modal
                open={props.open}
                onClose={props.onClose}
                title={t('recharge_request_application')}
                body={
                    <div>
                        <div className="space-y-3">
                            <div>
                                <p className="text-sm text-base-content/70">{t('issued_by')}</p>
                                <p>{props.requestRecord.agentid}</p>
                            </div>

                            <div>
                                <p className="text-sm text-base-content/70">{t('currency')}</p>
                                <p>{props.requestRecord.currency}</p>
                            </div>

                            <div>
                                <p className="text-sm text-base-content/70">{t('request_amount')}</p>
                                <p>{formatNumber(props.requestRecord.amount)}</p>
                            </div>

                            <div>
                                <p className="text-sm text-base-content/70">{t('status')}</p>
                                <StatusChip status={props.requestRecord.status}
                                    label={statusLabel ? t(statusLabel) : ''}
                                />
                            </div>

                            <div>
                                <p className="text-sm text-base-content/70">{t('date')}</p>
                                <p>{displayDate(props.requestRecord.set_date ?? props.requestRecord.reg_date)}</p>
                            </div>
                        </div>

                        {
                            isPending && isAncestor && (
                                <>
                                    <p className="mt-8 mb-5 text-sm text-base-content/70">{t('request_approve_details')}</p>
                                    <div className="flex gap-5">
                                        <div className="w-full">
                                            <Button
                                                fullWidth
                                                color='btn-error'
                                                style='btn-outline'
                                                label={t('decline')}
                                                loading={declineRechargeRequestLoading}
                                                disabled={approveRechargeRequestLoading || declineRechargeRequestLoading}
                                                onClick={async () => {
                                                    await declineRechargeRequest({ requestId: props.requestRecord.id, code: props.requestRecord.code })
                                                    setSuccessTitle(t('request_declined'))
                                                    props.onClose()
                                                }}
                                            />
                                        </div>

                                        <div className="w-full">
                                            <Button
                                                fullWidth
                                                color='btn-success'
                                                style='btn-outline'
                                                label={t('approve')}
                                                loading={approveRechargeRequestLoading}
                                                disabled={approveRechargeRequestLoading || declineRechargeRequestLoading}
                                                onClick={async () => {
                                                    if (availableBalance && availableBalance.balance < props.requestRecord.amount) {
                                                        toast((_) => (
                                                            <div className="flex items-center space-x-4 bg-neutral text-neutral-content">
                                                                <CloseCircle className="text-error" />
                                                                <span className="space-y-1">
                                                                    <p>{t('your_available_balance')}</p>
                                                                    <p>{`${availableBalance?.currency} ${formatNumber(availableBalance?.balance)}`}</p>
                                                                </span>
                                                            </div>

                                                        ));
                                                        props.onClose()
                                                        return
                                                    }

                                                    const res = await approveRechargeRequest({ requestId: props.requestRecord.id, code: props.requestRecord.code })
                                                    if (
                                                        !res ||
                                                        res.status !==
                                                        ApiStatusCode.Success
                                                    ) {
                                                        toast.error(t("failed"));
                                                    } else {
                                                        setSuccessTitle(
                                                            t("request_approved")
                                                        );
                                                    }
                                                    props.onClose()
                                                }}
                                            />
                                        </div>
                                    </div>
                                </>
                            )
                        }
                    </div>
                }
            />

            <Modal
                open={!!successTitle}
                onClose={() => setSuccessTitle('')}
                title={successTitle}
                body={
                    <div>
                        <p className="mb-5">{t('recharge_request_modal_desc')}</p>

                        <Button
                            fullWidth
                            label={t('okay')}
                            onClick={() => {
                                location.reload()
                            }}
                        />
                    </div>
                }
            />
        </>
    )
}