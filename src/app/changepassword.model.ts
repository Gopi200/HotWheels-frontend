export class ChangePassword {
	private _oldPassword: string;
	private _newPassword: string;

	public constructor(oldPassword: string, newPassword: string) {
		this._oldPassword = oldPassword;
		this._newPassword = newPassword;
	}

	public get oldPassword(): string {
		return this._oldPassword;
	}
	private set oldPassword(value: string) {
		this._oldPassword = value;
	}
	public get newPassword(): string {
		return this._newPassword;
	}
	private set newPassword(value: string) {
		this._newPassword = value;
	}
}

export interface ResponsePasswordInterface {
	message: string;
}
