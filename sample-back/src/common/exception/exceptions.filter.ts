import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response, Request } from 'express';

@Catch()
export class ExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    let message: string;
    if (exception instanceof HttpException) {
      const res = exception.getResponse();
      if (typeof res === 'string') {
        message = res;
      } else if (typeof res === 'object' && res !== null) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        message = (res as Record<string, any>).message ?? JSON.stringify(res);
      } else {
        message = 'Unexpected error response';
      }
    } else {
      message = (exception as Error)?.message ?? 'Internal server error';
    }

    response.status(status).json({
      path: request.url,
      message: message,
    });
  }
}
