import Dropdown from "@app/components/dropdown";
import Tab from "@app/components/tab";
import AgentChip from "@app/components/typography/agent-chip";
import { ICON_ACTION_SIZE, ICON_BASE_SIZE } from "@app/constants/sizes";
import { displayDate } from "@app/utils/date";
import { MoneyRecive, MoneySend, More, ProfileRemove } from "iconsax-reactjs";
import { useTranslation } from "react-i18next";
import DailyOverview from "./daily-overview";
import Table from "@app/components/table";
import { useEffect, useState } from "react";
import { useAgentStore } from "@app/stores/agent/store";
import { useShallow } from "zustand/react/shallow";
import type { AgentList } from "@app/services/agent/types";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import PageTitle from "@app/components/typography/page-title";
import TextInput from "@app/components/data-inputs/text-input";
import Button from "@app/components/button/button";
import SubOffer from "./sub-offer";
import { RMoneyUsageHistory } from "./r-money-usage-history";
import UserDetails from "./user-details";
import ChangePassword from "./change-password";
import CreateAgentForm from "./create-agent-form";
import SendCollectMoney from "./send-collect-money";
import RemoveAgent from "./remove-agent";

interface SendCollect {
  title?: string;
  method: 1 | 0 | -1;
  targetAgentId: string;
}

export default function AgentList() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const [agentIdSearch, setAgentIdSearch] = useState<string>("");
  const [transaction, setTransaction] = useState<SendCollect>({
    title: undefined,
    method: -1,
    targetAgentId: "",
  });
  const [createFormOpened, setCreateFormOpened] = useState<boolean>(false);
  const [removingAgent, setRemovingAgent] = useState<string>("");

  const [partialAgentList, setPartialAgentList] = useState<
    AgentList["operators"]
  >([]);

  const [info, agentList, agentListLoading, infoLoading] = useAgentStore(
    useShallow((state) => [
      state.info,
      state.agentList,
      state.agentListLoading,
      state.infoLoading,
    ])
  );

  function search() {
    if (!agentList) return;

    const searchTerm = agentIdSearch.trim();
    const params = new URLSearchParams();

    if (searchTerm) {
      const filtered = agentList.operators.filter((agent) =>
        agent.agentid.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setPartialAgentList(filtered);  
      params.set("agent", searchTerm);
    } else {
      setPartialAgentList(agentList.operators);
    }

    
    navigate(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`, {
      replace: true,
    });
  }

  useEffect(() => {
    const agentParam = searchParams.get("agent")?.trim() || "";

    if (agentList) {
      if (agentParam) {
        setAgentIdSearch(agentParam);

        const filtered = agentList.operators.filter((agent) =>
          agent.agentid.toLowerCase().includes(agentParam.toLowerCase())
        );

        setPartialAgentList(filtered);
      } else {
        // No search param = show full list
        setPartialAgentList(agentList.operators);
      }
    }
  }, [searchParams, agentList]);

  return (
    <main className="p-8">
      <PageTitle title={t("agent_list")} />

      <div className="flex flex-wrap items-baseline mb-4">
        <div className="flex items-baseline gap-4">
          <TextInput
            label={t("agent_id")}
            placeholder={t("enter_agent_id")}
            value={agentIdSearch}
            onChange={(value) => setAgentIdSearch(value)}
            onEnter={search}
          />

          <Button label={t("search")} onClick={search} />
        </div>
        <div className="flex items-baseline mt-2 sm:mt-0">
          <div className="divider divider-horizontal hidden sm:flex"></div>
          <Button
            color="btn-accent"
            style="btn-outline"
            label={t("create_agent")}
            onClick={() => setCreateFormOpened(true)}
          />
        </div>
      </div>

      <Table
        centerItems
        loading={agentListLoading || infoLoading}
        head={[
          t("agent_id"),
          t("agent_tree"),
          t("registration_date"),
          t("last_login"),
          t("action"),
        ]}
        data={partialAgentList}
        renderCollapseRow={(row) => {
          return (
            <div className="m-4">
              <Tab
                tabs={[
                  {
                    tab: t("daily_overview"),
                    tabContent: () => <DailyOverview agent={row} />,
                  },
                  {
                    tab: t("sub_offer"),
                    tabContent: () => <SubOffer agent={row} />,
                  },
                  {
                    tab: t("rmoney_usage_history"),
                    tabContent: () => <RMoneyUsageHistory agent={row} />,
                  },
                  {
                    tab: t("user_details"),
                    tabContent: () => <UserDetails agent={row} />,
                  },
                  // {
                  //   tab: t("login_history"),
                  //   tabContent: () => <LoginHistory agent={row} />,
                  // },
                  {
                    tab: t("change_password"),
                    tabContent: () => <ChangePassword agent={row} />,
                  },
                ]}
              />
            </div>
          );
        }}
        renderRow={(row) => {
          return (
            <>
              <td>
                <AgentChip agentid={row.agentid} />
              </td>
              <td>{row.operator_tree.replace(/\|/g, " => ")}</td>
              <td>{displayDate(row.reg_date)}</td>
              <td>{displayDate(row.last_date)}</td>
              <td>
                {info?.agentid !== row.agentid && (
                  <Dropdown
                    buttonLabel={
                      <More size={ICON_ACTION_SIZE} className="rotate-90" />
                    }
                    buttonStyle="btn-primary"
                    items={(close) => (
                      <>
                        {/* Send Money */}
                        <li>
                          <button
                            className="gap-2 p-3"
                            onClick={(e) => {
                              e.stopPropagation();
                              setTransaction({
                                title: t("send_money"),
                                method: 1,
                                targetAgentId: row.agentid,
                              });
                              close();
                            }}
                          >
                            <div className="flex items-center justify-center gap-x-2">
                              <MoneySend size={ICON_BASE_SIZE} />
                              <span>{t("send_money")}</span>
                            </div>
                          </button>
                        </li>

                        {/* Collect Money */}
                        <li>
                          <button
                            className="gap-2 p-3"
                            onClick={(e) => {
                              e.stopPropagation();
                              setTransaction({
                                title: t("collect_money"),
                                method: 0,
                                targetAgentId: row.agentid,
                              });
                              close();
                            }}
                          >
                            <div className="flex items-center justify-center gap-x-2">
                              <MoneyRecive size={ICON_BASE_SIZE} />
                              <span>{t("collect_money")}</span>
                            </div>
                          </button>
                        </li>

                        {/* Remove Agent */}
                        <div className="divider h-0 mx-2"></div>
                        <li>
                          <button
                            className="gap-2 p-3"
                            onClick={(e) => {
                              e.stopPropagation();
                              setRemovingAgent(row.agentid);
                              close();
                            }}
                          >
                            <div className="flex items-center justify-center gap-x-2 text-error">
                              <ProfileRemove size={ICON_BASE_SIZE} />
                              <span>{t("remove_agent")}</span>
                            </div>
                          </button>
                        </li>
                      </>
                    )}
                  />
                )}
              </td>
            </>
          );
        }}
      />

      <CreateAgentForm
        open={createFormOpened}
        loading={infoLoading}
        onClose={() => setCreateFormOpened(false)}
        availableCurrency={info?.agentCurrency.map((e) => e.currency) ?? []}
      />

      <SendCollectMoney
        title={`${transaction.title} → ${transaction.targetAgentId}`}
        method={transaction.method}
        targetAgentId={transaction.targetAgentId}
        onClose={() => setTransaction((prev) => ({ ...prev, method: -1 }))}
      />

      <RemoveAgent
        open={!!removingAgent}
        onClose={() => setRemovingAgent("")}
        targetAgentId={removingAgent}
      />
    </main>
  );
}
