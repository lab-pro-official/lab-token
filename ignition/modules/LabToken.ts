import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const LabTokenModule = buildModule("LabTokenModule", (m) => {
  const labToken = m.contract("LabToken");
  return { labToken };
});

export default LabTokenModule;
