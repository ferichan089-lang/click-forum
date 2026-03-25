// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC20Burnable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title DynamicCapToken
 * @notice Token ERC20 cuyo "techo" de capitalización en unidades del propio token
 *         se fija en el despliegue (maxSupply). El dueño puede acuñar hasta ese límite.
 *         La "capitalización propia" en términos de cantidad de tokens = circulante * precio
 *         (el precio es externo al contrato); aquí el límite es el suministro máximo en wei del token.
 */
contract DynamicCapToken is ERC20, ERC20Burnable, Ownable {
    /// @dev Suministro máximo (capitalización máxima en unidades del token, 18 decimales típicos).
    uint256 public immutable maxSupply;

    error MaxSupplyExceeded(uint256 requested, uint256 remaining);

    constructor(
        string memory name_,
        string memory symbol_,
        uint256 initialSupply_,
        uint256 maxSupply_,
        address owner_
    ) ERC20(name_, symbol_) Ownable(owner_) {
        require(maxSupply_ > 0, "DynamicCapToken: maxSupply=0");
        require(initialSupply_ <= maxSupply_, "DynamicCapToken: initial > max");
        maxSupply = maxSupply_;

        if (initialSupply_ > 0) {
            _mint(owner_, initialSupply_);
        }
    }

    /// @notice Acuñación controlada: no puede superar maxSupply.
    function mint(address to, uint256 amount) external onlyOwner {
        uint256 next = totalSupply() + amount;
        if (next > maxSupply) {
            revert MaxSupplyExceeded(amount, maxSupply - totalSupply());
        }
        _mint(to, amount);
    }

    /// @dev Capitalización "en tokens" = totalSupply * 1e18 / 1e18 si usas 18 decimales;
    ///      circulante actual (proxy simple de capitalización en unidades nativas).
    function circulatingCapUnits() external view returns (uint256) {
        return totalSupply();
    }

    /// @dev Espacio restante hasta el techo de capitalización en unidades del token.
    function remainingMintCapacity() external view returns (uint256) {
        uint256 ts = totalSupply();
        if (ts >= maxSupply) return 0;
        return maxSupply - ts;
    }
}
