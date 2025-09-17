import { Injectable, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import FormData from 'form-data';
import { BlogPost } from '../gemini/gemini.service';

@Injectable()
export class WordpressService {
  private readonly logger = new Logger(WordpressService.name);
  private readonly wordpressUrl: string;
  private readonly authHeader: string;

  constructor(private configService: ConfigService) {
    this.wordpressUrl = this.configService.get<string>('WORDPRESS_URL')!;
    const user = this.configService.get<string>('WORDPRESS_USER')!;
    const password = this.configService.get<string>('WORDPRESS_PASSWORD')!;
    const credentials = Buffer.from(`${user}:${password}`).toString('base64');
    this.authHeader = `Basic ${credentials}`;
    this.logger.log('WordPress service initialized with URL: ' + this.wordpressUrl);
  }

  async createTechBlogPost(blogPost: BlogPost): Promise<any> {
    this.logger.log(`Creating tech blog post with title: ${blogPost.title}`);
    try {
      // Obtener o crear categoría
      const categoryId = await this.getOrCreateCategory(blogPost.category);

      // Obtener o crear etiquetas
      const tagIds = await this.getOrCreateTags(blogPost.tags);

      // Generar imagen destacada
      const featuredImageId = await this.generateFeaturedImage(blogPost.featuredImagePrompt);

      const response = await axios.post(
        `${this.wordpressUrl}/wp-json/wp/v2/posts`,
        {
          title: blogPost.title,
          content: blogPost.content,
          excerpt: blogPost.excerpt,
          status: 'publish',
          categories: [categoryId],
          tags: tagIds,
          featured_media: featuredImageId,
          meta: {
            _yoast_wpseo_title: blogPost.title,
            _yoast_wpseo_metadesc: blogPost.excerpt,
          }
        },
        {
          headers: {
            Authorization: this.authHeader,
            'Content-Type': 'application/json',
          },
        },
      );
      this.logger.log(`Tech blog post created successfully with ID: ${response.data.id}`);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message;
      this.logger.error(`Error creating WordPress post: ${errorMsg}`);
      throw new HttpException(
        `Error creating WordPress post: ${errorMsg}`,
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async createPost(title: string, content: string): Promise<any> {
    this.logger.log(`Creating post with title: ${title}`);
    try {
      const response = await axios.post(
        `${this.wordpressUrl}/wp-json/wp/v2/posts`,
        {
          title,
          content,
          status: 'publish',
        },
        {
          headers: {
            Authorization: this.authHeader,
            'Content-Type': 'application/json',
          },
        },
      );
      this.logger.log(`Post created successfully with ID: ${response.data.id}`);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message;
      this.logger.error(`Error creating WordPress post: ${errorMsg}`);
      throw new HttpException(
        `Error creating WordPress post: ${errorMsg}`,
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  private async getOrCreateCategory(categoryName: string): Promise<number> {
    try {
      // Buscar categoría existente
      const searchResponse = await axios.get(
        `${this.wordpressUrl}/wp-json/wp/v2/categories?search=${encodeURIComponent(categoryName)}`,
        {
          headers: {
            Authorization: this.authHeader,
          },
        },
      );

      if (searchResponse.data.length > 0) {
        this.logger.log(`Found existing category: ${categoryName}`);
        return searchResponse.data[0].id;
      }

      // Crear nueva categoría
      const createResponse = await axios.post(
        `${this.wordpressUrl}/wp-json/wp/v2/categories`,
        {
          name: categoryName,
          slug: categoryName.toLowerCase().replace(/\s+/g, '-'),
        },
        {
          headers: {
            Authorization: this.authHeader,
            'Content-Type': 'application/json',
          },
        },
      );

      this.logger.log(`Created new category: ${categoryName} with ID: ${createResponse.data.id}`);
      return createResponse.data.id;
    } catch (error) {
      this.logger.error(`Error handling category ${categoryName}: ${error.message}`);
      return 1; // Categoría por defecto
    }
  }

  private async getOrCreateTags(tagNames: string[]): Promise<number[]> {
    const tagIds: number[] = [];

    for (const tagName of tagNames) {
      try {
        // Buscar etiqueta existente
        const searchResponse = await axios.get(
          `${this.wordpressUrl}/wp-json/wp/v2/tags?search=${encodeURIComponent(tagName)}`,
          {
            headers: {
              Authorization: this.authHeader,
            },
          },
        );

        if (searchResponse.data.length > 0) {
          this.logger.log(`Found existing tag: ${tagName}`);
          tagIds.push(searchResponse.data[0].id);
          continue;
        }

        // Crear nueva etiqueta
        const createResponse = await axios.post(
          `${this.wordpressUrl}/wp-json/wp/v2/tags`,
          {
            name: tagName,
            slug: tagName.toLowerCase().replace(/\s+/g, '-'),
          },
          {
            headers: {
              Authorization: this.authHeader,
              'Content-Type': 'application/json',
            },
          },
        );

        this.logger.log(`Created new tag: ${tagName} with ID: ${createResponse.data.id}`);
        tagIds.push(createResponse.data.id);
      } catch (error) {
        this.logger.error(`Error handling tag ${tagName}: ${error.message}`);
        // Continuar con las siguientes etiquetas
      }
    }

    return tagIds;
  }

  private async generateFeaturedImage(imagePrompt: string): Promise<number | null> {
    try {
      this.logger.log(`Generating featured image for prompt: ${imagePrompt}`);

      // Obtener una imagen de Pexels basada en keywords
      const keywords = this.extractKeywordsFromPrompt(imagePrompt);
      const pexelsImageUrl = await this.getPexelsImage(keywords);

      this.logger.log(`Using Pexels image URL: ${pexelsImageUrl}`);

      // Descargar la imagen
      const imageResponse = await axios.get(pexelsImageUrl, {
        responseType: 'arraybuffer',
        timeout: 15000
      });

      // Crear FormData para enviar el archivo
      const form = new FormData();

      // Agregar el archivo al FormData
      form.append('file', imageResponse.data, {
        filename: 'featured-image.jpg',
        contentType: 'image/jpeg'
      });

      // Agregar metadatos
      form.append('title', 'Imagen destacada generada');
      form.append('alt_text', imagePrompt);
      form.append('caption', `Imagen generada para: ${imagePrompt}`);
      form.append('description', imagePrompt);

      // Subir la imagen usando FormData
      const mediaResponse = await axios.post(
        `${this.wordpressUrl}/wp-json/wp/v2/media`,
        form,
        {
          headers: {
            Authorization: this.authHeader,
            ...form.getHeaders()
          },
        },
      );

      this.logger.log(`Featured image uploaded with ID: ${mediaResponse.data.id}`);
      return mediaResponse.data.id;

    } catch (error) {
      this.logger.error(`Error generating featured image: ${error.message}`);

      // Fallback: intentar con una imagen más simple
      try {
        this.logger.log('Trying fallback image generation...');
        const fallbackImageUrl = 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800&h=600';

        const fallbackImageResponse = await axios.get(fallbackImageUrl, {
          responseType: 'arraybuffer',
          timeout: 15000
        });

        const fallbackForm = new FormData();

        fallbackForm.append('file', fallbackImageResponse.data, {
          filename: 'fallback-image.jpg',
          contentType: 'image/jpeg'
        });

        fallbackForm.append('title', 'Imagen destacada - Tecnología');
        fallbackForm.append('alt_text', 'Imagen de tecnología');
        fallbackForm.append('caption', 'Imagen de tecnología generada automáticamente');

        const fallbackResponse = await axios.post(
          `${this.wordpressUrl}/wp-json/wp/v2/media`,
          fallbackForm,
          {
            headers: {
              Authorization: this.authHeader,
              ...fallbackForm.getHeaders()
            },
          },
        );

        this.logger.log(`Fallback image uploaded with ID: ${fallbackResponse.data.id}`);
        return fallbackResponse.data.id;
      } catch (fallbackError) {
        this.logger.error(`Fallback image generation also failed: ${fallbackError.message}`);
        this.logger.log('Skipping featured image generation, continuing with post creation');
        return null;
      }
    }
  }

  private getFilenameFromUrl(url: string): string {
    // Extraer el nombre del archivo de la URL
    const urlParts = url.split('/');
    const filename = urlParts[urlParts.length - 1];

    // Si no tiene extensión, agregar .jpg
    if (!filename.includes('.')) {
      return 'featured-image.jpg';
    }

    return filename;
  }

  private async updateImageInfo(imageId: number, imagePrompt: string): Promise<void> {
    try {
      await axios.post(
        `${this.wordpressUrl}/wp-json/wp/v2/media/${imageId}`,
        {
          alt_text: imagePrompt,
          caption: `Imagen generada para: ${imagePrompt}`,
          description: imagePrompt,
        },
        {
          headers: {
            Authorization: this.authHeader,
            'Content-Type': 'application/json',
          },
        },
      );

      this.logger.log(`Image info updated for ID: ${imageId}`);
    } catch (error) {
      this.logger.error(`Error updating image info: ${error.message}`);
      // No fallar si no se puede actualizar la información
    }
  }

  private async getPexelsImage(keywords: string): Promise<string> {
    // URLs de imágenes de Pexels predefinidas para diferentes categorías tecnológicas
    const pexelsImages = {
      'technology,digital,innovation': 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'ai,artificial-intelligence,data': 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'mobile,app,software': 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'blockchain,crypto,security': 'https://images.pexels.com/photos/6801642/pexels-photo-6801642.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'cloud,network,iot': 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'robot,automation,machine': 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'virtual,reality,vr': 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'gaming,game,esports': 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'startup,innovation': 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=600'
    };

    // Buscar la imagen más apropiada basada en las keywords
    for (const [key, url] of Object.entries(pexelsImages)) {
      if (keywords.includes(key.split(',')[0])) {
        return url;
      }
    }

    // Si no encuentra una coincidencia específica, usar la imagen por defecto
    return pexelsImages['technology,digital,innovation'];
  }

  private extractKeywordsFromPrompt(prompt: string): string {
    // Extraer palabras clave relevantes del prompt para la búsqueda de imágenes
    const techKeywords = [
      'technology', 'computer', 'digital', 'ai', 'artificial-intelligence',
      'data', 'analytics', 'cloud', 'iot', 'internet', 'network',
      'mobile', 'app', 'software', 'programming', 'code',
      'blockchain', 'crypto', 'security', 'cyber', 'hacking',
      'robot', 'automation', 'machine', 'learning', 'neural',
      'virtual', 'reality', 'augmented', 'vr', 'ar',
      'gaming', 'game', 'esports', 'startup', 'innovation'
    ];

    const promptLower = prompt.toLowerCase();
    const foundKeywords = techKeywords.filter(keyword =>
      promptLower.includes(keyword) || promptLower.includes(keyword.replace('-', ' '))
    );

    // Si no encontramos palabras clave específicas, usar términos generales
    if (foundKeywords.length === 0) {
      return 'technology,digital,innovation';
    }

    // Retornar las primeras 3 palabras clave encontradas
    return foundKeywords.slice(0, 3).join(',');
  }
}
