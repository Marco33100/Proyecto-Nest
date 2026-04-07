import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";
import { Request, Response } from 'express';
import { PrismaService } from '../../prisma.service';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
    constructor(private prisma: PrismaService) { }

    async catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        const status =
            exception instanceof HttpException ?
                exception.getStatus()
                : HttpStatus.INTERNAL_SERVER_ERROR;

        const message =
            exception instanceof HttpException ?
                exception.getResponse()
                : "Internal Server Error";

        const errorData = typeof message == 'string'
            ? message
            : (message as any).message;

        const errorCode = (exception as any).code || 'UNKNOWN_ERROR';

        let userId = request['user'] ? request['user'].id : null;
        
        if (!userId && request.headers.authorization) {
            try {
                const token = request.headers.authorization.split(' ')[1];
                const payloadStr = Buffer.from(token.split('.')[1], 'base64').toString();
                userId = JSON.parse(payloadStr).id;
            } catch (e) {}
        }

        //! git commit -m "fix: Almacenamiento de logs"
        // FIXME: Almacenar la informacion en la base de datos
        try {
            await this.prisma.logs.create({
                data: {
                    statusCode: status,
                    timestamp: new Date(),
                    path: request.url,
                    error: Array.isArray(errorData) ? errorData.join(', ') : String(errorData),
                    errorCode: String(errorCode),
                    session_id: userId,
                }
            });
        } catch (dbError) {
            console.error('Error saving log to database:', dbError);
        }

        response.status(status).json({
            statusCode: status,
            timestamp: new Date().toISOString(),
            path: request.url,
            error: errorData,
            errorCode: errorCode
        });
    }
}