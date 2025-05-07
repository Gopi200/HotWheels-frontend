export interface DepartmentListData {
	name: string;
}

export class ResponseDepartmentData {
	public name: string;

	public constructor(name: string) {
		this.name = name;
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
