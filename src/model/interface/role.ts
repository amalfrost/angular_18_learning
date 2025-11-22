export interface IRole {
    roleId: number;
    role: string;
}

export interface IDesignation {
    designationId: number;
    designation: string;
}

export interface TaskItem {
    itemId: number;
    taskName: string;
    taskDescription: string;
    dueDate: string;       // or Date if you convert it
    createdOn: string;     // or Date
    isCompleted: boolean;
    tags: string;
    completedOn: string;   // or Date
}