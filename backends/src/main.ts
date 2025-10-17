import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ScalarTheme } from '@scalar/nestjs-api-reference';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 配置Swagger文档
  const config = new DocumentBuilder()
    .setTitle('Redminer API')
    .setDescription('Redminer项目API文档')
    .setVersion('1.0')
    .addTag('redminer')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  
  // 使用Scalar替代默认的Swagger UI
  SwaggerModule.setup('api-docs', app, document, {
    customCss: `
      .topbar { display: none }
      .swagger-ui .topbar { display: none }
    `,
    customSiteTitle: 'Redminer API Documentation',
    customfavIcon: '/favicon.ico',
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  // 配置Scalar API文档
  app.use(
    '/scalar',
    ScalarTheme('api-docs-json', {
      customCss: `
        body {
          margin: 0;
          padding: 0;
        }
      `,
      metaData: {
        title: 'Redminer API Documentation',
        description: 'Redminer项目API文档',
      },
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
  console.log(`Application is running on: ${await app.getUrl()}`);
  console.log(`API Documentation: ${await app.getUrl()}/api-docs`);
  console.log(`Scalar API Reference: ${await app.getUrl()}/scalar`);
}
void bootstrap();
