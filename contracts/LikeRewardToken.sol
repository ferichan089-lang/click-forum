// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/**
 * @title LikeRewardToken
 * @notice Tesorería fija: 1000 tokens (18 decimales) acuñados al contrato.
 *
 * Reglas de distribución al recibir likes (cada llamada `like(recipient)` = 1 like de msg.sender hacia recipient):
 * - Tokens que “corresponden” a un contador de likes L (L >= 1): 1 + (L / 100) tokens enteros
 *   (primer like global del recipient: 1 token; en el like 100, 200, 300… se entrega 1 token adicional cada vez).
 * - Cada par (liker, recipient) solo puede dar 1 like (evita farmeo infinito).
 */
contract LikeRewardToken is ERC20 {
    uint256 public constant MAX_SUPPLY = 1000 ether; // 1000 tokens con 18 decimales

    /// @notice Likes acumulados que ha recibido cada dirección (todos los usuarios que le dieron like).
    mapping(address => uint256) public likesReceived;

    /// @notice liker => recipient => ya dio like
    mapping(address => mapping(address => bool)) public hasLiked;

    event Liked(
        address indexed liker,
        address indexed recipient,
        uint256 newLikeCount,
        uint256 tokensDistributed
    );

    constructor() ERC20("LikeReward", "LIKE") {
        _mint(address(this), MAX_SUPPLY);
    }

    /// @notice Tokens enteros que corresponden a un total de likes L (sin decimales en el argumento).
    function owedTokens(uint256 likeCount) public pure returns (uint256 wholeTokens) {
        if (likeCount == 0) return 0;
        return 1 + (likeCount / 100);
    }

    /// @notice Registra un like de msg.sender hacia `recipient` y distribuye tokens según la regla.
    function like(address recipient) external {
        require(recipient != address(0), "LikeReward: zero recipient");
        require(recipient != msg.sender, "LikeReward: self like");
        require(!hasLiked[msg.sender][recipient], "LikeReward: already liked");

        hasLiked[msg.sender][recipient] = true;

        uint256 oldCount = likesReceived[recipient];
        uint256 newCount = oldCount + 1;
        likesReceived[recipient] = newCount;

        uint256 owedOld = owedTokens(oldCount);
        uint256 owedNew = owedTokens(newCount);
        uint256 deltaWhole = owedNew - owedOld;

        if (deltaWhole > 0) {
            uint256 amount = deltaWhole * 1 ether;
            require(balanceOf(address(this)) >= amount, "LikeReward: treasury empty");
            _transfer(address(this), recipient, amount);
        }

        emit Liked(msg.sender, recipient, newCount, deltaWhole * 1 ether);
    }
}
