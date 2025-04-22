export class RequestLoginData {
	public constructor(
		private email: string,
		private password: string
	) {}
}

export class ResponseData {
	public statusCode: number;
	public body: ResponseInterface;

	public constructor(statusCode: number, body: ResponseInterface) {
		this.statusCode = statusCode;
		this.body = body;
	}
}

export interface ResponseInterface {
	role: string;
}
