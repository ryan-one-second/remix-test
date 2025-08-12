
import Button from "@app/components/button/button";
import MultiCheckbox from "@app/components/checkbox/multi-checkbox";
import InfoToolTip from "@app/components/data-inputs/info-tooltip";
import NumberInput from "@app/components/data-inputs/number-input";
import TextInput from "@app/components/data-inputs/text-input";
import Modal from "@app/components/modal";
import { ApiStatusCode } from "@app/enums/status-code";
import type { CreateAgentParams } from "@app/services/agent/types";
import { useAgentStore } from "@app/stores/agent/store";
import { validatePassword } from "@app/utils/data";
import { Eye, EyeSlash } from "iconsax-reactjs";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { useShallow } from "zustand/react/shallow";

interface Props {
    open: boolean
    loading?: boolean
    onClose: () => void
    availableCurrency: string[]
}

export default function CreateAgentForm(props: Props) {
    const {t} = useTranslation()

    const [createAgentLoading, createAgent] = useAgentStore(useShallow(state => [
        state.createAgentLoading,
        state.createAgent,
    ]))

    const [createAgentInput, setCreateAgentInput] = useState<CreateAgentParams>({
        newAgentId: '',
        password: '',
        nick: '',
        percent_r: 0,
        currencyList: []
    })

    const [showPassword, setShowPassword] = useState<boolean>(false)
    const [passwordPassed, setPasswordPassed] = useState<boolean>(false)

    useEffect(() => {
        if (createAgentInput.password) {
            const error = validatePassword(createAgentInput.password)
            setPasswordPassed(!error)
        } else {
            setPasswordPassed(false)
        }
    }, [createAgentInput.password])

    return (
        <Modal
            title={t('create_agent')}
            open={props.open}
            onClose={props.onClose}
            body={
                <div>
                    <div className="mb-5 space-y-1">
                        <TextInput
                            label={t('agent_id')}
                            placeholder={t('enter_agent_id')}
                            maxLength={20}
                            value={createAgentInput.newAgentId}
                            onChange={value => setCreateAgentInput(prev => ({ ...prev, newAgentId: value }))}
                            trailing={
                                <InfoToolTip
                                    infos={[
                                        t('agent_id_must_be_ascii'),
                                        t('agent_id_must_be_4'),
                                        t('agent_id_must_not_exceed_20'),
                                    ]}
                                />
                            }
                            validator={(val) => {
                                if (val) {
                                    if (!/^[\x20-\x7E]+$/.test(val)) {
                                        return t('agent_id_must_be_ascii')
                                    } else if (val.length < 4) {
                                        return t('agent_id_must_be_4')
                                    } else if (val.length > 20) {
                                        return t('agent_id_must_not_exceed_20')
                                    }
                                }
                                return null
                            }}
                        />
                        <TextInput
                            label={t('nickname')}
                            placeholder={t('enter_nickname')}
                            maxLength={20}
                            value={createAgentInput.nick}
                            onChange={value => setCreateAgentInput(prev => ({ ...prev, nick: value }))}
                            trailing={
                                <InfoToolTip
                                    infos={[
                                        t('nickname_must_be_4'),
                                        t('nickname_must_not_exceed_20'),
                                    ]}
                                />
                            }
                            validator={(val) => {
                                if (val) {
                                    if (val.length < 4) {
                                        return t('nickname_must_be_4')
                                    } else if (val.length > 20) {
                                        return t('nickname_must_not_exceed_20')
                                    }
                                }
                                return null
                            }}
                        />

                        <TextInput
                            label={t('password')}
                            type={showPassword ? 'text' : 'password'}
                            placeholder={t('enter_password')}
                            value={createAgentInput.password}
                            onChange={value => setCreateAgentInput(prev => ({ ...prev, password: value }))}
                            trailing={
                                <div className="flex items-center space-x-2 mr-1">
                                    <button className="btn btn-sm btn-ghost btn-circle" onClick={() => setShowPassword(prev => !prev)}>
                                        {showPassword ? <EyeSlash /> : <Eye />}
                                    </button>
                                    <InfoToolTip
                                        infos={[
                                            t('password_must_be_ascii'),
                                            t('password_must_be_5'),
                                            t('password_must_contain_uppercase'),
                                            t('password_must_contain_number'),
                                            t('password_must_contain_special'),
                                        ]}
                                    />
                                </div>
                            }
                            validator={(val) => {
                                if (val) {
                                    const error = validatePassword(val)
                                    return error ? t(error) : null
                                }
                                return null
                            }}
                        />

                        <NumberInput
                            label={t('percent')}
                            maxDigits={2}
                            placeholder={t('enter_rate')}
                            value={createAgentInput.percent_r}
                            onChange={value => setCreateAgentInput(prev => ({ ...prev, percent_r: value ?? 0 }))}
                        />

                        <MultiCheckbox
                            label={t('currency')}
                            options={props.availableCurrency}
                            onChange={value => setCreateAgentInput(prev => ({ ...prev, currencyList: value }))}
                        />
                    </div>

                    <Button
                        fullWidth
                        loading={createAgentLoading}
                        disabled={
                            (!/^[\x20-\x7E]+$/.test(createAgentInput.newAgentId)) ||
                            createAgentInput.newAgentId.length < 4 ||
                            createAgentInput.newAgentId.length > 20 ||
                            createAgentInput.nick.length < 4 ||
                            createAgentInput.nick.length > 20 ||
                            createAgentInput.currencyList.length === 0 ||
                            !createAgentInput.password ||
                            !passwordPassed
                        }
                        label={t('submit')}
                        onClick={async () => {
                            const response = await createAgent(createAgentInput);

                            if (response.status === ApiStatusCode.Success) {
                                toast.success(t('agent_create_success'));
                                location.reload();
                            } else {
                                toast.error(t("agent_create_failed"));
                            }
                            props.onClose()
                        }}
                    />
                    {
                        props.loading && (
                            <div className="absolute inset-0 z-10 flex items-center justify-center bg-base-100/80">
                                <span className="loading loading-spinner loading-xl text-primary" />
                            </div>
                        )
                    }
                </div>
            }
        />
    )
}