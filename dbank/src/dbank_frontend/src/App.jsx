import { useEffect, useState } from "react";
import { dbank_backend } from "declarations/dbank_backend";

function App() {
  const [balance, setBalance] = useState(0);
  const [topUpAmount, setTopUpAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");

  useEffect(() => {
    fetchBalance();
  }, []);

  async function fetchBalance() {
    const currentBalance = await dbank_backend.checkBalance();
    setBalance(currentBalance.toFixed(2));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (topUpAmount !== "") {
      await dbank_backend.topUp(parseFloat(topUpAmount));
    }

    if (withdrawAmount !== "") {
      await dbank_backend.withdraw(parseFloat(withdrawAmount));
    }

    setTopUpAmount("");
    setWithdrawAmount("");
    fetchBalance();
  }

  async function compoundInterest() {
    await dbank_backend.compound();
    fetchBalance();
  }

  return (
    <div className="container">
      <img src="dbank_logo.png" alt="DBank logo" width="100" />

      <h1>
        Current Balance: $<span id="value">{balance}</span>
      </h1>

      <div className="divider"></div>

      <form onSubmit={handleSubmit}>
        <h2>Amount to Top Up</h2>
        <input
          id="input-amount"
          type="number"
          step="0.01"
          min="0"
          value={topUpAmount}
          onChange={(e) => setTopUpAmount(e.target.value)}
        />

        <h2>Amount to Withdraw</h2>
        <input
          id="withdrawal-amount"
          type="number"
          step="0.01"
          min="0"
          value={withdrawAmount}
          onChange={(e) => setWithdrawAmount(e.target.value)}
        />
        <input id="compound-btn" value="Compound Interest" type="button" onClick={compoundInterest} />
        <input id="submit-btn" type="submit" value="Finalise Transaction" />
      
      </form>
    </div>
  );
}

export default App;
