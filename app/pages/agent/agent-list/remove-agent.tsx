
import Button from "@app/components/button/button"
import Modal from "@app/components/modal"
import { useAgentStore } from "@app/stores/agent/store"
import toast from "react-hot-toast"
import { useTranslation } from "react-i18next"
import { useShallow } from "zustand/react/shallow"

interface Props {
    open: boolean
    onClose: () => void
    targetAgentId: string
}

export default function RemoveAgent(props: Props) {
    const {t} = useTranslation()

    const [removeAgentLoading, removeAgent, removeSubordinate] = useAgentStore(useShallow(state => [
        state.removeAgentLoading,
        state.removeAgent,
        state.removeSubordinate,
    ]))

    return (
        <Modal
            open={props.open}
            onClose={props.onClose}
            title={t('remove_agent')}
            body={
                <div>
                    <p className="mb-5">{t('remove_agent_confirmation')}</p>

                    <div className="flex gap-5">
                        <div className="w-full">
                            <Button
                                fullWidth
                                color=''
                                label={t('cancel')}
                                onClick={props.onClose}
                            />
                        </div>

                        <div className="w-full">
                            <Button
                                fullWidth
                                color="btn-error"
                                label={t('yes_remove')}
                                loading={removeAgentLoading}
                                onClick={async () => {
                                    await removeAgent({ targetAgentId: props.targetAgentId })
                                    removeSubordinate(props.targetAgentId)
                                    toast.success(t('agent_remove_success'))
                                    props.onClose()
                                }}
                            />
                        </div>
                    </div>
                </div>
            }
        />
    )
}