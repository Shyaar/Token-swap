import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("SLToken", (m) => {
  const SLToken = m.contract("SLToken",["SLToken", "SLT"]);

  return { SLToken };
});
