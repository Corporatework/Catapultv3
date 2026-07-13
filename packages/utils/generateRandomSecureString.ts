export const generateRandomString = (length: number): string => {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    const charactersLength = characters.length;

    return `${Date.now()}${Array.from({ length }, () =>
        characters.charAt(Math.floor(Math.random() * charactersLength))
    ).join("")}`;
};