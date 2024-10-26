import React, { useState } from "react";
import { createEscrow } from "./EscrowService";

function EscrowForm() {
    const [seller, setSeller] = useState("");
    const [amount, setAmount] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        await createEscrow(seller, amount);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Seller Address"
                value={seller}
                onChange={(e) => setSeller(e.target.value)}
            />
            <input
                type="text"
                placeholder="Amount in ETH"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />
            <button type="submit">Create Escrow</button>
        </form>
    );
}

export default EscrowForm;
