export interface DepartmentListData{
    name: string;
}

export class ResponseDepartmentData{
    name: string;

    public constructor(name: string) {
        this.name = name;
    }
}