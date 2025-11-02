// transform-all.js - Transform all raw data files into final JSONL format
import fs from "fs";
import { transformProject } from "./src/transform.js";
import { logger } from "./src/utils.js";

(async () => {
  logger.info("🔄 Starting transformation of raw data files...\n");

  // Check if raw directory exists
  if (!fs.existsSync("./data/raw")) {
    logger.error("❌ No raw data directory found. Please run the scraper first.");
    process.exit(1);
  }

  // Get all raw files
  const rawFiles = fs.readdirSync("./data/raw");
  
  if (rawFiles.length === 0) {
    logger.error("❌ No raw data files found. Please run the scraper first.");
    process.exit(1);
  }

  // Extract unique project keys from filenames (e.g., "SPARK_page_0.json" -> "SPARK")
  const projects = [...new Set(
    rawFiles
      .filter(f => f.endsWith('.json'))
      .map(f => f.split('_page_')[0])
  )];

  logger.info(`📦 Found raw data for projects: ${projects.join(', ')}\n`);

  // Transform each project
  for (const project of projects) {
    try {
      logger.info(`🔄 Transforming ${project}...`);
      transformProject(project);
      logger.info(`✅ ${project} transformation complete!\n`);
    } catch (error) {
      logger.error(`❌ Failed to transform ${project}: ${error.message}`);
    }
  }

  logger.info("✅ All transformations complete!");
})();

