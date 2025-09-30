// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

interface IPRERegistry {
    struct Attestation {
        bytes32 dataHash;
        string uri;
        uint256 savedKg;
        bytes32 orgId;
        bytes32 vehicleId;
        string modelVersion;
        uint256 timestamp;
    }

    event Attested(
        bytes32 indexed dataHash,
        bytes32 indexed orgId,
        bytes32 indexed vehicleId,
        uint256 savedKg,
        string uri,
        string modelVersion
    );

    function recordAttestation(
        bytes32 dataHash,
        string calldata uri,
        uint256 savedKg,
        bytes32 orgId,
        bytes32 vehicleId,
        string calldata modelVersion
    ) external;

    function getAttestation(bytes32 dataHash) external view returns (Attestation memory);
    function totalAttestations() external view returns (uint256);
    function attestationHashByIndex(uint256 index) external view returns (bytes32);
}
