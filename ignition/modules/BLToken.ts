import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("BLTtoken", (m) => {
  const BLToken = m.contract("BLToken",["BLToken", "BLT"]);

  return { BLToken };
});
