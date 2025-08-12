// import Button from "@lib/components/button/button";
// import InfoToolTip from "@lib/components/data-inputs/info-tooltip";
// import TextInput from "@lib/components/data-inputs/text-input";
// import { ICON_BASE_SIZE } from "@lib/constants/sizes";
// import {
//   AgentBasicInfo,
//   UpdatePasswordParams,
// } from "@lib/services/agent/types";
// import { useAgentStore } from "@lib/stores/agent/store";
// import { validatePassword } from "@lib/utils/data";
import Button from "@app/components/button/button";
import InfoToolTip from "@app/components/data-inputs/info-tooltip";
import TextInput from "@app/components/data-inputs/text-input";
import type { AgentBasicInfo } from "@app/services/agent/types";
import { useAgentStore } from "@app/stores/agent/store";
import { validatePassword } from "@app/utils/data";
import { Eye, EyeSlash, InfoCircle } from "iconsax-reactjs";
// import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { useShallow } from "zustand/react/shallow";

interface Props {
  agent: AgentBasicInfo;
}

export default function ChangePassword(props: Props) {
  const { t } = useTranslation();

  const [updatePasswordLoading, updatePassword] = useAgentStore(
    useShallow((state) => [state.updatePasswordLoading, state.updatePassword])
  );

  const [showNewPassword, setShowNewPassword] = useState<boolean>(false);
  const [showCurrentPassword, setShowCurrentPassword] =
    useState<boolean>(false);

  const [input, setInput] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  const [passwordPassed, setPasswordPassed] = useState<boolean>(false);

  useEffect(() => {
    if (input.newPassword) {
      const error = validatePassword(input.newPassword);
      setPasswordPassed(!error);
    } else {
      setPasswordPassed(false);
    }
  }, [input.newPassword]);

  return (
    <div className="flex flex-col space-y-4">
      <TextInput
        type={showNewPassword ? "text" : "password"}
        placeholder={t("new_password")}
        value={input.newPassword}
        onChange={(value) =>
          setInput((prev) => ({ ...prev, newPassword: value }))
        }
        trailing={
          <div className="flex justify-center items-center space-x-2 mr-2">
            <button
              className="btn btn-sm btn-ghost btn-circle"
              onClick={() => setShowNewPassword((prev) => !prev)}
            >
              {showNewPassword ? <EyeSlash /> : <Eye />}
            </button>
            <InfoToolTip
              infos={[
                t("password_must_be_ascii"),
                t("password_must_be_5"),
                t("password_must_contain_uppercase"),
                t("password_must_contain_number"),
                t("password_must_contain_special"),
              ]}
            />
          </div>
        }
        validator={(val) => {
          if (val) {
            const error = validatePassword(val);
            return error ? t(error) : null;
          }
          return null;
        }}
      />

      <TextInput
        type={showCurrentPassword ? "text" : "password"}
        placeholder={t("confirm_new_password")}
        value={input.confirmPassword}
        onChange={(value) =>
          setInput((prev) => ({ ...prev, confirmPassword: value }))
        }
        trailing={
          <button
            className="btn btn-sm btn-ghost btn-circle"
            onClick={() => setShowCurrentPassword((prev) => !prev)}
          >
            {showCurrentPassword ? <EyeSlash /> : <Eye />}
          </button>
        }
        validator={(val) => {
          if (val && val !== input.newPassword) {
            return t("password_not_match");
          }
          return null;
        }}
      />

      <Button
        label={t("change_password")}
        disabled={
          input.newPassword !== input.confirmPassword || !passwordPassed
        }
        loading={updatePasswordLoading}
        onClick={async () => {
          const val = await updatePassword({
            agentId: props.agent.agentid,
            password: input.newPassword,
          });
          if (val) {
            toast.success(t("password_change_success"));
            setInput({ newPassword: "", confirmPassword: "" });
          } else {
            toast.error(t("password_change_failed"));
          }
        }}
      />
    </div>
  );
}
