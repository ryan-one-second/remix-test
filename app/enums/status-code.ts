export enum ApiStatusCode {
    // 성공
    Success = 0,
    // 인증 실패
    Unauthorized = 1010,
    // 유저를 찾을 수 없음
    UserNotFound = 1020,
    // 유저 잔고 부족
    InsufficientBalance = 1030,
    // 에이전트 잔고 부족
    InsufficientAgentBalance = 1040,
    // 이미 작업중 (아직 남아있는 작업이 있음)
    WorkInProgress = 1050,
    // 잘못된 파라미터
    InvalidParameter = 1060,
    // 잘못된 해쉬
    InvalidHash = 1070,

    // 이미 존재하는 유저 입니다.
    ExistUser = 1080,

    // 입잘할 수 없습니다.
    CanNotOpenTheGame = 1090,

    // 허용되지 않은 벤더입니다.
    NotAllowVendor = 1100,

    // 허용되지 않은 벤더입니다.
    NotAllowGame = 1101,

    // 데이터를 찾을 수 없습니다.
    DataNotFound = 1110,

    // 구현되지 않았습니다.
    NotImplement = 1120,

    // 내부 서버 에러
    InternalServerError = 2000,
    // 심리스 Url이 설정되지 않았습니다.
    SeamlessError = 2010,

    RequiredWhitelist = 3000,

    AgentNotFound = 5020,
    // 찾일수 없는 에이전트

    UsedAgentId = 5021,

    AgentBalanceNotFound = 5030,
    //
    CurrencyError = 6001,
}

export const apiStatusCodeMessage = {
    [ApiStatusCode.Success]: 'Success',
    [ApiStatusCode.Unauthorized]: 'Unathorized',
    [ApiStatusCode.UserNotFound]: 'User Not Found',
    [ApiStatusCode.InsufficientBalance]: 'Insufficient Balance',
    [ApiStatusCode.InsufficientAgentBalance]: 'Insufficient Agent Balance',
    [ApiStatusCode.WorkInProgress]: 'Work In Progress',
    [ApiStatusCode.InvalidParameter]: 'Invalid Parameter',
    [ApiStatusCode.ExistUser]: 'Exist User',
    [ApiStatusCode.CanNotOpenTheGame]: 'Can Not Open The Game',
    [ApiStatusCode.NotAllowVendor]: 'Not Allow Vendor',
    [ApiStatusCode.DataNotFound]: 'Data Not Found',
    [ApiStatusCode.NotImplement]: 'Not Implement',
    [ApiStatusCode.InternalServerError]: 'Internal Server Error',
    [ApiStatusCode.SeamlessError]: 'Seamless Error',
    [ApiStatusCode.AgentNotFound]: 'Agent Not Found',
    [ApiStatusCode.UsedAgentId]: 'Used Agent Id',
} as Record<ApiStatusCode, string>