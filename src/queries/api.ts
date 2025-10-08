import http, { next } from "./base"

type Payment = {
    cardNumber: number;
    cardName: string;
    expiryMonth: number;
    expiryYear: number;
    cvv: number;
    amount: number;
}

export const processPayment = async (values: Payment) => {
    const { data } = await http.post("/pay", values).catch(next);

    return data;
}