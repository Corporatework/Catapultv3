export const typeObjectKeysToEnum = <T extends Object>(object: T) => {
    return Object.keys(object) as unknown as readonly [ keyof T, ...(keyof T)[] ];
};