export class RequestAccountCreation {
    public constructor(
        private email: string,
        private firstname: string,
        private lastname: string,
        private department: string
    ) { }
}

export interface ResponseAccountInterface {
    password: string;
}

export class ResponseAccountData {
    public statusCode: number;
    public body: ResponseAccountInterface;

    public constructor(statusCode: number, body: ResponseAccountInterface) {
        this.statusCode = statusCode;
        this.body = body;
    }
}