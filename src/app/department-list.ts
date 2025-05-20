export interface DepartmentListData {
	name: string;
}

export class DepartmentDataResponse {
	public statusCode: number;
	public body: DepartmentListData;

	public constructor(statusCode: number, body: DepartmentListData) {
		this.statusCode = statusCode;
		this.body = body;
	}
}



export class ResponseDepartmentData {
	private _name: string;
	public get name(): string {
		return this._name;
	}
	public set name(value: string) {
		this._name = value;
	}

	public constructor(name: string) {
		this._name = name;
	}
}

export interface UpdateDepartmentList {
	oldName: string;
	newName: string;
}

export class UpdateDepartmentData {
	private oldName: string;
	private newName: string;

	public constructor(oldName: string, newName: string) {
		this.oldName = oldName;
		this.newName = newName;
	}
}
