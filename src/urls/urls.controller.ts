import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Redirect,
  NotFoundException,
} from '@nestjs/common';
import { UrlsService } from './urls.service';

@Controller('urls')
export class UrlsController {
  constructor(private readonly urlsService: UrlsService) {}

  @Get(':url')
  @Redirect()
  async returnShortenedUrl(@Param('url') url: string) {
    const result = await this.urlsService.returnShortened(url);

    if (!result) {
      throw new NotFoundException('Shortened URL not found');
    }

    return { url: result.url, statusCode: 302 };
  }

  @Post()
  async createUrl(@Body('url') url: string) {
    const shortened = await this.urlsService.create(url);
    return shortened;
  }
}
