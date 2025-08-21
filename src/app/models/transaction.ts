export interface Transaction {
    id: number;
    amount: number;
    createdAt: Date;
    category: string;
    type: string;
    updatedAt: Date;
}
