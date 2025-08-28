export type TodoType={
    id:string; // Use for selection each item, use for delete situation, update situation
    task:string;
    isCompleted:boolean;
    createdAt:Date;
}