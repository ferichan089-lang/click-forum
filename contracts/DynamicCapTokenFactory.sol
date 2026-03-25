// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {DynamicCapToken} from "./DynamicCapToken.sol";

/**
 * @title DynamicCapTokenFactory
 * @notice Despliega instancias de DynamicCapToken con parámetros dinámicos por llamada.
 */
contract DynamicCapTokenFactory {
    event TokenCreated(
        address indexed token,
        address indexed owner,
        string name,
        string symbol,
        uint256 initialSupply,
        uint256 maxSupply
    );

    /// @notice Crea un nuevo token con techo de suministro (capitalización máxima en unidades del token).
    function createToken(
        string calldata name_,
        string calldata symbol_,
        uint256 initialSupply_,
        uint256 maxSupply_
    ) external returns (address token) {
        DynamicCapToken t = new DynamicCapToken(
            name_,
            symbol_,
            initialSupply_,
            maxSupply_,
            msg.sender
        );
        token = address(t);
        emit TokenCreated(token, msg.sender, name_, symbol_, initialSupply_, maxSupply_);
    }
}
