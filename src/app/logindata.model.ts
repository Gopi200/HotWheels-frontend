export class RequestLoginData {
    public constructor(
        private email: string,
        private password: string
    ) { }
}

export class ResponseLoginData {
    public statusCode: number;
    public body: ResponseLoginInterface;

    public constructor(statusCode: number, body: ResponseLoginInterface) {
        this.statusCode = statusCode;
        this.body = body;
    }
}

export interface ResponseLoginInterface {
    role: string;
}