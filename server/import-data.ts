import { db } from "./db";
import { products, categories, brands } from "@shared/schema";
import * as fs from "fs";
import * as path from "path";

interface RawProduct {
  product_id: string;
  product_name: string;
  product_price: number;
  brand_id: string;
  category_id: string;
  sub_category_id?: string;
  barcode?: string;
  sku_id?: string;
  description?: string;
  image?: string;
  image_mini?: string;
  weight?: number;
  unit_of_weight?: string;
  unit_of_measurement?: string;
  piece_per_uom?: number;
  gst?: string;
  cess?: string;
  hsn_id?: number;
  is_active?: boolean;
  is_approved?: boolean;
  calories?: number;
}

async function importData() {
  console.log("Starting data import...");
  
  const filePath = path.join(process.cwd(), "attached_assets", "data_1762843306337.json");
  const rawData = fs.readFileSync(filePath, "utf-8");
  const rawProducts: RawProduct[] = JSON.parse(rawData);
  
  console.log(`Found ${rawProducts.length} products to import`);
  
  const uniqueCategories = new Map<string, string>();
  const uniqueBrands = new Map<string, string>();
  
  for (const product of rawProducts) {
    if (product.category_id && !uniqueCategories.has(product.category_id)) {
      uniqueCategories.set(product.category_id, `Category ${product.category_id}`);
    }
    if (product.brand_id && !uniqueBrands.has(product.brand_id)) {
      uniqueBrands.set(product.brand_id, `Brand ${product.brand_id}`);
    }
  }
  
  console.log(`Importing ${uniqueCategories.size} categories...`);
  for (const [categoryId, name] of uniqueCategories.entries()) {
    await db.insert(categories).values({
      categoryId,
      name,
      isActive: true,
    }).onConflictDoNothing();
  }
  
  console.log(`Importing ${uniqueBrands.size} brands...`);
  for (const [brandId, name] of uniqueBrands.entries()) {
    await db.insert(brands).values({
      brandId,
      name,
      isActive: true,
    }).onConflictDoNothing();
  }
  
  console.log(`Importing ${rawProducts.length} products...`);
  let importedCount = 0;
  let skippedCount = 0;
  
  for (const rawProduct of rawProducts) {
    try {
      await db.insert(products).values({
        productId: rawProduct.product_id,
        name: rawProduct.product_name || `Product ${rawProduct.product_id}`,
        price: rawProduct.product_price?.toString() || "0",
        brandId: rawProduct.brand_id,
        categoryId: rawProduct.category_id,
        subCategoryId: rawProduct.sub_category_id,
        barcode: rawProduct.barcode || null,
        skuId: rawProduct.sku_id || null,
        description: rawProduct.description || null,
        image: rawProduct.image || null,
        imageMini: rawProduct.image_mini || null,
        weight: rawProduct.weight?.toString() || null,
        unitOfWeight: rawProduct.unit_of_weight || null,
        unitOfMeasurement: rawProduct.unit_of_measurement || null,
        piecePerUom: rawProduct.piece_per_uom || 1,
        gst: rawProduct.gst || "0",
        cess: rawProduct.cess || "0",
        hsnId: rawProduct.hsn_id || null,
        stock: Math.floor(Math.random() * 100) + 10,
        isActive: rawProduct.is_active !== false,
        isApproved: rawProduct.is_approved || false,
        calories: rawProduct.calories || null,
      }).onConflictDoNothing();
      
      importedCount++;
      
      if (importedCount % 100 === 0) {
        console.log(`Imported ${importedCount} products...`);
      }
    } catch (error) {
      skippedCount++;
      console.error(`Error importing product ${rawProduct.product_id}:`, error);
    }
  }
  
  console.log(`\nData import complete!`);
  console.log(`- Imported: ${importedCount} products`);
  console.log(`- Skipped: ${skippedCount} products`);
  console.log(`- Categories: ${uniqueCategories.size}`);
  console.log(`- Brands: ${uniqueBrands.size}`);
}

importData()
  .then(() => {
    console.log("Import successful");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Import failed:", error);
    process.exit(1);
  });
