import { Currency } from "./TransactionType";

export type IncomeExpenseRow = { 
    date: string; 
    income: number; 
    expense: number; 
    currency?: Currency 
};