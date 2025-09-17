import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configuración de CORS
  app.enableCors({
    origin: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  // Configuración de Swagger
  const config = new DocumentBuilder()
    .setTitle('WordPress Auto Post - IA Services')
    .setDescription(`
      Sistema automatizado de generación y publicación de posts de tecnología en WordPress 
      utilizando Inteligencia Artificial (Gemini AI) y APIs de imágenes.
      
      ## Características:
      - 🤖 Generación de contenido con Gemini AI
      - 🎨 Gestión automática de imágenes desde Pexels
      - 📝 Publicación automática en WordPress
      - ⚡ Automatización programada
      - 🔧 API REST completa
    `)
    .setVersion('1.0.0')
    .setContact(
      'AutoCreativa Team',
      'https://github.com/autocreativa',
      'contact@autocreativa.com'
    )
    .setLicense('GPL-3.0', 'https://www.gnu.org/licenses/gpl-3.0.html')
    .addTag('Posts', 'Endpoints para generación y gestión de posts')
    .addTag('Topics', 'Endpoints para gestión de temas')
    .addTag('Automation', 'Endpoints para automatización')
    .addServer('http://localhost:3000', 'Servidor de desarrollo')
    .addServer('https://api.autocreativa.com', 'Servidor de producción')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    customSiteTitle: 'WordPress Auto Post - API Docs',
    customfavIcon: 'https://nestjs.com/img/logo-small.svg',
    customJs: [
      'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.15.5/swagger-ui-bundle.min.js',
      'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.15.5/swagger-ui-standalone-preset.min.js',
    ],
    customCssUrl: [
      'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.15.5/swagger-ui.min.css',
    ],
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
      filter: true,
      showExtensions: true,
      showCommonExtensions: true,
    },
  });

  // Endpoint adicional para obtener la especificación JSON
  app.use('/api/docs-json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(document);
  });

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  
  console.log(`🚀 Servidor ejecutándose en: http://localhost:${port}`);
  console.log(`📚 Documentación Swagger: http://localhost:${port}/api/docs`);
  console.log(`📄 Especificación OpenAPI: http://localhost:${port}/api/docs-json`);
}
bootstrap();
