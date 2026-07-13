export const typeObjectValuesToEnum = <T extends Object>(object: T) => {
    return Object.values(object) as unknown as readonly [ keyof T, ...(keyof T)[] ];
};