import { useState, type FormEvent } from "react";
import { useMutation } from "react-query";
import { processPayment } from "../queries/api";

const months = [
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "10",
  "11",
  "12",
];

const currentYear = new Date().getFullYear() % 100; // Get last two digits of current year
const years = Array.from({ length: 30 }, (_, i) =>
  (currentYear + i).toString()
);

const validateInput = (inputType: string, value: string) => {
  let isValid = true;
  let reason = "";

  if (inputType === "cardNumber" && value.length !== 16) {
    reason = "Card number must be 16 digits long.";
    isValid = false;
  }

  if (inputType === "cvv" && value.length !== 3) {
    reason = "CVV must be 3 digits long.";
    isValid = false;
  }

  if (inputType === "amount" && Number(value) <= 0) {
    reason = "Amount must be greater than zero.";
    isValid = false;
  }

  return { isValid, reason };
};

const isNumber = (value: number) => typeof value === "number" && !isNaN(value);

const Home = () => {
  const [amount, setAmount] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiryMonth, setExpiryMonth] = useState("");
  const [expiryYear, setExpiryYear] = useState("");
  const [cvv, setCVV] = useState("");

  const [error, setError] = useState("");

  const mutation = useMutation(processPayment, {
    onSuccess: (data) => {
      alert(`${data.message}\n${data.reference}`);
    },
    onError: (e: Error) => {
      setError(e.message);
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const cardNumberValidation = validateInput("cardNumber", cardNumber);
    const cvvValidation = validateInput("cvv", cvv);
    const amountValidation = validateInput("amount", amount.replace(/,/g, ''));

    if (!cardNumberValidation.isValid)
      return setError(cardNumberValidation.reason);
    if (!cvvValidation.isValid) return setError(cvvValidation.reason);
    if (!amountValidation.isValid) return setError(amountValidation.reason);

    const data = {
      amount: Number(amount.replace(/,/g, '')),
      cardName,
      cardNumber: Number(cardNumber),
      expiryMonth: Number(expiryMonth),
      expiryYear: Number(expiryYear),
      cvv: Number(cvv),
    };

    mutation.mutate(data);
  };

  return (
    <div className="">
      <h1>Pay for service</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          maxWidth: "400px",
          margin: "0 auto",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label>Amount</label>
          <input
            min={0}
            className="input"
            type="text"
            placeholder="2000"
            value={amount}
            onChange={(e) => {
                const value = e.target.value.replace(/,/g, '');
                if (!isNumber(Number(value))) return setError("Amount must be a number")
                setAmount(Number(value).toLocaleString())
            }}
          />
        </div>

        <div>
          <label>Card Number</label>
          <input
            className="input"
            type="number"
            maxLength={16}
            placeholder="0000 0000 0000 0000"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
          />
        </div>

        <div>
          <label>Name on Card</label>
          <input
            className="input"
            type="text"
            placeholder=""
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
          />
        </div>

        <div style={{ display: "flex", gap: "1rem" }}>
          <div>
            <label>Expiry Date</label>
            <div
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <select
                className="input"
                onChange={(e) => setExpiryMonth(e.target.value)}
              >
                {months.map((month) => (
                  <option key={month} value={month}>
                    {month}
                  </option>
                ))}
              </select>
              <span>/</span>
              <select
                className="input"
                onChange={(e) => setExpiryYear(e.target.value)}
              >
                {years.map((month) => (
                  <option key={month} value={month}>
                    {month}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label>CVV</label>
            <input
              className="input"
              type="number"
              maxLength={3}
              minLength={3}
              placeholder="123"
              value={cvv}
              onChange={(e) => setCVV(e.target.value)}
            />
          </div>
        </div>

        <button
          style={{
            marginTop: "1rem",
            padding: "0.5rem 1rem",
            backgroundColor: "blue",
            color: "white",
            border: "none",
            borderRadius: "7px",
          }}
          type="submit"
        >
          Pay Now
        </button>
      </form>
    </div>
  );
};

export default Home;
