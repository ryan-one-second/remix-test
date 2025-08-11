import { create } from 'zustand'
import type { AgentStore } from './types';
import service from '@app/services';
import { sortCurrencyData } from '@app/utils/currency';
import { ApiStatusCode } from '@app/enums/status-code';


export const useAgentStore = create<AgentStore>(
  (set) => ({
    // INFO
    info: null,
    infoLoading: false,
    getInfo: async () => {
      set({ infoLoading: true })
      try {
        const response = await service.agent.getInfo({})
        console.log(response)
        const sorted = sortCurrencyData(response.data)
        set({ info: sorted })
      } catch (error) {
        console.error('Error fetching agent info data:', error);
      } finally {
        set({ infoLoading: false });
      }
    },
    updateInfo: async (data) => {
      set({ infoLoading: true })
      try {
        const response = await service.agent.updateInfo(data)
        set((state) => {
          if (!state.info) return {};
          return {
            info: {
              ...state.info,
              ...(data.nick !== undefined && { nick: data.nick }),
              ...(data.wallet_mode !== undefined && { walletMode: data.wallet_mode }),
              ...(data.callback_url !== undefined && { callbackUrl: data.callback_url }),
              ...(response.data?.new_api_token !== undefined && { apiToken: response.data.new_api_token }),
            }
          }
        })
      } catch (error) {
        console.error('Error updating agent info data:', error);
      } finally {
        set({ infoLoading: false });
      }
    },
    updateCurrentBalance: (currency: string, delta: number) => {
      set((state) => {
        if (!state.info) return {};

        const updatedCurrency = state.info.agentCurrency.map(c =>
          c.currency === currency
            ? { ...c, balance: c.balance + delta }
            : c
        );
        return {
          info: {
            ...state.info,
            agentCurrency: updatedCurrency,
          }
        };
      })
    },

    // SUBORDINATE INFO
    subordinateInfoMap: {},
    subordinateInfoLoading: false,
    getSubordinateInfo: async (targetAgentId) => {
      set({ subordinateInfoLoading: true })
      try {
        const response = await service.agent.getInfo({ targetAgentId })
        const sorted = sortCurrencyData(response.data)
        set((state) => ({
          subordinateInfoMap: {
            ...state.subordinateInfoMap,
            [targetAgentId]: sorted,
          }
        }));
      } catch (error) {
        console.error('Error fetching agent subordinate info data:', error);
      } finally {
        set({ subordinateInfoLoading: false });
      }
    },
    updateSubordinateBalance: (agentId: string, currency: string, delta: number) => {
      set((state) => {
        const info = state.subordinateInfoMap[agentId];
        if (!info) return {};

        const updatedCurrency = info.agentCurrency.map(c =>
          c.currency === currency
            ? { ...c, balance: c.balance + delta }
            : c
        );

        return {
          subordinateInfoMap: {
            ...state.subordinateInfoMap,
            [agentId]: {
              ...info,
              agentCurrency: updatedCurrency,
            }
          }
        };
      })
    },
    removeSubordinate: (targetAgentId: string) => {
      set((state) => {
        if (!state.agentList) return {};
        const newOperators = state.agentList?.operators.filter(e => e.agentid !== targetAgentId)
        return {
          agentList: {
            ...state.agentList,
            operators: newOperators
          }
        }
      })

      set((state) => {
        const { [targetAgentId]: _, ...rest } = state.subordinateInfoMap;
        return {
          subordinateInfoMap: rest,
        };
      });
    },

    // AGENT LIST
    agentList: null,
    agentListLoading: false,
    getAgentList: async () => {
      set({ agentListLoading: true })
      try {
        const response = await service.agent.getAgentList()
        response.data?.operators.sort((a, b) => a.operator_tree.localeCompare(b.operator_tree))
        set({ agentList: response.data })
      } catch (error) {
        console.error('Error fetching agent list data:', error);
      } finally {
        set({ agentListLoading: false });
      }
    },


    // USERS
    users: null,
    usersLoading: false,
    getUsers: async (data) => {
      set({ usersLoading: true })
      try {
        let targetAgentId = data.targetAgentId
        if (targetAgentId === 'all') {
          targetAgentId = '';
        }

        let currency = data.currency
        if (currency === 'all') {
          currency = '';
        }

        const response = await service.agent.getUsers({ ...data, targetAgentId, currency })
        set({ users: response.data })
      } catch (error) {
        console.error('Error fetching users data:', error);
      } finally {
        set({ usersLoading: false });
      }
    },

    //UPDATE PASSWORD
    updatePasswordLoading: false,
    updatePassword: async (data) => {
      set({ updatePasswordLoading: true })
      let success = false
      try {
        const response = await service.agent.updatePassword(data)
        if (response.status === ApiStatusCode.Success) {
          success = true
        }
      } catch (error) {
        console.error('Error updating password:', error);
      } finally {
        set({ updatePasswordLoading: false });
      }
      return success
    },

    // CREATE AGENT
    createAgentLoading: false,
    createAgent: async (data) => {
      set({ createAgentLoading: true });
      try {
        const response = await service.agent.createAgent(data);
        return response;
      } catch (error) {
        console.error('Error creating agent:', error);
        return {
          status: ApiStatusCode.InternalServerError,
          message: 'agent_create_failed',
        };
      } finally {
        set({ createAgentLoading: false });
      }
    },

    // REMOVE AGENT
    removeAgentLoading: false,
    removeAgent: async (data) => {
      set({ removeAgentLoading: true })
      try {
        await service.agent.removeAgent(data)
      } catch (error) {
        console.error('Error removing agent:', error);
      } finally {
        set({ removeAgentLoading: false });
      }
    },

    // RESET INFO STATES
    resetAgentInfo: () => set({
      info: null,
      agentList: null,
      subordinateInfoMap: {},
    }),
  })
);