import { Module } from "@nestjs/common";
import { APP_INTERCEPTOR } from "@nestjs/core";
import { LoggingInterceptor } from "./interceptors/loggin.interceptor";

@Module({
	providers: [{ provide: APP_INTERCEPTOR, useClass: LoggingInterceptor }],
})
export class CoreModule {}
