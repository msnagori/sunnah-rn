type ConsoleColor =
  | 'reset'
  | 'red'
  | 'green'
  | 'yellow'
  | 'blue'
  | 'magenta'
  | 'cyan';

const colorCodes: Record<ConsoleColor, string> = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

export const colorLog = (
  message: string,
  color: ConsoleColor = 'reset',
): void => {
  if (__DEV__) {
    const colorCode = colorCodes[color];
    console.log(`${colorCode}${message}${colorCodes.reset}`);
  }
};
