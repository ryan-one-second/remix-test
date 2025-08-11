import { create } from 'zustand'
import type { TransactionStore } from './types';
import service from '@app/services';
import { ApiStatusCode } from '@app/enums/status-code';

export const useTransactionStore = create<TransactionStore>(
    (set) => ({
        // TRANSACTIONS
        transactions: null,
        transactionsLoading: false,
        getTransactions: async (data) => {
            set({ transactionsLoading: true })
            try {
                let agentid = data.agentid
                if (agentid === 'all') {
                    agentid = '';
                }

                const response = await service.transaction.getTransactions({ ...data, agentid });
                set({ transactions: response.data });
            } catch (error) {
                console.error('Error fetching transactions:', error);
            } finally {
                set({ transactionsLoading: false });
            }
        },

        // BALANCE GIVE LOG
        balanceGiveLog: null,
        balanceGiveLogLoading: false,
        getBalanceGiveLog: async (data) => {
            set({ balanceGiveLogLoading: true })
            try {
                const response = await service.transaction.getBalanceGiveLog(data);
                set({ balanceGiveLog: response.data });
            } catch (error) {
                console.error('Error fetching balance give log:', error);
            } finally {
                set({ balanceGiveLogLoading: false });
            }
        },

        // GIVE BALANCE
        giveBalanceLoading: false,
        giveBalance: async (data) => {
            set({ giveBalanceLoading: true })
            let success = false
            try {
                const response = await service.transaction.giveBalance(data);
                if (response.status === ApiStatusCode.Success) {
                    success = true
                }
            } catch (error) {
                console.error('Error give balance:', error);
            } finally {
                set({ giveBalanceLoading: false });
            }
            return success
        },

        // RECHARGE REQUEST
        rechargeRequests: null,
        rechargeRequestLoading: false,
        approveRechargeRequestLoading: false,
        declineRechargeRequestLoading: false,
        rechargeRequest: async (data) => {
            set({ rechargeRequestLoading: true })
            try {
                await service.transaction.rechargeRequest(data);
            } catch (error) {
                console.error('Error requesting a recharge:', error);
            } finally {
                set({ rechargeRequestLoading: false });
            }
        },
        getRechargeRequest: async () => {
            try {
                const response = await service.transaction.getRechargeRequest();
                set({ rechargeRequests: response.data })
            } catch (error) {
                console.error('Error getting recharge requests:', error);
            }
        },
        approveRechargeRequest: async (data) => {
            set({ approveRechargeRequestLoading: true })
            try {
                const res = await service.transaction.approveRechargeRequest(data);
                return res
            } catch (error) {
                console.error('Error approving a recharge:', error);
                return {
                    status: ApiStatusCode.InternalServerError,
                    message:
                        error instanceof Error ? error.message : String(error),
                };

            } finally {
                set({ approveRechargeRequestLoading: false });
            }
        },
        declineRechargeRequest: async (data) => {
            set({ declineRechargeRequestLoading: true })
            try {
                await service.transaction.declineRechargeRequest(data);
            } catch (error) {
                console.error('Error declining a recharge:', error);
            } finally {
                set({ declineRechargeRequestLoading: false });
            }
        },

        // CHARGING RECORDS
        chargingRecords: null,
        chargingRecordsLoading: false,
        getChargingRecords: async (data) => {
            set({ chargingRecordsLoading: true })
            try {
                let status = data.status
                if (status === 'all' as unknown) {
                    status = '';
                }
                const response = await service.transaction.getChargingRecords({ ...data, status });
                set({ chargingRecords: response.data });
            } catch (error) {
                console.error('Error fetching charging records', error)
            } finally {
                set({ chargingRecordsLoading: false })
            }
        }
    })
);