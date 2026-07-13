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
