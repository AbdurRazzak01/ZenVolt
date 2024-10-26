// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract GAEHTrustlessEscrow {
    struct Escrow {
        address buyer;
        address seller;
        uint256 amount;
        bool insuranceVerified;
        bool inspectionVerified;
        bool custodialVerified;
        bool complianceVerified;
    }
    
    mapping(uint256 => Escrow) public escrows;
    uint256 public escrowCounter;
    
    event EscrowCreated(uint256 escrowId, address buyer, address seller, uint256 amount);
    event EscrowCompleted(uint256 escrowId);
    
    modifier onlyBuyer(uint256 escrowId) {
        require(msg.sender == escrows[escrowId].buyer, "Not the buyer");
        _;
    }
    
    function createEscrow(address _seller, uint256 _amount) external payable {
        require(msg.value == _amount, "Incorrect payment");
        
        escrowCounter++;
        escrows[escrowCounter] = Escrow({
            buyer: msg.sender,
            seller: _seller,
            amount: _amount,
            insuranceVerified: false,
            inspectionVerified: false,
            custodialVerified: false,
            complianceVerified: false
        });
        
        emit EscrowCreated(escrowCounter, msg.sender, _seller, _amount);
    }
    
    function verifyInsurance(uint256 escrowId) external onlyBuyer(escrowId) {
        escrows[escrowId].insuranceVerified = true;
    }
    
    function verifyInspection(uint256 escrowId) external onlyBuyer(escrowId) {
        escrows[escrowId].inspectionVerified = true;
    }
    
    function verifyCustodial(uint256 escrowId) external onlyBuyer(escrowId) {
        escrows[escrowId].custodialVerified = true;
    }
    
    function verifyCompliance(uint256 escrowId) external onlyBuyer(escrowId) {
        escrows[escrowId].complianceVerified = true;
    }
    
    function releaseFunds(uint256 escrowId) external onlyBuyer(escrowId) {
        Escrow storage escrow = escrows[escrowId];
        require(
            escrow.insuranceVerified && 
            escrow.inspectionVerified && 
            escrow.custodialVerified && 
            escrow.complianceVerified,
            "All conditions must be met"
        );
        
        payable(escrow.seller).transfer(escrow.amount);
        delete escrows[escrowId];
        
        emit EscrowCompleted(escrowId);
    }
}
