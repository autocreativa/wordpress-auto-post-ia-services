import { Injectable, Logger } from '@nestjs/common';
import Parser from 'rss-parser';

@Injectable()
export class RssService {
  private readonly logger = new Logger(RssService.name);

  private parser = new Parser();

  async parseFeed(url: string) {
    this.logger.log(`Parsing RSS feed from URL: ${url}`);
    try {
      const feed = await this.parser.parseURL(url);
      this.logger.log(`RSS feed parsed successfully with ${feed.items.length} items`);
      return feed.items;
    } catch (error) {
      this.logger.error(`Error parsing RSS feed: ${error.message}`);
      throw new Error(`Error parsing RSS feed: ${error.message}`);
    }
  }
}
