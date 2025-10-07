import { BaseLayout, Header, Nav} from "@/components";
import { height, width } from "@/constants";
import { AccountTab, MeterTab, PowerTab, RechargeTab } from "@/modules/Home";
import { useState } from "react";
import { Text, View } from "react-native";

export default function Index() {
  let [activeTab, setActiveTab] = useState("power")
  console.log("currently ay homepage")
  return (
    <BaseLayout> 
      <Header />
      {activeTab === "power" && <PowerTab />}
      {activeTab === "meter" && <MeterTab />}
      {activeTab === "recharge" && <RechargeTab />}
      {activeTab === "account" && <AccountTab />}
      <Nav active={activeTab} setActive={setActiveTab} />
    </BaseLayout>
  );
}
