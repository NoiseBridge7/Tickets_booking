const fs = require("fs");
const path = require("path");

const uiDir = path.join(__dirname, "src", "components", "ui");

// Regex: find imports like "package@1.2.3" and strip the @version part
const importFixRegex = /(["'])((?:@?[\w-]+\/?[\w-]*)(?:@\d+\.\d+\.\d+))\1/g;

// Known replacements for broken empty imports
const knownFixes = {
  'import { Slot } from "";': 'import { Slot } from "@radix-ui/react-slot";',
  'import * as DialogPrimitive from "";': 'import * as DialogPrimitive from "@radix-ui/react-dialog";',
  'import * as LabelPrimitive from "";': 'import * as LabelPrimitive from "@radix-ui/react-label";',
  'import * as SelectPrimitive from "";': 'import * as SelectPrimitive from "@radix-ui/react-select";',
  'import * as SeparatorPrimitive from "";': 'import * as SeparatorPrimitive from "@radix-ui/react-separator";',
};

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, "utf-8");
  let fixedContent = content;

  // Step 1: Fix @version style imports
  fixedContent = fixedContent.replace(importFixRegex, (match, quote, pkg) => {
    return `${quote}${pkg.split("@")[0]}${quote}`;
  });

  // Step 2: Fix known empty imports
  for (const [bad, good] of Object.entries(knownFixes)) {
    if (fixedContent.includes(bad)) {
      fixedContent = fixedContent.replace(bad, good);
    }
  }

  if (content !== fixedContent) {
    fs.writeFileSync(filePath, fixedContent, "utf-8");
    console.log(`✅ Fixed imports in: ${filePath}`);
  }
}

function walkDir(dir) {
  fs.readdirSync(dir).forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      walkDir(filePath);
    } else if (file.endsWith(".ts") || file.endsWith(".tsx")) {
      fixFile(filePath);
    }
  });
}

// Run on src/components/ui
walkDir(uiDir);

console.log("🎉 All UI component imports cleaned & repaired!");
