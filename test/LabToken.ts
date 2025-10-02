import { expect } from "chai";
import { ethers } from "hardhat";
import { LabToken } from "../typechain-types";

describe("LabToken", function () {
  let labToken: LabToken;
  let owner: any, addr1: any, addr2: any;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const LabTokenFactory = await ethers.getContractFactory("LabToken");
    labToken = (await LabTokenFactory.deploy()) as LabToken;
    // No need to call .deployed() in ethers v6+
  });

  it("Should have correct name and symbol", async function () {
    expect(await labToken.name()).to.equal("LAB");
    expect(await labToken.symbol()).to.equal("LAB");
  });

  it("Should have 18 decimals", async function () {
    expect(await labToken.decimals()).to.equal(18);
  });

  it("Should mint 1B tokens to owner", async function () {
    const expectedSupply = ethers.parseUnits("1000000000", 18);
    expect(await labToken.totalSupply()).to.equal(expectedSupply);
    expect(await labToken.balanceOf(owner.address)).to.equal(expectedSupply);
  });

  it("Should transfer tokens between accounts", async function () {
    await labToken.transfer(addr1.address, 1000);
    expect(await labToken.balanceOf(addr1.address)).to.equal(1000);
  });

  it("Should allow burning tokens", async function () {
    const burnAmount = ethers.parseUnits("500", 18);
    await labToken.burn(burnAmount);
    expect(await labToken.balanceOf(owner.address)).to.equal(await labToken.totalSupply());
  });

  it("Should allow approval and transferFrom", async function () {
    await labToken.approve(addr1.address, 1000);
    await labToken.connect(addr1).transferFrom(owner.address, addr2.address, 1000);
    expect(await labToken.balanceOf(addr2.address)).to.equal(1000);
  });

  it("Should fail if sender does not have enough balance", async function () {
    await expect(labToken.connect(addr1).transfer(owner.address, 1)).to.be.reverted;
  });

  it("Should update allowance after approve and transferFrom", async function () {
    await labToken.approve(addr1.address, 5000n);
    expect(await labToken.allowance(owner.address, addr1.address)).to.equal(5000n);
    await labToken.connect(addr1).transferFrom(owner.address, addr2.address, 2000n);
    expect(await labToken.allowance(owner.address, addr1.address)).to.equal(3000n);
  });

  it("Should emit Transfer and Approval events", async function () {
    await expect(labToken.transfer(addr1.address, 123n))
      .to.emit(labToken, "Transfer")
      .withArgs(owner.address, addr1.address, 123n);
    await expect(labToken.approve(addr1.address, 456n))
      .to.emit(labToken, "Approval")
      .withArgs(owner.address, addr1.address, 456n);
  });
});
