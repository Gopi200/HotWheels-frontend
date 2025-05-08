export class ChangePassword {
	private oldPassword: string;
	private newPassword: string;

	public constructor(oldPassword: string, newPassword: string) {
		this.oldPassword = oldPassword;
		this.newPassword = newPassword;
	}
}

export interface ResponsePasswordInterface {
	message: string;
}
