import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import * as crypto from 'crypto';
import { Model } from 'mongoose';
import { Url, UrlDocument } from './schemas/urls.schemas';

export interface UrlEntry {
  url: string;
  randomSeq: string;
  clickCount: number;
}

@Injectable()
export class UrlsService {
  constructor(
    @InjectModel(Url.name) private readonly urlModel: Model<UrlDocument>,
  ) {}

  async returnShortened(
    shortenedCode: string,
  ): Promise<{ url: string; clickCount: number } | null> {
    const result = await this.urlModel
      .findOneAndUpdate(
        { randomSeq: shortenedCode },
        { $inc: { clickCount: 1 } },
        { returnDocument: 'after' },
      )
      .exec();

    if (result) {
      return {
        url: result.url,
        clickCount: result.clickCount,
      };
    }
    return null;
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
