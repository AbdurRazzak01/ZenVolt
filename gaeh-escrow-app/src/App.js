import React from "react";
import EscrowForm from "./EscrowForm";

function App() {
    const connectWallet = async () => {
        await window.ethereum.request({ method: "eth_requestAccounts" });
    };

    return (
        <div>
            <button onClick={connectWallet}>Connect Wallet</button>
            <h1>GAEH Escrow Service</h1>
            <EscrowForm />
        </div>
    );
}

export default App;
