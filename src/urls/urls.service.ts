import { Injectable } from '@nestjs/common';
import crypto from 'crypto';

export interface UrlEntry {
  url: string;
  randomSeq: string;
}

@Injectable()
export class UrlsService {
  private readonly db: UrlEntry[] = [];

  constructor() {}

  returnShortened(shortenedCode: string) {
    const result = this.db.find((item) => item.randomSeq === shortenedCode);
    return result ? result.url : undefined;
  }

  create(url: string) {
    const randomSeq = crypto.randomBytes(2).toString('hex');
    const FullToShortened: UrlEntry = {
      url,
      randomSeq,
    };
    this.db.push(FullToShortened);
    console.log(this.db);
    return FullToShortened;
  }
}
