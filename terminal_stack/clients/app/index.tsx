import { trpc } from "@/services/trpc";
import { Text, View } from "react-native";

export default function Index() {
    const qr = trpc.v1.tarus.stp.generateQr.useQuery({
        type: "qrid",
        merchant: {
            ROC: "merchant.roc",
        },
        transaction: {
            currency: "BND",
            amount: parseInt("1233"),
        },
        additionalData: {
            terminalId: "merchant.additionalData.terminalId",
        },
    });

    console.log({ qr });

    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Text>{qr.status === "success" && qr.data.emv}</Text>
        </View>
    );
}
