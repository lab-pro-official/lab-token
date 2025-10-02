// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";

contract LabToken is ERC20, ERC20Burnable {
    constructor() ERC20("LAB", "LAB") {
        uint256 initialMintSupply = 1_000_000_000 * 10 ** decimals();
        _mint(msg.sender, initialMintSupply);
    }
}
