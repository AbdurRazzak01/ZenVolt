// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "./interfaces/IPRERegistry.sol";

/**
 * @title PRERegistry
 * @notice On-chain anchor for Proof of Reduced Emissions (PRE) attestations.
 */
contract PRERegistry is AccessControl, IPRERegistry {
    bytes32 public constant ORACLE_ROLE = keccak256("ORACLE_ROLE");
    bytes32 public constant PAUSER_ROLE = keccak256("PAUSER_ROLE"); // reserved

    mapping(bytes32 => Attestation) private _byHash;
    bytes32[] private _hashIndex;

    error AlreadyRecorded();
    error EmptyURI();

    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(ORACLE_ROLE, msg.sender);
    }

    function recordAttestation(
        bytes32 dataHash,
        string calldata uri,
        uint256 savedKg,
        bytes32 orgId,
        bytes32 vehicleId,
        string calldata modelVersion
    ) external override onlyRole(ORACLE_ROLE) {
        if (_byHash[dataHash].timestamp != 0) revert AlreadyRecorded();
        if (bytes(uri).length == 0) revert EmptyURI();

        _byHash[dataHash] = Attestation({
            dataHash: dataHash,
            uri: uri,
            savedKg: savedKg,
            orgId: orgId,
            vehicleId: vehicleId,
            modelVersion: modelVersion,
            timestamp: block.timestamp
        });
        _hashIndex.push(dataHash);

        emit Attested(dataHash, orgId, vehicleId, savedKg, uri, modelVersion);
    }

    function getAttestation(bytes32 dataHash) external view override returns (Attestation memory) {
        return _byHash[dataHash];
    }

    function totalAttestations() external view override returns (uint256) {
        return _hashIndex.length;
    }

    function attestationHashByIndex(uint256 index) external view override returns (bytes32) {
        return _hashIndex[index];
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(AccessControl)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
