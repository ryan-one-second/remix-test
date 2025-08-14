import { Eye, EyeSlash, Warning2 } from 'iconsax-reactjs';
import { useState } from 'react';
import { Form, useActionData, useNavigation } from 'react-router';
import LanguageSwitcher from '@app/components/topnav/language-select';
import { ICON_ACTION_SIZE } from '@app/constants/sizes';
import { useTranslation } from 'react-i18next';


export default function LoginPage() {
    const actionData = useActionData<{ error?: string }>();
    const navigation = useNavigation();

    const [showPassword, setShowPassword] = useState(false);
    const loginLoading = navigation.state === 'submitting';

    const { t } = useTranslation()

    return (
        <main className="min-h-screen flex items-center justify-center bg-base-200">
            <div className="md:flex rounded-box justify-center">
                <img
                    src='/os-logo.jpg'
                    alt="logo"
                    width={450}
                    height={450}
                    className="object-contain hidden md:block"
                />

                <div className="max-w-[450px] bg-base-100 flex flex-col items-center justify-center p-8">
                    <div className="flex justify-between items-center w-full mb-3 max-w-md">
                        <h2 className="font-semibold">{t('sign_in')}</h2>
                        <LanguageSwitcher />
                    </div>

                    <Form method="post" className="space-y-1 w-full max-w-md">
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">{t('agent_id')}</legend>
                            <input
                                type="text"
                                name="agentId"
                                id="agentId"
                                placeholder={t('enter_your_agent_id')}
                                className="input w-full"
                                required
                            />
                        </fieldset>

                        <fieldset className="fieldset mt-4">
                            <legend className="fieldset-legend">{t('password')}</legend>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    id="password"
                                    placeholder={t('enter_your_password')}
                                    className="input w-full pr-14 z-10 bg-transparent"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-base-content hover:bg-base-content/10 p-1 rounded-full"
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? (
                                        <EyeSlash size={ICON_ACTION_SIZE} />
                                    ) : (
                                        <Eye size={ICON_ACTION_SIZE} />
                                    )}
                                </button>
                            </div>
                        </fieldset>

                        <div className="mt-6">
                            <button name='signInBtn' type="submit" className="btn btn-primary btn-block">
                                {loginLoading ? (
                                    <span className="loading loading-spinner" />
                                ) : (
                                    t('sign_in')
                                )}
                            </button>
                        </div>

                        {actionData?.error && (
                            <div className="flex items-center space-x-2 mt-4 text-error">
                                <Warning2 className="h-5 w-5" />
                                <p className="text-sm">{t('incorrect_credentials')}</p>
                            </div>
                        )}
                    </Form>
                </div>
            </div>
        </main>
    );
}
