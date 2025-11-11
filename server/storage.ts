import type { 
  Product, 
  InsertProduct, 
  Category, 
  InsertCategory,
  Brand,
  InsertBrand,
  CartItem,
  InsertCartItem
} from "@shared/schema";

export interface IStorage {
  getProducts(filters?: {
    categoryId?: string;
    brandId?: string;
    search?: string;
    isActive?: boolean;
    limit?: number;
    offset?: number;
  }): Promise<Product[]>;
  
  getProductById(id: number): Promise<Product | null>;
  getProductByProductId(productId: string): Promise<Product | null>;
  
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: number, product: Partial<InsertProduct>): Promise<Product | null>;
  deleteProduct(id: number): Promise<boolean>;
  
  getCategories(): Promise<Category[]>;
  getCategoryById(id: number): Promise<Category | null>;
  createCategory(category: InsertCategory): Promise<Category>;
  
  getBrands(): Promise<Brand[]>;
  getBrandById(id: number): Promise<Brand | null>;
  createBrand(brand: InsertBrand): Promise<Brand>;
  
  getCartItems(sessionId: string): Promise<(CartItem & { product: Product })[]>;
  addToCart(cartItem: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: number, quantity: number): Promise<CartItem | null>;
  removeFromCart(id: number): Promise<boolean>;
  clearCart(sessionId: string): Promise<boolean>;
  
  getProductStats(): Promise<{
    totalProducts: number;
    activeProducts: number;
    lowStockProducts: number;
    outOfStockProducts: number;
  }>;
}

import { db } from "./db";
import { products, categories, brands, cartItems } from "@shared/schema";
import { eq, and, ilike, or, sql } from "drizzle-orm";

export class DbStorage implements IStorage {
  async getProducts(filters?: {
    categoryId?: string;
    brandId?: string;
    search?: string;
    isActive?: boolean;
    limit?: number;
    offset?: number;
  }): Promise<Product[]> {
    const conditions = [];
    
    if (filters?.categoryId) {
      conditions.push(eq(products.categoryId, filters.categoryId));
    }
    if (filters?.brandId) {
      conditions.push(eq(products.brandId, filters.brandId));
    }
    if (filters?.search) {
      conditions.push(
        or(
          ilike(products.name, `%${filters.search}%`),
          ilike(products.barcode, `%${filters.search}%`),
          ilike(products.skuId, `%${filters.search}%`)
        )!
      );
    }
    if (filters?.isActive !== undefined) {
      conditions.push(eq(products.isActive, filters.isActive));
    }
    
    let query = db.select().from(products);
    
    if (conditions.length > 0) {
      query = query.where(and(...conditions)!);
    }
    
    if (filters?.limit) {
      query = query.limit(filters.limit);
    }
    if (filters?.offset) {
      query = query.offset(filters.offset);
    }
    
    const results = await query;
    return results.map(p => ({
      ...p,
      price: p.price.toString(),
      weight: p.weight?.toString() || null,
      gst: p.gst?.toString() || null,
      cess: p.cess?.toString() || null,
    }));
  }
  
  async getProductById(id: number): Promise<Product | null> {
    const result = await db.select().from(products).where(eq(products.id, id));
    if (!result[0]) return null;
    
    const p = result[0];
    return {
      ...p,
      price: p.price.toString(),
      weight: p.weight?.toString() || null,
      gst: p.gst?.toString() || null,
      cess: p.cess?.toString() || null,
    };
  }
  
  async getProductByProductId(productId: string): Promise<Product | null> {
    const result = await db.select().from(products).where(eq(products.productId, productId));
    if (!result[0]) return null;
    
    const p = result[0];
    return {
      ...p,
      price: p.price.toString(),
      weight: p.weight?.toString() || null,
      gst: p.gst?.toString() || null,
      cess: p.cess?.toString() || null,
    };
  }
  
  async createProduct(product: InsertProduct): Promise<Product> {
    const result = await db.insert(products).values(product).returning();
    const p = result[0];
    return {
      ...p,
      price: p.price.toString(),
      weight: p.weight?.toString() || null,
      gst: p.gst?.toString() || null,
      cess: p.cess?.toString() || null,
    };
  }
  
  async updateProduct(id: number, product: Partial<InsertProduct>): Promise<Product | null> {
    const result = await db
      .update(products)
      .set({ ...product, updatedAt: new Date() })
      .where(eq(products.id, id))
      .returning();
    
    if (!result[0]) return null;
    
    const p = result[0];
    return {
      ...p,
      price: p.price.toString(),
      weight: p.weight?.toString() || null,
      gst: p.gst?.toString() || null,
      cess: p.cess?.toString() || null,
    };
  }
  
  async deleteProduct(id: number): Promise<boolean> {
    const result = await db.delete(products).where(eq(products.id, id)).returning();
    return result.length > 0;
  }
  
  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories).where(eq(categories.isActive, true));
  }
  
  async getCategoryById(id: number): Promise<Category | null> {
    const result = await db.select().from(categories).where(eq(categories.id, id));
    return result[0] || null;
  }
  
  async createCategory(category: InsertCategory): Promise<Category> {
    const result = await db.insert(categories).values(category).returning();
    return result[0];
  }
  
  async getBrands(): Promise<Brand[]> {
    return await db.select().from(brands).where(eq(brands.isActive, true));
  }
  
  async getBrandById(id: number): Promise<Brand | null> {
    const result = await db.select().from(brands).where(eq(brands.id, id));
    return result[0] || null;
  }
  
  async createBrand(brand: InsertBrand): Promise<Brand> {
    const result = await db.insert(brands).values(brand).returning();
    return result[0];
  }
  
  async getCartItems(sessionId: string): Promise<(CartItem & { product: Product })[]> {
    const result = await db
      .select()
      .from(cartItems)
      .leftJoin(products, eq(cartItems.productId, products.id))
      .where(eq(cartItems.sessionId, sessionId));
    
    return result.map(row => ({
      ...row.cart_items,
      product: row.products!
    }));
  }
  
  async addToCart(cartItem: InsertCartItem): Promise<CartItem> {
    const existing = await db
      .select()
      .from(cartItems)
      .where(
        and(
          eq(cartItems.sessionId, cartItem.sessionId),
          eq(cartItems.productId, cartItem.productId)
        )!
      );
    
    if (existing.length > 0) {
      const result = await db
        .update(cartItems)
        .set({ 
          quantity: existing[0].quantity + cartItem.quantity,
          updatedAt: new Date()
        })
        .where(eq(cartItems.id, existing[0].id))
        .returning();
      return result[0];
    }
    
    const result = await db.insert(cartItems).values(cartItem).returning();
    return result[0];
  }
  
  async updateCartItem(id: number, quantity: number): Promise<CartItem | null> {
    const result = await db
      .update(cartItems)
      .set({ quantity, updatedAt: new Date() })
      .where(eq(cartItems.id, id))
      .returning();
    return result[0] || null;
  }
  
  async removeFromCart(id: number): Promise<boolean> {
    const result = await db.delete(cartItems).where(eq(cartItems.id, id)).returning();
    return result.length > 0;
  }
  
  async clearCart(sessionId: string): Promise<boolean> {
    await db.delete(cartItems).where(eq(cartItems.sessionId, sessionId));
    return true;
  }
  
  async getProductStats(): Promise<{
    totalProducts: number;
    activeProducts: number;
    lowStockProducts: number;
    outOfStockProducts: number;
  }> {
    const allProducts = await db.select().from(products);
    
    return {
      totalProducts: allProducts.length,
      activeProducts: allProducts.filter(p => p.isActive).length,
      lowStockProducts: allProducts.filter(p => p.stock > 0 && p.stock <= 10).length,
      outOfStockProducts: allProducts.filter(p => p.stock === 0).length,
    };
  }
}

export const storage = new DbStorage();
