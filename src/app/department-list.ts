export interface DepartmentListData {
	name: string;
}

export class ResponseDepartmentData {
	private _name: string;
	public get name(): string {
		return this._name;
	}
	protected set name(value: string) {
		this._name = value;
	}

	public constructor(name: string) {
		this._name = name;
	}
}

export interface UpdateDepartmentList{
	oldName: string;
	newName: string;
}

export class UpdateDepartmentData{
	public oldName: string;
	public newName: string;

	public constructor(oldName:string, newName:string) {
		this.oldName = oldName;
		this.newName = newName;
	}
}
