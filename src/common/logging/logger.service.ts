import { ConsoleLogger, Injectable } from '@nestjs/common';

@Injectable()
export class LoggerService extends ConsoleLogger {
  // Keep this thin for now; can be swapped with pino/winston later.
}

