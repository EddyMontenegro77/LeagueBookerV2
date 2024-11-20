export class NewsModel {
    title: string;
    description: string;
    file?: File;
    isFeatured: number;
    creator: number;
  
    constructor(
      title: string,
      description: string,
      image: File,
      isFeatured: number,
      userId: number
    ) {
      this.title = title;
      this.description = description;
      this.file = image;
      this.isFeatured = isFeatured;
      this.creator = userId;
    }
  }
  