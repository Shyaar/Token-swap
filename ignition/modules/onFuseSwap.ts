import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("OnFuseSwap", (m) => {

    const BLTAddress = "0x8E89732536553d1a65F56db00d0E50F89f4526A4";
    const SLTAddress = "0xc2dA572062a88e1D867d562550359f65b75ffAb6";
    
    const OnFuseSwap = m.contract("OnFuseSwap",[BLTAddress, SLTAddress]);

  return { OnFuseSwap };
});
