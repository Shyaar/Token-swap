import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("OnFuseSwap", (m) => {

    const BLTAddress = "0xeF5EcddB1437A754c75538950ddE37D71CD53534";
    const SLTAddress = "0x3D4E0438a1FC4f3c6E09151f6886CEe97C7C333A";
    
    const OnFuseSwap = m.contract("OnFuseSwap",[BLTAddress, SLTAddress]);

  return { OnFuseSwap };
});
