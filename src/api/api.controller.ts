import { Controller, Post, Body, Logger, Get } from '@nestjs/common';
import { AutomatorService } from '../automator/automator.service';
import { GeminiService } from '../gemini/gemini.service';

@Controller('api')
export class ApiController {
  private readonly logger = new Logger(ApiController.name);

  constructor(
    private automatorService: AutomatorService,
    private geminiService: GeminiService,
  ) { }

  @Post('generate-tech-post')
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
