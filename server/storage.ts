import { 
  type Category, 
  type Product, 
  type CartItem, 
  type Order, 
  type Review,
  type InsertCategory, 
  type InsertProduct, 
  type InsertCartItem, 
  type InsertOrder, 
  type InsertReview 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Categories
  getCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;

  // Products
  getProducts(categorySlug?: string): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | undefined>;
  getProductById(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  searchProducts(query: string): Promise<Product[]>;

  // Cart
  getCartItems(sessionId: string): Promise<(CartItem & { product: Product })[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: string, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: string): Promise<void>;
  clearCart(sessionId: string): Promise<void>;

  // Orders
  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;

  // Reviews
  getProductReviews(productId: string): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
}

export class MemStorage implements IStorage {
  private categories: Map<string, Category>;
  private products: Map<string, Product>;
  private cartItems: Map<string, CartItem>;
  private orders: Map<string, Order>;
  private reviews: Map<string, Review>;

  constructor() {
    this.categories = new Map();
    this.products = new Map();
    this.cartItems = new Map();
    this.orders = new Map();
    this.reviews = new Map();
    
    this.seedData();
  }

  private seedData() {
    // Seed categories
    const categoriesData = [
      { name: "Chains", slug: "chains", description: "Elegant sterling silver chains", imageUrl: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },
      { name: "Rings", slug: "rings", description: "Beautiful sterling silver rings", imageUrl: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },
      { name: "Earrings", slug: "earrings", description: "Delicate sterling silver earrings", imageUrl: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },
      { name: "Necklaces", slug: "necklaces", description: "Stunning sterling silver necklaces", imageUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },
      { name: "Bracelets", slug: "bracelets", description: "Traditional sterling silver bracelets", imageUrl: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },
      { name: "Anklets", slug: "anklets", description: "Elegant sterling silver anklets", imageUrl: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },
    ];

    categoriesData.forEach((cat) => {
      const category: Category = {
        id: randomUUID(),
        ...cat,
        createdAt: new Date(),
      };
      this.categories.set(category.id, category);
    });

    // Seed products
    const productsData = [
      {
        name: "Colorful Gemstone Rings Collection",
        slug: "colorful-gemstone-rings",
        description: "Stunning 925 sterling silver rings with premium gemstones - Available in Pink Ruby, Blue Sapphire, Clear Crystal, and Green Emerald",
        price: "3200.00",
        originalPrice: "3800.00",
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "rings")?.id || null,
        imageUrl: "colorful-gemstone-rings.webp",
        isFeatured: true,
        rating: "4.9",
        reviewCount: 28,
        specifications: "925 Sterling Silver, Available in 4 gemstone colors, Adjustable sizing, CZ stones",
      },
      {
        name: "Premium Silver Ring Collection",
        slug: "premium-silver-rings",
        description: "Authentic handcrafted 925 sterling silver rings from our Salem showroom",
        price: "2800.00",
        originalPrice: "3200.00",
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "rings")?.id || null,
        imageUrl: "premium-silver-rings-1.jpeg",
        isFeatured: true,
        rating: "4.8",
        reviewCount: 22,
        specifications: "925 Sterling Silver, Multiple designs, Handcrafted in India",
      },
      {
        name: "Elegant Silver Ring Design",
        slug: "elegant-silver-ring",
        description: "Beautiful sterling silver ring featuring traditional Indian craftsmanship",
        price: "2600.00",
        originalPrice: "3000.00",
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "rings")?.id || null,
        imageUrl: "premium-silver-rings-2.jpeg",
        isFeatured: true,
        rating: "4.9",
        reviewCount: 16,
        specifications: "925 Sterling Silver, Adjustable size, Traditional design",
      },
      {
        name: "Premium Silver Chain",
        slug: "premium-silver-chain",
        description: "Elegant 925 sterling silver chain with intricate design",
        price: "3500.00",
        originalPrice: "4200.00",
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "chains")?.id || null,
        imageUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        isFeatured: true,
        rating: "4.8",
        reviewCount: 24,
        specifications: "925 Sterling Silver, 18-inch length, Lobster clasp",
      },
      {
        name: "Silver Drop Earrings",
        slug: "silver-drop-earrings",
        description: "Delicate 925 silver earrings with elegant design",
        price: "1850.00",
        originalPrice: "2100.00",
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "earrings")?.id || null,
        imageUrl: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        isFeatured: true,
        rating: "4.7",
        reviewCount: 12,
        specifications: "925 Sterling Silver, Butterfly back, Hypoallergenic",
      },
      {
        name: "Traditional Bracelet",
        slug: "traditional-bracelet",
        description: "Traditional Indian design in 925 sterling silver",
        price: "3200.00",
        originalPrice: "3800.00",
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "bracelets")?.id || null,
        imageUrl: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        isFeatured: true,
        rating: "4.9",
        reviewCount: 32,
        specifications: "925 Sterling Silver, Adjustable size, Traditional craftsmanship",
      },
      {
        name: "Designer Silver Necklace",
        slug: "designer-silver-necklace",
        description: "Contemporary design with traditional touch",
        price: "4500.00",
        originalPrice: "5200.00",
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "necklaces")?.id || null,
        imageUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        isFeatured: false,
        rating: "4.8",
        reviewCount: 15,
        specifications: "925 Sterling Silver, 20-inch length, Designer piece",
      },
      {
        name: "Classic Silver Anklet",
        slug: "classic-silver-anklet",
        description: "Traditional anklet with modern appeal",
        price: "2200.00",
        originalPrice: "2600.00",
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "anklets")?.id || null,
        imageUrl: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        isFeatured: false,
        rating: "4.6",
        reviewCount: 8,
        specifications: "925 Sterling Silver, Adjustable length, Traditional design",
      },
    ];

    productsData.forEach((prod) => {
      const product: Product = {
        id: randomUUID(),
        ...prod,
        images: prod.slug === "colorful-gemstone-rings" ? 
          [prod.imageUrl, prod.imageUrl, prod.imageUrl, prod.imageUrl] : 
          [prod.imageUrl],
        inStock: true,
        createdAt: new Date(),
      };
      this.products.set(product.id, product);
    });
  }

  // Categories
  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find(cat => cat.slug === slug);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const category: Category = {
      id: randomUUID(),
      ...insertCategory,
      description: insertCategory.description || null,
      imageUrl: insertCategory.imageUrl || null,
      createdAt: new Date(),
    };
    this.categories.set(category.id, category);
    return category;
  }

  // Products
  async getProducts(categorySlug?: string): Promise<Product[]> {
    let products = Array.from(this.products.values());
    
    if (categorySlug) {
      const category = await this.getCategoryBySlug(categorySlug);
      if (category) {
        products = products.filter(p => p.categoryId === category.id);
      }
    }
    
    return products;
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.isFeatured);
  }

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    return Array.from(this.products.values()).find(p => p.slug === slug);
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const product: Product = {
      id: randomUUID(),
      ...insertProduct,
      description: insertProduct.description || null,
      originalPrice: insertProduct.originalPrice || null,
      imageUrl: insertProduct.imageUrl || null,
      images: insertProduct.images || null,
      categoryId: insertProduct.categoryId || null,
      specifications: insertProduct.specifications || null,
      inStock: insertProduct.inStock ?? true,
      isFeatured: insertProduct.isFeatured ?? false,
      rating: insertProduct.rating ?? "5.0",
      reviewCount: insertProduct.reviewCount ?? 0,
      createdAt: new Date(),
    };
    this.products.set(product.id, product);
    return product;
  }

  async searchProducts(query: string): Promise<Product[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.products.values()).filter(p =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description?.toLowerCase().includes(lowerQuery)
    );
  }

  // Cart
  async getCartItems(sessionId: string): Promise<(CartItem & { product: Product })[]> {
    const items = Array.from(this.cartItems.values()).filter(item => item.sessionId === sessionId);
    const result = [];
    
    for (const item of items) {
      const product = this.products.get(item.productId!);
      if (product) {
        result.push({ ...item, product });
      }
    }
    
    return result;
  }

  async addToCart(insertItem: InsertCartItem): Promise<CartItem> {
    // Check if item already exists for this session
    const existingItem = Array.from(this.cartItems.values()).find(
      item => item.productId === insertItem.productId && item.sessionId === insertItem.sessionId
    );

    if (existingItem) {
      // Update quantity
      existingItem.quantity += (insertItem.quantity || 1);
      this.cartItems.set(existingItem.id, existingItem);
      return existingItem;
    }

    const cartItem: CartItem = {
      id: randomUUID(),
      ...insertItem,
      productId: insertItem.productId || null,
      quantity: insertItem.quantity || 1,
      createdAt: new Date(),
    };
    this.cartItems.set(cartItem.id, cartItem);
    return cartItem;
  }

  async updateCartItem(id: string, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (item) {
      item.quantity = quantity;
      this.cartItems.set(id, item);
      return item;
    }
    return undefined;
  }

  async removeFromCart(id: string): Promise<void> {
    this.cartItems.delete(id);
  }

  async clearCart(sessionId: string): Promise<void> {
    const itemsToDelete = Array.from(this.cartItems.entries())
      .filter(([_, item]) => item.sessionId === sessionId)
      .map(([id]) => id);
    
    itemsToDelete.forEach(id => this.cartItems.delete(id));
  }

  // Orders
  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const order: Order = {
      id: randomUUID(),
      ...insertOrder,
      customerEmail: insertOrder.customerEmail || null,
      status: insertOrder.status || "pending",
      createdAt: new Date(),
    };
    this.orders.set(order.id, order);
    return order;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  // Reviews
  async getProductReviews(productId: string): Promise<Review[]> {
    return Array.from(this.reviews.values()).filter(r => r.productId === productId);
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const review: Review = {
      id: randomUUID(),
      ...insertReview,
      productId: insertReview.productId || null,
      comment: insertReview.comment || null,
      createdAt: new Date(),
    };
    this.reviews.set(review.id, review);
    return review;
  }
}

export const storage = new MemStorage();
