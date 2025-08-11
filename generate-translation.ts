import { google } from 'googleapis';
import fs from 'fs';

// 스프레드시트 ID
const spreadsheetId = '1c1Sf2Go7XOAUCATzICwV_gbfbr6FaHdzxKvWDdTMqE0'; // replace id with your spreadsheet id

// Google Sheets API를 초기화합니다.
const sheets = google.sheets('v4');
const auth = new google.auth.GoogleAuth({
    credentials: {
        type: 'service_account',
        project_id: 'spreadsheet-401610',
        private_key_id: 'e581601042d6059f4a219a5fb476d5f5f9d35bbf',
        private_key:
            '-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC+8MY/xBFM1f/A\neLGBVAO/YjB7F+d82dSnpOXJe4rPKk3dJ43rRWWS4nbQRGCdHDkCHtJY0tIrEP0k\nsqp+EJsZPneH+KSr301TUtGb8H1zhysD/9fVVI1A63JF7nv6q+YFSZ5B7JPDVTxx\nfC8YsMbFC8o/NpmoS2UfKkdlkAuMIAQOfCh9JczNlzJ6AVeLpZjU369aLmlk1oSZ\nLdjZlLLHviSYDKREjlXWUFiA4aq/Xm/XuEFQ2ZD+S3bXzLBQ76++ZFOX6Cg8y7J7\n0lJglqqvbIU932hSJIqqy8dUI57pgX37WELlLBwoYqecGj/3oJPUMweXmZ3TDA3u\nknRg/eJ3AgMBAAECggEADBhlfpGVhPgDaPZcTDR9vkhiiNGlVNfZrDr6YW6FhwUH\nhKxmRZKSUiEtZJkIQ7uPcu5v5beJH7hGSOZWfYDgylMWMFNUXxzYoaAb7hRoZgKY\ne3rf+cAO6J9hkEOAsArmmcwljciGPbfvCcNTmm1MUhwilimHx0zrXXOIrUrYKGqc\neE4KbaV3Veijy8RecUArBh2Gm6DyOxnqqy14YbpQ9B8VbMxm8R5xStzR6fE3Bk14\n//KGXyNLN38UM77/NiPSNLNedYt011Lzqq9p1ZcEkhLK9JnUPhneUOFklQ/TlfaK\n/3D8151MH9SfXZu8yuAkcER/dQodGw10vJN/qE60bQKBgQD/vQYnQslO7KNwiLs5\n3MNX5F/RJUkKtPXkmMbfNdvFeACqhxATkQTcpq/B8HG6yZBcIslfyzQtq0R02RgG\nC6bD8PJfJCTZeFjOIuNazBI0rSdSwllCCxbEvIidfXGWIYuR1LO4W1BdTf+u0yKw\nPXX/eEFqFdXm9/IAoAtH2u0URQKBgQC/IsfB6vmNXT0Ifgsuwb8OonXFp5ap8hCt\nAcf4PWio1kJEs/n15DKILrnqSdLRfzGNzq0wSdJCAfOCc+rm0RN/lH5PCuhgBCFP\nex8YUuJ9R5bugQaDhL4D60I9or+vEoFJW5UjbeKLcqbaL2qKepA+rpP+qC1WJ97G\nTFMNlIDtiwKBgAchGuHPT9Neb3P8q9OCHwP9PtqSwoWE4/H6fFjOpJDNtp8KYt1Y\nxpzsHKw4asM9SUP4SEreXFcFlkP3pV7NxlliBy+1zz0syLT+bf4jAELtrNH2zwwz\nSPA1HU3eqGL6Dm0DU/tIuGXRfdY+1pG5NOfpT1GIyEzHDr0LuSTIqqFNAoGAC/jY\nvEvEj9c8QHDssGQQXJFOgS/rHv/7jWqkJOdry8+H3RfM21sM0zziBkvTea3W48QD\nUxf8pIfMweoS15xW9VHOy5KqVYFMuNbEbtiaOTCnwo6wYsKIyGQPBR9RlFy7XmXv\nJIX4f7WRv+7iZIQiztpOiM/t7wyWRqN3PE2F+dsCgYEAzRyv7LLwm02kDCS30EbO\nrY1pj2VlUpBwA33YeV3M3iQosNUCYrT+QkeDUXdl/X7niCjty/eh3hmpyjZwVRz7\nMPR+czwXn1qf9VI4CzuVxttghDE7PoQWu8DOWfAXsJ73/zafpgw7Z8smCJwcp1YZ\nqSXdYJc4DBWfP+QArjffV+c=\n-----END PRIVATE KEY-----\n',
        client_email: 'spreadsheet@spreadsheet-401610.iam.gserviceaccount.com',
        client_id: '111434130717324145517',
        auth_uri: 'https://accounts.google.com/o/oauth2/auth',
        token_uri: 'https://oauth2.googleapis.com/token',
        auth_provider_x509_cert_url: 'https://www.googleapis.com/oauth2/v1/certs',
        client_x509_cert_url:
            'https://www.googleapis.com/robot/v1/metadata/x509/spreadsheet%40spreadsheet-401610.iam.gserviceaccount.com',
        universe_domain: 'googleapis.com',
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
} as any);

async function getSheetInfo() {
    const authClient = await auth.getClient();

    try {
        const response = await sheets.spreadsheets.values.get({
            auth: authClient,
            spreadsheetId,
            range: 'Translations!A1:Z99999999',
        } as any);

        const values = response?.data?.values;

        if (!values || values.length === 0) throw new Error('No data found.');

        const saveKo: Record<string, string> = {};
        const saveEn: Record<string, string> = {};
        const saveCn: Record<string, string> = {};
        const saveJp: Record<string, string> = {};
        const saveVn: Record<string, string> = {};
        const saveTh: Record<string, string> = {};
        const saveId: Record<string, string> = {};
        const saveIn: Record<string, string> = {};
        const savePk: Record<string, string> = {};
        const savePt: Record<string, string> = {};

        for (const value of values) {
            const [base, ko, en, cn, jp, vn, th, id, ind, pk, pt] = value;
            const key = base?.trim();

            // Skip if the key already exists
            if (!saveKo.hasOwnProperty(key) && !!ko) saveKo[key] = ko?.trim();
            if (!saveEn.hasOwnProperty(key) && !!en) saveEn[key] = en?.trim();
            if (!saveCn.hasOwnProperty(key) && !!cn) saveCn[key] = cn?.trim();
            if (!saveJp.hasOwnProperty(key) && !!jp) saveJp[key] = jp?.trim();
            if (!saveVn.hasOwnProperty(key) && !!vn) saveVn[key] = vn?.trim();
            if (!saveTh.hasOwnProperty(key) && !!th) saveTh[key] = th?.trim();
            if (!saveId.hasOwnProperty(key) && !!id) saveId[key] = id?.trim();
            if (!saveIn.hasOwnProperty(key) && !!ind) saveIn[key] = ind?.trim();
            if (!savePk.hasOwnProperty(key) && !!pk) savePk[key] = pk?.trim();
            if (!savePt.hasOwnProperty(key) && !!pt) savePt[key] = pt?.trim();
        }

        const files = [
            {
                name: './public/locales/ko/translation.json',
                data: saveKo,
            },
            {
                name: './public/locales/en/translation.json',
                data: saveEn,
            },
            {
                name: './public/locales/cn/translation.json',
                data: saveCn,
            },
            {
                name: './public/locales/jp/translation.json',
                data: saveJp,
            },
            {
                name: './public/locales/vn/translation.json',
                data: saveVn,
            },
            {
                name: './public/locales/th/translation.json',
                data: saveTh,
            },
            {
                name: './public/locales/id/translation.json',
                data: saveId,
            },
            {
                name: './public/locales/in/translation.json',
                data: saveIn,
            },
            {
                name: './public/locales/pk/translation.json',
                data: savePk,
            },
            {
                name: './public/locales/pt/translation.json',
                data: savePt,
            },
        ];

        for (const file of files) {
            fs.appendFile(file.name, '', (err: NodeJS.ErrnoException | null) => {
                if (err) throw err;
            });

            fs.writeFile(file.name, JSON.stringify(file.data), (err: NodeJS.ErrnoException | null) => {
                if (err) throw err;

                console.log(`${file.name} - Saved!`);
            });
        }
    } catch (err) {
        console.error('Error retrieving sheet information: ', err);
    }
}

// 함수 호출
getSheetInfo();
