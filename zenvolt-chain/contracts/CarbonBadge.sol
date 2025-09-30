// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/introspection/IERC165.sol";
import "@openzeppelin/contracts/token/ERC721/IERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/IERC721Metadata.sol";

/**
 * @title CarbonBadge (Soulbound ERC-721)
 * @notice Minimal, non-transferable ERC-721 for achievements. No OZ ERC721 base (avoids TRON toolchain quirks).
 */
contract CarbonBadge is AccessControl, IERC721, IERC721Metadata {
    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");

    string private _name = "ZenVolt Carbon Badge";
    string private _symbol = "ZVB";

    mapping(uint256 => address) private _ownerOf;
    mapping(address => uint256) private _balanceOf;
    mapping(uint256 => string) private _tokenURIs;

    error NonTransferable();
    error NonexistentToken();
    error AlreadyMinted();

    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(MINTER_ROLE, msg.sender);
    }

    // ---- IERC165 (via AccessControl) ----
    // IMPORTANT: include *IERC165* in override list (it declares supportsInterface)
    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(AccessControl, IERC165)
        returns (bool)
    {
        return
            interfaceId == type(IERC721).interfaceId ||
            interfaceId == type(IERC721Metadata).interfaceId ||
            super.supportsInterface(interfaceId);
    }

    // ---- IERC721Metadata ----
    function name() external view override returns (string memory) { return _name; }
    function symbol() external view override returns (string memory) { return _symbol; }
    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        if (_ownerOf[tokenId] == address(0)) revert NonexistentToken();
        return _tokenURIs[tokenId];
    }

    // ---- IERC721 (minimal) ----
    function balanceOf(address owner) public view override returns (uint256) {
        require(owner != address(0), "zero addr");
        return _balanceOf[owner];
    }

    function ownerOf(uint256 tokenId) public view override returns (address) {
        address owner = _ownerOf[tokenId];
        if (owner == address(0)) revert NonexistentToken();
        return owner;
    }

    function approve(address, uint256) public pure override { revert NonTransferable(); }
    function setApprovalForAll(address, bool) public pure override { revert NonTransferable(); }
    function getApproved(uint256) public pure override returns (address) { return address(0); }
    function isApprovedForAll(address, address) public pure override returns (bool) { return false; }

    function transferFrom(address, address, uint256) public pure override { revert NonTransferable(); }
    function safeTransferFrom(address, address, uint256) public pure override { revert NonTransferable(); }
    function safeTransferFrom(address, address, uint256, bytes calldata) public pure override { revert NonTransferable(); }

    // ---- Mint (soulbound) ----
    function mint(address to, uint256 tokenId, string calldata tokenURI_) external onlyRole(MINTER_ROLE) {
        require(to != address(0), "zero to");
        if (_ownerOf[tokenId] != address(0)) revert AlreadyMinted();

        _ownerOf[tokenId] = to;
        _balanceOf[to] += 1;
        _tokenURIs[tokenId] = tokenURI_;

        emit Transfer(address(0), to, tokenId);
    }

    // ---- Optional admin burn ----
    function burn(uint256 tokenId) external onlyRole(DEFAULT_ADMIN_ROLE) {
        address owner = _ownerOf[tokenId];
        if (owner == address(0)) revert NonexistentToken();

        delete _ownerOf[tokenId];
        _balanceOf[owner] -= 1;
        delete _tokenURIs[tokenId];

        emit Transfer(owner, address(0), tokenId);
    }
}
