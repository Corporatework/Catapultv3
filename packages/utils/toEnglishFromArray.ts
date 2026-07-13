export const toEnglishFromArray = (array: string[]) => {
    if (array.length <= 0) {
        return "";
    }

    if (array.length === 1) {
        return array.join("");
    }

    return `${array.slice(0, array.length - 1).join(", ")} and ${array[array.length - 1]}`;
};