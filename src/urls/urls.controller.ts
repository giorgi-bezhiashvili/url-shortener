import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UrlsService } from './urls.service';
@Controller('urls')
export class UrlsController {
  constructor(private readonly urlsService: UrlsService) {}
  @Get(':url')
  returnShortenedUrl(@Param('url') url: string) {
    const returnShortened = this.urlsService.returnShortened(url);
    return returnShortened;
  }
  @Post()
  createUrl(@Body(`url`) url: string) {
    const shortened = this.urlsService.create(url);
    return shortened;
  }
}
