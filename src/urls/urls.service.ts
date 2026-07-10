import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose'; // 1. Added missing import
import * as crypto from 'crypto'; // 2. Updated for strict TS config
import { Model } from 'mongoose';
import { Url, UrlDocument } from './schemas/urls.schemas';

export interface UrlEntry {
  url: string;
  randomSeq: string;
}

@Injectable()
export class UrlsService {
  constructor(
    @InjectModel(Url.name) private readonly urlModel: Model<UrlDocument>,
  ) {}
  async returnShortened(shortenedCode: string): Promise<string | null> {
    const result = await this.urlModel
      .findOne({ randomSeq: shortenedCode })
      .exec();
    return result ? result.url : null;
  }
  async create(url: string): Promise<UrlDocument> {
    const randomSeq = crypto.randomBytes(2).toString('hex');

    const newUrl = new this.urlModel({
      url,
      randomSeq,
    });
    return await newUrl.save();
  }
}
