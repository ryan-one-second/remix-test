import { ICON_BASE_SIZE } from "@app/constants/sizes";
import RequestRecord from "@app/pages/agent/charging-records/request-record";
import type { ChargingRecordData } from "@app/services/transaction/types";
import { useTransactionStore } from "@app/stores/transaction/store";
import { formatDistanceToNow } from "date-fns";
import { Notification, User } from 'iconsax-reactjs';
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useShallow } from "zustand/react/shallow";


export default function Notifications() {
    const { t } = useTranslation()
    const [open, setOpen] = useState(false);

    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [triggerShake, setTriggerShake] = useState<boolean>(false)
    const [prevRequestCount, setPrevRequestCount] = useState(0);

    const [requestRecordOpened, setRequestRecordOpened] = useState<boolean>(false)
    const [requestRecord, setRequestRecord] = useState<Partial<ChargingRecordData>>({})

    const [rechargeRequests, getRechargeRequest] = useTransactionStore(useShallow(state => [
        state.rechargeRequests,
        state.getRechargeRequest,
    ]))

    useEffect(() => {
        getRechargeRequest()
    }, [])

    useEffect(() => {
        audioRef.current = new Audio("/dingdong.wav");
        function handleUserGesture() {
            if (audioRef.current && prevRequestCount > 0) {
                audioRef.current.play()
                    .then(() => { setTriggerShake(true) })
                    .catch((err) => console.error(err));
                setTimeout(() => setTriggerShake(false), 500);
            }
        };

        document.addEventListener('click', handleUserGesture, { once: true });
        document.addEventListener('touchstart', handleUserGesture, { once: true });

        return () => {
            document.removeEventListener('click', handleUserGesture);
            document.removeEventListener('touchstart', handleUserGesture);
        };
    }, [prevRequestCount])

    useEffect(() => {
        const currentCount = rechargeRequests?.requests.length || 0;
        setPrevRequestCount(currentCount);
    }, [rechargeRequests]);

    useEffect(() => {
        if (open) {
            document.body.classList.add("modal-open");
        } else {
            document.body.classList.remove("modal-open");
        }
    }, [open]);

    return (
        <>
            <div className="drawer drawer-end">
                <input id="notif-drawer" type="checkbox" className="drawer-toggle" onChange={(e) => setOpen(e.target.checked)} />
                <div className="drawer-content">
                    <label htmlFor="notif-drawer" className="drawer-button btn btn-circle btn-ghost hover:bg-base-content/10">
                        {
                            rechargeRequests && rechargeRequests.requests.length > 0 ? (
                                <div className="indicator">
                                    <span className="indicator-item badge badge-error badge-sm">{rechargeRequests.requests.length}</span>
                                    <Notification
                                        className="base-content"
                                        size={ICON_BASE_SIZE}
                                        style={
                                            triggerShake
                                                ? {
                                                    animation: "bell-shake 0.6s ease-in-out",
                                                }
                                                : {}
                                        }
                                    />
                                </div>
                            ) : <Notification size={ICON_BASE_SIZE} className="base-content" />
                        }
                    </label>
                </div>
                <div className="drawer-side">
                    <label
                        htmlFor="notif-drawer"
                        aria-label="close sidebar"
                        className="drawer-overlay"
                        onClick={() => setOpen(false)}
                    ></label>

                    <div className="bg-base-200 text-base-content w-90 md:w-100 h-screen flex flex-col">
                        {/* Sticky Header */}
                        <div className="p-4 shadow-sm">
                            <h3 className="font-semibold">{t('notifications')}</h3>
                        </div>

                        {/* Scrollable List */}
                        <div className="overflow-y-auto scrollbar-thin mx-2 flex-1">
                            <ul className="w-full">
                                {rechargeRequests?.requests.map((request, index) => (
                                    <li key={index}>
                                        <div className="
                                    flex space-x-4 items-center p-3 m-1 
                                    rounded-box hover:bg-base-content/10 
                                    cursor-pointer select-none
                                    "
                                            onClick={() => {
                                                setRequestRecord({
                                                    id: request.requestId,
                                                    code: request.code,
                                                    agentid: request.requestingAgentId,
                                                    agent_tree: request.agentTree,
                                                    parent_agentid: request.parentAgentId,
                                                    currency: request.currency,
                                                    amount: request.amount,
                                                    status: request.status,
                                                    reg_date: request.regDate,
                                                })
                                                setRequestRecordOpened(true)
                                            }}
                                        >

                                            <User size={26} />
                                            <div className="text-xs md:text-sm">
                                                <div className="flex space-x-1">
                                                    <p className="font-semibold">{request.requestingAgentId}</p>
                                                    <p>{t('has_sent_a_recharge_request')}</p>
                                                </div>
                                                <p dir="ltr">
                                                    {
                                                        request.regDate && formatDistanceToNow(
                                                            new Date(request.regDate),
                                                            { addSuffix: true }
                                                        )
                                                    }
                                                </p>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <RequestRecord
                open={requestRecordOpened}
                onClose={() => setRequestRecordOpened(false)}
                requestRecord={requestRecord as ChargingRecordData}
            />

        </>
    )
}