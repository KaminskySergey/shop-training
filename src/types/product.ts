export interface ProductReview {
    rating: number;
    comment: string;
    date: string; // ISO string
    reviewerName: string;
    reviewerEmail: string;
  }
  
  export interface ProductDimensions {
    width: number;
    height: number;
    depth: number;
  }
  
  export interface ProductMeta {
    createdAt: string; // ISO string
    updatedAt: string; // ISO string
    barcode: string;
    qrCode: string;
  }
  
  export interface IProduct {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    tags: string[];
    brand: string;
    sku: string;
    weight: number;
    dimensions: ProductDimensions;
    warrantyInformation: string;
    shippingInformation: string;
    availabilityStatus: string;
    reviews: ProductReview[];
    returnPolicy: string;
    minimumOrderQuantity: number;
    meta: ProductMeta;
    thumbnail: string;
    images: string[];
  }



 export interface IProductCard {
    id: number;
    title: string;
    thumbnail: string;     
    description: string;     
    rating: number;
    price: number;
  }

  export interface IProducts {
    products: IProductCard[],
    total: number,
    skip: number,
    limit: number,
    
  }