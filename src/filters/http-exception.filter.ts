import { ArgumentsHost, ExceptionFilter, HttpException } from '@nestjs/common';
import { Response } from 'express';
import z from 'zod';

export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const body = exception.getResponse() as {
        message: unknown;
        error: string;
      };

      const isValidationException = Array.isArray(body.message);

      if (isValidationException) {
        const fields = this.formatValidationError(
          body.message as z.core.$ZodIssue[],
        );

        response.status(status).json({
          statusCode: status,
          code: 'VALIDATION_ERROR',
          message: 'Validation failed',
          fields,
        });
      } else {
        response.status(status).json({
          statusCode: status,
          message: body.message,
          code: body.error.toUpperCase().replace(/ /g, '_'),
        });
      }
    } else {
      return { status: 500, message: 'Internal server error' };
    }
  }

  private formatValidationError(issues: z.core.$ZodIssue[]) {
    return issues.reduce(
      (acc, issue) => {
        const field = String(issue.path[0]);

        acc[field] = {
          code: issue.code.toUpperCase(),
          message: issue.message,
        };
        return acc;
      },
      {} as Record<string, { code: string; message: string }>,
    );
  }
}
