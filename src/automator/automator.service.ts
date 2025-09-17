import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ConfigService } from '@nestjs/config';
import { GeminiService } from '../gemini/gemini.service';
import { WordpressService } from '../wordpress/wordpress.service';

@Injectable()
export class AutomatorService {
  private readonly logger = new Logger(AutomatorService.name);
  private readonly automationEnabled: boolean;
  private readonly automationIntervalHours: number;
  private readonly maxPostsPerDay: number;
  private postsGeneratedToday: number = 0;
  private lastResetDate: string = new Date().toDateString();

  constructor(
    private geminiService: GeminiService,
    private wordpressService: WordpressService,
    private configService: ConfigService,
  ) {
    this.automationEnabled = this.configService.get<boolean>('AUTOMATION_ENABLED', true);
    this.automationIntervalHours = this.configService.get<number>('AUTOMATION_INTERVAL_HOURS', 24);
    this.maxPostsPerDay = this.configService.get<number>('AUTOMATION_MAX_POSTS_PER_DAY', 3);
    
    this.logger.log(`Automation configured - Enabled: ${this.automationEnabled}, Interval: ${this.automationIntervalHours}h, Max posts/day: ${this.maxPostsPerDay}`);
  }

  @Cron('0 0 * * * *') // Cada hora para verificar límites diarios
  async checkDailyLimits() {
    const today = new Date().toDateString();
    if (this.lastResetDate !== today) {
      this.postsGeneratedToday = 0;
      this.lastResetDate = today;
      this.logger.log(`Daily post counter reset. New day: ${today}`);
    }
  }

  // Cron dinámico basado en configuración
  private getCronExpression(): string {
    if (this.automationIntervalHours >= 24) {
      // Si es 24 horas o más, ejecutar una vez al día
      return '0 0 0 * * *'; // Medianoche
    } else if (this.automationIntervalHours >= 1) {
      // Si es 1 hora o más, ejecutar cada X horas
      return `0 0 */${this.automationIntervalHours} * * *`;
    } else {
      // Si es menos de 1 hora, ejecutar cada 30 minutos
      return '0 */30 * * * *';
    }
  }

  async automateTechBlogGeneration() {
    // Verificar si la automatización está habilitada
    if (!this.automationEnabled) {
      this.logger.log('Automation is disabled. Skipping post generation.');
      return;
    }

    // Verificar límites diarios
    this.checkDailyLimits();
    if (this.postsGeneratedToday >= this.maxPostsPerDay) {
      this.logger.log(`Daily post limit reached (${this.maxPostsPerDay}). Skipping post generation.`);
      return;
    }

    this.logger.log('Starting automated tech blog post generation');
    try {
      // Generar un post de tecnología usando Gemini
      const blogPost = await this.geminiService.generateTechBlogPost();

      this.logger.log(`Generated blog post: ${blogPost.title}`);

      // Crear el post en WordPress con todos los metadatos
      const createdPost = await this.wordpressService.createTechBlogPost(blogPost);

      // Incrementar contador de posts del día
      this.postsGeneratedToday++;

      this.logger.log(`Tech blog post created successfully: ${createdPost.id} - ${blogPost.title}`);
      this.logger.log(`Category: ${blogPost.category}`);
      this.logger.log(`Tags: ${blogPost.tags.join(', ')}`);
      this.logger.log(`Posts generated today: ${this.postsGeneratedToday}/${this.maxPostsPerDay}`);

      return {
        success: true,
        postId: createdPost.id,
        title: blogPost.title,
        category: blogPost.category,
        tags: blogPost.tags,
        url: createdPost.link,
        postsGeneratedToday: this.postsGeneratedToday,
        maxPostsPerDay: this.maxPostsPerDay
      };
    } catch (error) {
      this.logger.error(`Error in automated tech blog generation: ${error.message}`);
      throw error;
    }
  }

  // Método para generar un post manualmente con un tema específico
  async generateManualTechPost(topic?: string) {
    this.logger.log(`Generating manual tech blog post for topic: ${topic || 'random'}`);
    try {
      const blogPost = await this.geminiService.generateTechBlogPost(topic);

      this.logger.log(`Generated manual blog post: ${blogPost.title}`);

      const createdPost = await this.wordpressService.createTechBlogPost(blogPost);

      this.logger.log(`Manual tech blog post created successfully: ${createdPost.id} - ${blogPost.title}`);

      return {
        success: true,
        postId: createdPost.id,
        title: blogPost.title,
        category: blogPost.category,
        tags: blogPost.tags,
        url: createdPost.link
      };
    } catch (error) {
      this.logger.error(`Error in manual tech blog generation: ${error.message}`);
      throw error;
    }
  }
}
