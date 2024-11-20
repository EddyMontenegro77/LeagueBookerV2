export class NewDTO {
    private constructor(
        public readonly title: string,
        public readonly description: string,
        public readonly creator: number,
        public readonly imageUrl?: string,
        public readonly isFeatured: boolean = false
    ) {}

    static create(object: { [key: string]: any }): [string?, NewDTO?] {
        const { title, description, imageUrl, creator, isFeatured = false } = object;
        console.log(object)
        if (!title) return ['Missing title'];
        if (title.length <= 5) return ['Title must be greater than 5 characters'];
        if (!description) return ['Missing description'];
        if (description.length <= 5) return ['Description must be greater than 5 characters'];
        //if (typeof creator !== 'number') return ['Invalid creator must be a number'];
        if (creator<=0) return ['Invalid creator must be positive'] ;
        //if (typeof isFeatured !== 'boolean') return ['Invalid value for isFeatured'];

        return [undefined, new NewDTO(title, description, creator,imageUrl, isFeatured)];
    }
    }