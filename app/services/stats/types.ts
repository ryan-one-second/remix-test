export interface StatAgentDayParams {
  targetAgentId: string;
  begin: number;
  end: number;
  page?: number;
  pageSize?: number;
}

export interface AgentStat {
  agentid: string;
  currency: string;
  day: number;
  maxStartR: number | null;
  maxEndR: number | null;
  totalAmountR: string | null;
  totalBetUser: string | null;
  totalBetMoney: string | null;
  totalBetCount: string | null;
  totalWinMoney: string | null;
  totalWinCount: string | null;
  totalCancelMoney: string | null;
  totalCancelCount: string | null;
}

export interface StatAgentDay {
  operatorStat: AgentStat[];
  maxCount: number;
}

export interface TopStatParams {
  begin: number;
  end: number;
}

export interface BetStat {
  userid: string;
  agentid: string;
  totalBet: string | null;
  totalBetCount: string | null;
}

export interface WinStat {
  userid: string;
  agentid: string;
  totalWin: string | null;
  totalWinCount: string | null;
}

export interface BetWinStat {
  userid: string;
  agentid: string;
  totalBet: string | null;
  totalWin: string | null;
  totalBetCount: string | null;
  totalWinCount: string | null;
  totalDifference: unknown;
}

export interface TopStat {
  betStat: BetStat[];
  winStat: WinStat[];
  betwinStat: BetWinStat[];
  agentTree: string;
  agentid: string;
}

export interface DailyTopDataParams {
  begin: number;
  end: number;
}

export interface StatVendorDay {
  id: number;
  day: number;
  timestamp: number;
  agentid: string;
  agent_tree: string;
  currency: string;
  vendorcode: string;
  brandcode: string;
  gametype: string;
  amount_money: number;
  bet_money: number;
  bet_count: number;
  win_money: number;
  win_count: number;
  cancel_money: number;
  cancel_count: number;
  updated_at: string;
}

export interface StatGameDay {
  id: number;
  day: number;
  timestamp: number;
  agentid: string;
  agent_tree: string;
  currency: string;
  brandcode: string;
  gamecode: string;
  gametype: string;
  amount_money: number;
  bet_money: number;
  bet_count: number;
  win_money: number;
  win_count: number;
  cancel_money: number;
  cancel_count: number;
  updated_at: string;
}

export interface DailyTopData {
  liveBrand: StatVendorDay[];
  slotBrand: StatVendorDay[];
  liveBest: StatGameDay[];
  slotBest: StatGameDay[];
}

export interface StatUserDayParams {
  targetAgentId: string;
  userId: string;
  begin: number;
  end: number;
  page: number;
  pageSize: number;
}

export interface UserStats {
  agentid: string;
  currency: string;
  day: number;
  userid: string;
  totalAmountMoney: string | null;
  totalBetMoney: string | null;
  totalBetCount: string | null;
  totalWinMoney: string | null;
  totalWinCount: string | null;
  totalCancelMoney: string | null;
  totalCancelCount: string | null;
  totalMaxWinMoney: string | null;
}

export interface StatUserDay {
  userStats: UserStats[];
  maxCount: number;
}

export interface BetHistorySummaryParams {
  begin: string; // "2025-07-01T00:00:00.000Z";
  currency: string; // "KRW";
  end: string; // "2025-08-01T23:59:59.999Z";
  gametype: string; // "";
  status: string; // "";
  targetAgentId: string; // "testtg";
  userId: string; // "";
}

export interface BetHistorySummaryData {
  totalBet: number | null;
  totalWin: number | null;
  totalCancel: number | null;
}

export interface BetHistoryParams {
  begin: string;
  currency: string;
  end: string;
  gametype: string;
  page: number;
  pageSize: number;
  status: string;
  targetAgentId: string;
  userId: string;
}

export interface BetHistory {
  bets: BetHistoryData[];
  maxCount: number;
}

export interface BetHistoryData {
  orderid: string; // "e420126c-ea8b-4f11-b1c8-44fc923cdbc4";
  vendor_orderid: string; //  "idnp-tg-is_2700-agmtestkrw-1940964355675476365";
  agentid: string; //  "testtg";
  userid: string; //  "testkrw";
  username: string; //  "agmtestkrw";
  agent_tree: string; //  "testtg";
  topline: string; //  "topgaming";
  currency: string; //  "KRW";
  gametype: string; // "SLOT";
  subtype: string | null; //  null;
  gamename: string; //  "Cash Gold";
  vendorcode: string; //  "idnp-tg";
  brandcode: string; //  "idnplay";
  gamecode: string; //  "is_2700";
  roundid: string; //  "agmtestkrw-1940964355675476365";
  version: number; // 0;
  amount: number; // -400;
  amount_bet: number; // 400;
  amount_win: number; // 0;
  amount_cancel: number; // 0;
  amount_orgwin: number; // 0;
  amount_r: number; // 0;
  after_r: number; // 0;
  percent_r: number; // 1;
  before_balance: number; // 0;
  after_balance: number; // 498550;
  status: string; // "BET";
  errorcode: string; // null;
  bet_time: string; // "2025-07-04T03:43:52.804Z";
  settle_time: string; // null;
  update_time: string; // "2025-07-04T03:43:52.814Z";
  detail_time: string; // null;
  bets: string; //  null;
  game_result: string; //  null;
  content: string; //  null;
  view_url: string; //  null;
  userId: string; //  "testkrw";
  amountBet: number // 400;
  amountWin: number // 0;
  beforeBalance: number // 498150;
  afterBalance: number // 498550;
}

export interface BetHistoryDetailParams {
  historyId: string
}

export interface BetHistoryDetail {
  detailUrl: string
}