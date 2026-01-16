export const consoleFunc = (...args: any[]) => {
    console.log(...args.map((arg) => JSON.stringify(arg, null, 2)));
};