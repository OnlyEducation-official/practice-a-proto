import * as fs from "fs";
import * as path from "path";

interface FolderExportOptions {
  rootDir: string;
  outputFile?: string;
}

interface WalkOptions {
  ignoredFolders: Set<string>;
}

export default function exportFolderStructureToText(
  rootDir: string,
  outputFile: string = "folder_export.txt",
): void {
  const lines: string[] = [];

  // FOLDERS TO SKIP
  const ignoredFolders: Set<string> = new Set([
    "node_modules",
    ".git",
    "dist",
    "build",
    ".next",
    "coverage",
    ".turbo",
    ".vercel",
    ".idea",
    ".vscode",
  ]);

  // ONLY EXPORT THESE FILE TYPES
  const allowedExtensions: Set<string> = new Set([
    ".ts",
    ".tsx",
    ".js",
    ".jsx",
    ".json",
    ".css",
    ".scss",
    ".sass",
    ".html",
    ".md",
    ".txt",
    ".yml",
    ".yaml",
    ".env",
  ]);

  function walk(currentDir: string): void {
    const items: fs.Dirent[] = fs.readdirSync(currentDir, {
      withFileTypes: true,
    });

    const relativeDir: string = path.relative(rootDir, currentDir) || ".";

    lines.push("\n" + "=".repeat(100));
    lines.push(`FOLDER: ${relativeDir}`);
    lines.push("=".repeat(100));

    for (const item of items) {
      const fullPath: string = path.join(currentDir, item.name);
      const relativePath: string = path.relative(rootDir, fullPath);

      // HANDLE FOLDERS
      if (item.isDirectory()) {
        if (ignoredFolders.has(item.name)) continue;

        lines.push("\n" + "-".repeat(80));
        lines.push(`SUBFOLDER: ${relativePath}`);
        lines.push("-".repeat(80));

        walk(fullPath);
      }

      // HANDLE FILES
      else if (item.isFile()) {
        const ext = path.extname(item.name).toLowerCase();

        // SKIP NON-CODE FILES
        if (!allowedExtensions.has(ext)) {
          continue;
        }

        let content: string = "";

        try {
          content = fs.readFileSync(fullPath, "utf8");
        } catch (error: unknown) {
          content = `[Could not read file content: ${
            (error as Error).message
          }]`;
        }

        lines.push("\n" + "#".repeat(100));
        lines.push(`FILE NAME   : ${item.name}`);
        lines.push(`FILE PATH   : ${relativePath}`);
        lines.push("#".repeat(100));

        lines.push("FILE CONTENT START");
        lines.push(content);
        lines.push("FILE CONTENT END");

        lines.push("#".repeat(100));
      }
    }
  }

  walk(rootDir);

  fs.writeFileSync(outputFile, lines.join("\n"), "utf8");

  console.log(`Export completed: ${outputFile}`);
}

// EXPORT ONLY APP FOLDER
// exportFolderStructureToText("./app", "folder_app.txt");
exportFolderStructureToText("./components", "folder_components.txt");
