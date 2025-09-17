import { Controller, Post, Body, Logger, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiQuery } from '@nestjs/swagger';
import { AutomatorService } from '../automator/automator.service';
import { GeminiService } from '../gemini/gemini.service';

// DTOs para Swagger
class GenerateTechPostDto {
  topic?: string;
}

class TechPostResponseDto {
  message: string;
  data: {
    success: boolean;
    postId: number;
    title: string;
    category: string;
    tags: string[];
    url: string;
  };
}

class TopicsResponseDto {
  message: string;
  topics: string[];
}

@ApiTags('Posts')
@Controller('api')
export class ApiController {
  private readonly logger = new Logger(ApiController.name);

  constructor(
    private automatorService: AutomatorService,
    private geminiService: GeminiService,
  ) { }

  @Post('generate-tech-post')
  @ApiOperation({
    summary: 'Generar post de tecnología',
    description: `
      Genera un post de tecnología completo usando Gemini AI y lo publica en WordPress.
      
      **Características:**
      - Genera contenido de 1500-2000 palabras
      - Estructura profesional con secciones organizadas
      - Tema específico o aleatorio
      - Imagen destacada automática desde Pexels
      - Categorías y etiquetas automáticas
      - Publicación directa en WordPress
      
      **Proceso:**
      1. Genera contenido con Gemini AI
      2. Busca imagen relevante en Pexels
      3. Crea/obtiene categoría en WordPress
      4. Crea/obtiene etiquetas en WordPress
      5. Sube imagen como featured image
      6. Publica el post completo
    `
  })
  @ApiBody({
    type: GenerateTechPostDto,
    description: 'Datos para generar el post',
    examples: {
      'Tema específico': {
        summary: 'Generar post con tema específico',
        value: {
          topic: 'Inteligencia Artificial Generativa en 2024: ChatGPT, Claude y el futuro de la IA'
        }
      },
      'Tema aleatorio': {
        summary: 'Generar post con tema aleatorio',
        value: {}
      }
    }
  })
  @ApiResponse({
    status: 201,
    description: 'Post generado y publicado exitosamente',
    type: TechPostResponseDto,
    example: {
      message: 'Tech blog post generated successfully',
      data: {
        success: true,
        postId: 123,
        title: 'Inteligencia Artificial Generativa en 2024: El Futuro de la IA',
        category: 'Inteligencia Artificial',
        tags: ['IA', 'ChatGPT', 'Claude', '2024', 'tendencias', 'tecnología'],
        url: 'https://tu-sitio.com/inteligencia-artificial-generativa-2024'
      }
    }
  })
  @ApiResponse({
    status: 400,
    description: 'Error en la solicitud o configuración',
    example: {
      statusCode: 400,
      message: 'Error generating blog post: Invalid topic provided',
      error: 'Bad Request'
    }
  })
  @ApiResponse({
    status: 500,
    description: 'Error interno del servidor',
    example: {
      statusCode: 500,
      message: 'Error generating blog post: Gemini API error',
      error: 'Internal Server Error'
    }
  })
  async generateTechPost(@Body() body?: { topic?: string }) {
    this.logger.log('API request to generate tech blog post received');
    try {
      const result = await this.automatorService.generateManualTechPost(body?.topic);
      this.logger.log('Tech blog post generation via API completed successfully');
      return {
        message: 'Tech blog post generated successfully',
        data: result
      };
    } catch (error) {
      this.logger.error(`Error in API tech post generation: ${error.message}`);
      throw error;
    }
  }

  @Get('topics')
  @ApiTags('Topics')
  @ApiOperation({
    summary: 'Obtener temas disponibles',
    description: `
      Retorna la lista completa de temas de tecnología disponibles para generar posts.
      
      **Características:**
      - 12 temas predefinidos de tecnología
      - Enfoque en tendencias 2024-2025
      - Temas actuales y relevantes
      - Categorías diversas de tecnología
      
      **Uso:**
      - Seleccionar tema específico para generar post
      - Obtener inspiración para contenido
      - Verificar temas disponibles antes de generar
    `
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de temas obtenida exitosamente',
    type: TopicsResponseDto,
    example: {
      message: 'Available tech topics',
      topics: [
        'Inteligencia Artificial Generativa en 2024: ChatGPT, Claude y el futuro de la IA',
        'Ciberseguridad 2024: Amenazas emergentes y nuevas tecnologías de protección',
        'Desarrollo de software moderno: Microservicios, containers y DevOps en 2024',
        'Blockchain y Web3: Tendencias actuales y aplicaciones empresariales',
        'Cloud Computing 2024: Multi-cloud, edge computing y serverless',
        'Internet de las Cosas (IoT) y ciudades inteligentes en 2024',
        'Realidad Virtual y Aumentada: El metaverso y aplicaciones actuales',
        'Automatización y robótica: IA en la industria y servicios en 2024',
        'Big Data y Analytics: Machine Learning y business intelligence actual',
        'Desarrollo móvil 2024: Flutter, React Native y aplicaciones nativas',
        'Gaming y tecnología: Cloud gaming, VR y eSports en 2024',
        'Startups tecnológicas: Fintech, HealthTech y GreenTech emergentes'
      ]
    }
  })
  async getAvailableTopics() {
    this.logger.log('API request to get available topics received');
    const topics = [
      'Inteligencia Artificial Generativa en 2024: ChatGPT, Claude y el futuro de la IA',
      'Ciberseguridad 2024: Amenazas emergentes y nuevas tecnologías de protección',
      'Desarrollo de software moderno: Microservicios, containers y DevOps en 2024',
      'Blockchain y Web3: Tendencias actuales y aplicaciones empresariales',
      'Cloud Computing 2024: Multi-cloud, edge computing y serverless',
      'Internet de las Cosas (IoT) y ciudades inteligentes en 2024',
      'Realidad Virtual y Aumentada: El metaverso y aplicaciones actuales',
      'Automatización y robótica: IA en la industria y servicios en 2024',
      'Big Data y Analytics: Machine Learning y business intelligence actual',
      'Desarrollo móvil 2024: Flutter, React Native y aplicaciones nativas',
      'Gaming y tecnología: Cloud gaming, VR y eSports en 2024',
      'Startups tecnológicas: Fintech, HealthTech y GreenTech emergentes'
    ];

    return {
      message: 'Available tech topics',
      topics
    };
  }

  @Post('generate-post')
  @ApiTags('Automation')
  @ApiOperation({
    summary: 'Generar post automático (Legacy)',
    description: `
      Endpoint legacy para generar posts automáticamente.
      
      **Nota:** Este endpoint está marcado como legacy. 
      Se recomienda usar \`/api/generate-tech-post\` para mayor control y funcionalidad.
      
      **Funcionalidad:**
      - Genera un post con tema aleatorio
      - Proceso completamente automático
      - Sin parámetros de entrada
    `
  })
  @ApiResponse({
    status: 201,
    description: 'Post generado exitosamente',
    example: {
      message: 'Tech blog post generated successfully'
    }
  })
  @ApiResponse({
    status: 500,
    description: 'Error en la generación automática',
    example: {
      statusCode: 500,
      message: 'Error in API post generation: Automation failed',
      error: 'Internal Server Error'
    }
  })
  async generatePost() {
    this.logger.log('API request to generate post received (legacy endpoint)');
    try {
      await this.automatorService.automateTechBlogGeneration();
      this.logger.log('Post generation via API completed successfully');
      return { message: 'Tech blog post generated successfully' };
    } catch (error) {
      this.logger.error(`Error in API post generation: ${error.message}`);
      throw error;
    }
  }
}
