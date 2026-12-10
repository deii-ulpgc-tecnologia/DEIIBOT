export const splitByCaseChange = (str: string) => str.match(/[A-Z]+|[a-z]+/g) || [];

export const lowerFirst = (str: string) => str.charAt(0).toLowerCase() + str.slice(1);
