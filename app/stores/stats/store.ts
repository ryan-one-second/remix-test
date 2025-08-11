import { create } from "zustand";
import type { StatsStore } from "./types";
import service from "@app/services";

export const useStatsStore = create<StatsStore>((set) => ({
  // AGENT STATS
  agentDayStats: null,
  agentDayStatsLoading: false,
  getStatAgentDay: async (data) => {
    if (data.begin >= data.end) {
      // Swal.fire({ icon: 'error', title: t('invalid_date'), text: t('invalid_date_message') })
      return;
    }

    let targetAgentId = data.targetAgentId;
    if (targetAgentId === "all") {
      targetAgentId = "";
    }

    set({ agentDayStatsLoading: true });
    try {
      const response = await service.stats.getStatAgentDay({
        ...data,
        targetAgentId,
      });
      set({ agentDayStats: response.data });
    } catch (error) {
      console.error("Error fetching agent day stats:", error);
    } finally {
      set({ agentDayStatsLoading: false });
    }
  },

  // ALL AGENT STATS
  agentDayStatsAll: null,
  agentDayStatsAllLoading: false,
  getStatAgentDayAll: async (data) => {
    if (data.begin >= data.end) {
      // Swal.fire({ icon: 'error', title: t('invalid_date'), text: t('invalid_date_message') })
      return;
    }

    let targetAgentId = data.targetAgentId;
    if (targetAgentId === "all") {
      targetAgentId = "";
    }

    set({ agentDayStatsAllLoading: true });
    try {
      const response = await service.stats.getStatAgentDay({
        ...data,
        targetAgentId,
      });
      set({ agentDayStatsAll: response.data });
    } catch (error) {
      console.error("Error fetching agent day stats all:", error);
    } finally {
      set({ agentDayStatsAllLoading: false });
    }
  },

  // TOP STAT
  topStats: null,
  topStatLoading: false,
  getTopStat: async (data) => {
    set({ topStatLoading: true });
    try {
      const response = await service.stats.getTopStat(data);
      set({ topStats: response.data });
    } catch (error) {
      console.error("Error fetching top stats:", error);
    } finally {
      set({ topStatLoading: false });
    }
  },

  // DAILY TOP DATA
  dailyTopData: null,
  dailyTopDataLoading: false,
  getDailyTopData: async (data) => {
    set({ dailyTopDataLoading: true });
    try {
      const response = await service.stats.getDailyTopData(data);
      set({ dailyTopData: response.data });
    } catch (error) {
      console.error("Error fetching daily top data:", error);
    } finally {
      set({ dailyTopDataLoading: false });
    }
  },

  // USER STATS
  userDayStats: null,
  userDayStatsLoading: false,
  getStatUserDay: async (data) => {
    let targetAgentId = data.targetAgentId;
    if (targetAgentId === "all") {
      targetAgentId = "";
    }

    set({ userDayStatsLoading: true });
    try {
      const response = await service.stats.getStatUserDay({
        ...data,
        targetAgentId,
      });
      set({ userDayStats: response.data });
    } catch (error) {
      console.error("Error fetching user day stats:", error);
    } finally {
      set({ userDayStatsLoading: false });
    }
  },

  betHistorySummary: null,
  betHistorySummaryLoading: false,
  getBetHistorySummary: async (data) => {
    set({ betHistorySummaryLoading: true });
    try {
      let targetAgentId = data.targetAgentId;
      let currency = data.currency;
      let gametype = data.gametype;
      let status = data.status;

      if (targetAgentId === "all") {
        targetAgentId = "";
      }
      if (currency === "all") {
        currency = "";
      }
      if (gametype === "all") {
        gametype = "";
      }
      if (status === "all") {
        status = "";
      }

      const response = await service.stats.getBetHistorySummary({
        ...data,
        targetAgentId,
        currency,
        gametype,
        status,
      });
      set({ betHistorySummary: response.data });
    } catch (error) {
      console.error("Error fetching bet history summary", error);
    } finally {
      set({ betHistorySummaryLoading: false });
    }
  },

  betHistory: null,
  betHistoryLoading: false,
  getBetHistory: async (data) => {
    set({ betHistoryLoading: true });
    try {

      let targetAgentId = data.targetAgentId;
      let currency = data.currency;
      let gametype = data.gametype;
      let status = data.status;

      if (targetAgentId === "all") {
        targetAgentId = "";
      }
      if (currency === "all") {
        currency = "";
      }
      if (gametype === "all") {
        gametype = "";
      }
      if (status === "all") {
        status = "";
      }
      const response = await service.stats.getBetHistory({
        ...data,
        targetAgentId,
        currency,
        gametype,
        status,
      });
      set({ betHistory: response.data });
    } catch (error) {
      console.error("Error fetching bet history", error);
    } finally {
      set({ betHistoryLoading: false });
    }
  },

  // BET HISTORY DETAIL
  betHistoryDetail: null,
  betHistoryDetailLoading: false,
  getBetHistoryDetail: async (data) => {
    set({ betHistoryDetailLoading: true });
    try {
      const response = await service.stats.getBetHistoryDetail(data);
      set({ betHistoryDetail: response.data });
    } catch (error) {
      console.error("Error fetching bet history detail", error);
    } finally {
      set({ betHistoryDetailLoading: false });
    }
  }
}));
