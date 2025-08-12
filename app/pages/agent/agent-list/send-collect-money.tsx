import Button from "@app/components/button/button";
import NumberInput from "@app/components/data-inputs/number-input";
import Select from "@app/components/data-inputs/select";
import Modal from "@app/components/modal";
import { paymentValuePresets } from "@app/constants/paymentValuePresets";
import type { GiveBalanceParams } from "@app/services/transaction/types";
import { useAgentStore } from "@app/stores/agent/store";
import { useTransactionStore } from "@app/stores/transaction/store";
import { getCode } from "@app/utils/str";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { useShallow } from "zustand/react/shallow";

interface Props {
    title?: string
    method: 1 | 0 | -1
    onClose: () => void
    targetAgentId: string
}

/**
 * Props for SendCollectMoney component
 * 
 * @property `title` - Title of the modal
 * 
 * @property `method` - Defines the operation type:
 *   -  1: Send money to the agent
 *   -  0: Collect money from the agent
 *   - -1: No operation (dialog is closed)
 * 
 * @property `onClose` - Manually set the method to -1
 * 
 * @property `targetAgentId` - The ID of the target agent
 * 
 */
export default function SendCollectMoney(props: Props) {
    const {t} = useTranslation()
    const MIN_CHARGE_AMOUNT = 1000 as const

    const isSending = props.method === 1
    const isCollecting = props.method === 0

    const [
        info,
        subordinateInfoMap,
        subordinateInfoLoading,
        getSubordinateInfo,
        updateCurrentBalance,
        updateSubordinateBalance
    ] = useAgentStore(useShallow((state) => [
        state.info,
        state.subordinateInfoMap,
        state.subordinateInfoLoading,
        state.getSubordinateInfo,
        state.updateCurrentBalance,
        state.updateSubordinateBalance,
    ]))

    const [giveBalanceLoading, giveBalance] = useTransactionStore(useShallow((state) => [
        state.giveBalanceLoading,
        state.giveBalance,
    ]))

    const [giveBalanceParams, setGiveBalanceParams] = useState<Omit<GiveBalanceParams, 'code'>>({
        targetAgentId: props.targetAgentId,
        currency: null,
        balance: null,
    })

    useEffect(() => {
        if (props.method !== -1 && !subordinateInfoMap[props.targetAgentId]) {
            getSubordinateInfo(props.targetAgentId)
        }
    }, [props.method]);

    useEffect(() => {
        if (!subordinateInfoLoading) {
            const info = subordinateInfoMap[props.targetAgentId];
            const currencies = info?.agentCurrency?.map(c => c.currency) || [];

            const isCurrencyValid = currencies.includes(giveBalanceParams.currency || '');

            const fallbackCurrency = currencies[0] ?? null;

            if (!isCurrencyValid || !giveBalanceParams.currency) {
                setGiveBalanceParams(prev => ({
                    ...prev,
                    currency: fallbackCurrency
                }));
            }
        }
    }, [subordinateInfoLoading, subordinateInfoMap, props.targetAgentId, giveBalanceParams.currency]);


    const currentCurrency = giveBalanceParams.currency;
    const balance = isSending
        ? info?.agentCurrency.find(e => e.currency === currentCurrency)?.balance
        : subordinateInfoMap[props.targetAgentId]?.agentCurrency.find(e => e.currency === currentCurrency)?.balance;

    const balanceLabel = isSending ? t('your_available_balance') : isCollecting ? `${t('available_balance')} - ${props.targetAgentId}` : null;

    return (
        <Modal
            open={isSending || isCollecting}
            onClose={props.onClose}
            title={props.title}
            size={{ width: 650 }}
            body={
                <div>
                    <div className='flex gap-x-4'>
                        <div className="flex-1">
                            <Select
                                label={t('currency')}
                                value={giveBalanceParams.currency ?? ''}
                                options={subordinateInfoMap[props.targetAgentId]?.agentCurrency?.map(e => e.currency)}
                                onChange={value => setGiveBalanceParams(prev => ({ ...prev, currency: value }))}
                            />
                        </div>

                        <div className="flex-3">
                            <NumberInput
                                label={t('amount')}
                                placeholder={t('amount')}
                                maxDigits={20} // balance - numeric(20,4)
                                value={giveBalanceParams.balance}
                                onChange={value => setGiveBalanceParams(prev => ({ ...prev, balance: value }))}
                                validator={(val) => {
                                    if (val && val < MIN_CHARGE_AMOUNT) {
                                        return t('minimum_charge_amount_validator')
                                    }
                                    return null
                                }}
                            />
                        </div>
                    </div>

                    <div className="flex flex-wrap justify-center gap-3 my-5">
                        {
                            paymentValuePresets.map((value, index) => {
                                return (
                                    <button
                                        key={index}
                                        className="btn btn-outline btn-primary border-base-content/50 text-base-content/50 hover:text-primary-content/100 px-5"
                                        onClick={() => setGiveBalanceParams(prev => ({ ...prev, balance: value + (prev.balance ?? 0) }))}
                                    >
                                        {value.toLocaleString()}
                                    </button>
                                )
                            })
                        }

                        <button
                            className="btn btn-dash btn-primary border-base-content/50 text-base-content/50 hover:text-primary-content/100 px-8"
                            onClick={() => {
                                setGiveBalanceParams(prev => ({ ...prev, balance: null }))
                            }}
                        >
                            {t('reset')}
                        </button>
                    </div>

                    <div className="my-6">
                        {!subordinateInfoLoading &&
                            <AnimatePresence mode="wait">
                                {(isSending || isCollecting) && (
                                    <motion.div
                                        key={props.method}
                                        initial={{ opacity: 1 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0, transition: { duration: 0.3, ease: 'easeOut' } }}
                                        className="text-sm mb-2 space-x-1"
                                    >
                                        <p>{balanceLabel}</p>
                                        <motion.p
                                            className={clsx(
                                                balance && balance >= MIN_CHARGE_AMOUNT ? 'text-success' : 'text-error'
                                            )}
                                            variants={{
                                                shake: {
                                                    x: [0, -5, 5, -5, 5, 0],
                                                    transition: { duration: 0.4 },
                                                },
                                            }}
                                            animate={
                                                giveBalanceParams.balance != null &&
                                                    (balance ?? 0) < giveBalanceParams.balance
                                                    ? 'shake'
                                                    : undefined
                                            }
                                        >
                                            {balanceLabel && `${currentCurrency} ${balance?.toLocaleString()}`}
                                        </motion.p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        }

                        <Button
                            fullWidth
                            loading={giveBalanceLoading}
                            disabled={
                                giveBalanceParams.balance === null ||
                                giveBalanceParams.balance < MIN_CHARGE_AMOUNT ||
                                (balance ?? 0) < MIN_CHARGE_AMOUNT ||
                                (balance ?? 0) < giveBalanceParams.balance
                            }
                            label={t('submit')}
                            onClick={async () => {
                                if (giveBalanceParams.balance && giveBalanceParams.currency) {
                                    const val = await giveBalance({
                                        targetAgentId: props.targetAgentId,
                                        currency: giveBalanceParams.currency,
                                        balance: isSending ? giveBalanceParams.balance : -giveBalanceParams.balance,
                                        code: getCode(),
                                    })

                                    if (val) {
                                        const sign = isSending ? 1 : -1
                                        updateCurrentBalance(
                                            giveBalanceParams.currency,
                                            -sign * giveBalanceParams.balance,
                                        )
                                        updateSubordinateBalance(
                                            props.targetAgentId,
                                            giveBalanceParams.currency,
                                            sign * giveBalanceParams.balance,
                                        )
                                        toast.success(t('transaction_success'))
                                    } else {
                                        toast.error(t('transaction_failed'))
                                    }
                                    setGiveBalanceParams(prev => ({ ...prev, balance: null }))
                                    props.onClose()
                                }
                            }}
                        />

                        <AnimatePresence mode="wait">
                            {(isSending || isCollecting) && (
                                <motion.div
                                    key={props.method}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ opacity: { duration: 0.3, ease: 'easeOut' } }}
                                    className="mt-6 space-y-1 text-sm text-base-content/80"
                                >
                                    {isSending && <p>{t('cannot_exceed_amount_payment')}</p>}
                                    {isCollecting && <p>{t('amount_deduction_info')}</p>}
                                    {isCollecting && <p>{t('cannot_exceed_amount_deduction')}</p>}
                                    <p>{t('minimum_charge_amount')}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {
                        subordinateInfoLoading && (
                            <div className="absolute inset-0 z-10 flex items-center justify-center bg-base-100/80">
                                <span className="loading loading-spinner loading-xl text-primary" />
                            </div>
                        )
                    }
                </div >
            }
            actions={
                <button className="btn btn-ghost" onClick={props.onClose}> {t('close')}</button>
            }
        />

    )
}