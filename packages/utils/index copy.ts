export * from "./events";
export * from "./responseError";
export * from "./toEnglishFromArray";
export * from "./typedObjectKeysToEnum";
export * from "./typedObjectValuesToEnum";
export * from "./generateRandomSecureString";

const transactionCurrency = {
    "702": "SGD",
    "096": "BND"
} as Record<string, string>;

export const readEmv = (data: string) => {
    let index = 0;
    let result: Record<string, any> = {};

    while (index < data.length) {
        let tag = data.substring(index, index + 2); // Extract Tag (2 chars)
        let length = parseInt(data.substring(index + 2, index + 4), 10); // Extract Length (2 chars)
        let value = data.substring(index + 4, index + 4 + length * 1); // Extract Value (Length chars)

        index += 4 + length; // Move index forward

        // Special case for nested structures like `26`
        if (tag === "26") {
            result["26"] = readEmv(value);
        } else if (tag === "30") {
            result["30"] = readEmv(value);
        } else if (tag === "62") {
            result["62"] = readEmv(value);
        } else {
            result[tag] = value;
        }
    }

    return result;
};

export const decodeEmv = (data: Record<string, any>) => {
    const tarusMerchantAccount = data["26"];
    const acquirerMerchantAccount = data["30"];
    const additionalDataField = data["62"];
    const mcc = data["52"];
    const currency = data["53"];
    const amount = data["54"];
    const merchantName = data["59"];
    const tarusIdentifier = tarusMerchantAccount?.["02"];

    return {
        code: mcc,
        name: merchantName,
        phoneNumber: tarusIdentifier,
        transaction: {
            currency: transactionCurrency[currency],
            ...amount ? { amount } : {}
        },
        ...additionalDataField ? {
            additionalDataField: {
                terminalId: additionalDataField["07"]
            }
        } : {}
    };
};