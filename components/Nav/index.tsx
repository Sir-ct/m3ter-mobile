import { Text, View } from "react-native";
import NavItem from "./NavItem";
import { styles } from "./styles";
import { AccountIcon, PowerIcon, TabMeterIcon, TabRechargeIcon } from "../Icons";

const navItemsArr = [
    {
        label: "power",
        icon: <PowerIcon />
    },
    {
        label: "meter",
        icon: <TabMeterIcon />
    },
    {
        label: "recharge",
        icon: <TabRechargeIcon />
    },
    {
        label: "account",
        icon: <AccountIcon height={30} width={30} />
    }
]

interface NavInterface {
    active: string;
    setActive: (val: string)=> void;
}

export function Nav({active, setActive}: NavInterface){
    function handleTabChange(newTab: string){
        setActive(newTab)
    }
    console.log(active, "from inside")
    return(
        <View style={[styles.navWrapper]}>
            {
                navItemsArr.map((item, i)=>(
                    <NavItem
                        key={"item"+i}
                        activeTab={active} 
                        label={item.label}
                        icon={item.icon }
                        changeTab={handleTabChange} 
                    />
                ))
            }
            
        </View>
    )
}