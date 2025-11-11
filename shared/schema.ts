import { pgTable, text, integer, boolean, timestamp, numeric } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const products = pgTable("products", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  productId: text("product_id").notNull().unique(),
  name: text("name").notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  brandId: text("brand_id"),
  categoryId: text("category_id"),
  subCategoryId: text("sub_category_id"),
  barcode: text("barcode"),
  skuId: text("sku_id"),
  description: text("description"),
  image: text("image"),
  imageMini: text("image_mini"),
  weight: numeric("weight", { precision: 10, scale: 2 }),
  unitOfWeight: text("unit_of_weight"),
  unitOfMeasurement: text("unit_of_measurement"),
  piecePerUom: integer("piece_per_uom"),
  gst: numeric("gst", { precision: 5, scale: 2 }),
  cess: numeric("cess", { precision: 5, scale: 2 }),
  hsnId: integer("hsn_id"),
  stock: integer("stock").notNull().default(10),
  isActive: boolean("is_active").notNull().default(true),
  isApproved: boolean("is_approved").default(false),
  calories: integer("calories"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertProductSchema = createInsertSchema(products, {
  id: z.number().optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
}).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertProduct = z.infer<typeof insertProductSchema>;

export type Product = {
  id: number;
  productId: string;
  name: string;
  price: string;
  brandId: string | null;
  categoryId: string | null;
  subCategoryId: string | null;
  barcode: string | null;
  skuId: string | null;
  description: string | null;
  image: string | null;
  imageMini: string | null;
  weight: string | null;
  unitOfWeight: string | null;
  unitOfMeasurement: string | null;
  piecePerUom: number | null;
  gst: string | null;
  cess: string | null;
  hsnId: number | null;
  stock: number;
  isActive: boolean;
  isApproved: boolean | null;
  calories: number | null;
  createdAt: Date;
  updatedAt: Date;
};

export const categories = pgTable("categories", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  categoryId: text("category_id").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertCategorySchema = createInsertSchema(categories, {
  id: z.number().optional(),
  createdAt: z.date().optional(),
}).omit({
  id: true,
  createdAt: true,
});

export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type Category = typeof categories.$inferSelect;

export const brands = pgTable("brands", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  brandId: text("brand_id").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertBrandSchema = createInsertSchema(brands, {
  id: z.number().optional(),
  createdAt: z.date().optional(),
}).omit({
  id: true,
  createdAt: true,
});

export type InsertBrand = z.infer<typeof insertBrandSchema>;
export type Brand = typeof brands.$inferSelect;

export const cartItems = pgTable("cart_items", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  sessionId: text("session_id").notNull(),
  productId: integer("product_id").notNull(),
  quantity: integer("quantity").notNull().default(1),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertCartItemSchema = createInsertSchema(cartItems, {
  id: z.number().optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
}).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertCartItem = z.infer<typeof insertCartItemSchema>;
export type CartItem = typeof cartItems.$inferSelect;
