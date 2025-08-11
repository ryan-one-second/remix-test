import axios, { Axios } from 'axios';
import { formatApiResult } from '@app/utils/response'; // adjust path
import type { ApiResponse, IServicePostParams } from '@app/services/types';
import { AuthService } from './auth/service';
import { GameService } from './game/service';
import { AgentService } from './agent/service';
import { TransactionService } from './transaction/service';
import { StatsService } from './stats/service';


class Service {
    private client: Axios;
    private sessionToken: string | null = null;
    public auth: AuthService;
    public agent: AgentService;
    public game: GameService;
    public transaction: TransactionService;
    public stats: StatsService;

    constructor() {
        const instance = axios.create({
            baseURL: import.meta.env.VITE_MAIN_API_URL,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        instance.interceptors.request.use(
            async config => {
                if (this.sessionToken) {
                    config.headers.Authorization = `Bearer ${this.sessionToken}`;
                }
                return config;
            },
            async error => Promise.reject(error)
        );

        instance.interceptors.response.use(
            async response => {
                if (response.data?.status !== undefined) {
                    response.data = formatApiResult(response.data);
                }
                return response;
            },
            async error => error
        );

        this.client = instance;

        this.auth = new AuthService(instance);
        this.agent = new AgentService(instance);
        this.game = new GameService(instance);
        this.transaction = new TransactionService(instance);
        this.stats = new StatsService(instance);
    }

    public setSessionToken(token: string | null) {
        this.sessionToken = token;
    }

    public async post<T = unknown>({ url, data = {}, config = {} }: IServicePostParams) {
        const response = await this.client.post<ApiResponse<T>>(url, data, config);
        return response.data;
    }
}

const service = new Service();

export default service;
