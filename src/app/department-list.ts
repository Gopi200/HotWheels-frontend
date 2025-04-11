export interface DepartmentListData {
    name: string;
}

export class ResponseDepartmentData {
    protected name: string;

    public constructor(name: string) {
        this.name = name;
    }
}