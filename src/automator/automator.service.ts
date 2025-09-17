import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { GeminiService } from '../gemini/gemini.service';
import { WordpressService } from '../wordpress/wordpress.service';

@Injectable()
export class AutomatorService {
  private readonly logger = new Logger(AutomatorService.name);

  constructor(
    private geminiService: GeminiService,
    private wordpressService: WordpressService,
  ) { }

  @Cron('0 */6 * * * *') // Cada 6 horas
  async automateTechBlogGeneration() {
    this.logger.log('Starting automated tech blog post generation');
    try {
      // Generar un post de tecnología usando Gemini
      const blogPost = await this.geminiService.generateTechBlogPost();

      this.logger.log(`Generated blog post: ${blogPost.title}`);

      // Crear el post en WordPress con todos los metadatos
      const createdPost = await this.wordpressService.createTechBlogPost(blogPost);

      this.logger.log(`Tech blog post created successfully: ${createdPost.id} - ${blogPost.title}`);
      this.logger.log(`Category: ${blogPost.category}`);
      this.logger.log(`Tags: ${blogPost.tags.join(', ')}`);

    } catch (error) {
      this.logger.error(`Error in tech blog automation: ${error.message}`);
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
