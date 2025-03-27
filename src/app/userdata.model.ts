export class RequestLoginData {
    public constructor(private _email: string, private _password: string) { }
}

export class ResponseData {
    statusCode: number;
    body: string;

    public constructor(statusCode: number, body: string) {
        this.statusCode = statusCode;
        this.body = body;
    }
}