import { z } from "zod";

const calculateCRC16 = (input: string): string => {
    let crc = 0xffff;

    for (let i = 0; i < input.length; i++) {
        crc ^= input.charCodeAt(i) << 8;

        for (let j = 0; j < 8; j++) {
            crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
            crc &= 0xffff;
        }
    }

    return crc.toString(16).toUpperCase().padStart(4, "0");
};

const appendEMVCoCRC = (rawPayload: string): string =>
    `${rawPayload}6304${calculateCRC16(`${rawPayload}6304`)}`;

export const isValidEMVCoCRC = (qrData: string): boolean => {
    const crcTagIndex = qrData.lastIndexOf("6304");

    if (crcTagIndex === -1 || qrData.length < crcTagIndex + 8) {
        return false;
    }

    const dataWithoutCRC = qrData.substring(0, crcTagIndex + 4);
    const expectedCRC = qrData.substring(crcTagIndex + 4);

    const calculatedCRC = calculateCRC16(dataWithoutCRC);

    return expectedCRC.toUpperCase() === calculatedCRC;
};

// 00020101021227700108PTAIBNBB0214M250307200003430150011bn.com.taib52047623530309654042.305802BN5911COMPANY XYZ6003BSB6106BB3910

// console.log(
//     appendEMVCoCRC(
//         "00020101021126470017bn.com.tarus.push0102020216PTAIBNBB1234567830150011bn.com.taib5204601253030965802BN5910Ubi Senyum6003BSB6106BS881162110707asdasds"
//     )
// );

console.log(
    isValidEMVCoCRC(
        "00020101021126470017bn.com.tarus.push0102020216PTAIBNBB1234567830150011bn.com.taib5204601253030965802BN5910Ubi Senyum6003BSB6106BS881162110707asdasds6304308B"
    )
);

// 2 static for merch
// 3 static for p2p
// 4 static for progressif merch

// 00020101021126420017bn.com.tarus.push0102020216PTAIBNBB[16uniqueid]|30150011bn.com.taib|52046012|5802BN|59[merchant-name-length][merchant-name]|6003BSB|6106BS8811|62110707asdasds
// test
// 00020101021126420017bn.com.tarus.push0102020216PTAIBNBB123456789123456730150011bn.com.taib520460125802BN5929Shell Petrol Station (Lambak)6003BSB6106BS881162110707asdasds
// Valid
// 00020101021126470017bn.com.tarus.push0102020216PTAIBNBB1234567830150011bn.com.taib5204601253030965802BN5910Ubi Senyum6003BSB6106BS881162110707asdasds
// How to generate myself
// 00020101021126470017bn.com.tarus.push0102020216PTAIBNBB[8-more-char]30150011bn.com.taib520460125303096[54042.30]5802BN59[company-length][company-name]6003BSB6106[company-postcode]621107[terminalLabelLength][terminalLabel][CRC]

const emvCoSchema = z.object({
    uid: z.string(),
    amount: z.number().optional(),
    merchant: z.string(),
    postcode: z.string().min(6).max(6),
    terminalId: z.string().optional(),
});

const emvString = (emvCo: z.infer<typeof emvCoSchema>) => {
    const result = emvCoSchema.safeParse(emvCo);

    if (result.error) return null;

    const { uid, amount, merchant, postcode, terminalId } = result.data;
    const stringifiedAmount = amount
        ? (Math.round(amount) / 100).toFixed(2)
        : null;

    return [
        "000201010211",
        "26",
        // "47",
        `${31 + uid.length}`.padStart(2, "0"),
        "0017bn.com.tarus.push010202",
        "02",
        `${uid.length}`.padStart(2, "0"),
        // "PTAIBNBB",
        uid,
        "30150011bn.com.taib520460125303096",
        ...(stringifiedAmount
            ? [
                  "54",
                  `${stringifiedAmount.length}`.padStart(2, "0"),
                  stringifiedAmount,
              ]
            : []),
        "5802BN",
        "59",
        `${merchant.length}`.padStart(2, "0"),
        merchant,
        "6003BSB",
        "6106",
        postcode,
        ...(terminalId
            ? [
                  "62",
                  `${terminalId.length + 4}`.padStart(2, "0"),
                  "07",
                  `${terminalId.length}`.padStart(2, "0"),
                  terminalId,
              ]
            : []),
    ].join("");
};

export const generateEmvCoString = (emvCo: z.infer<typeof emvCoSchema>) => {
    const generateEmvCoString = emvString(emvCo);

    if (!generateEmvCoString) return null;

    return appendEMVCoCRC(generateEmvCoString);
};
