import { Tool } from "@/types/tool";
import { KeySquareIcon, LinkIcon, QrCodeIcon, ShellIcon } from "lucide-react";

export const tools: Tool[] = [
  {
    name: "String comparator",
    description: "Compare two strings and find the differences between them.",
    slug: "string-comparator",
    category: "String",
    icon: ShellIcon,
    keywords: [
      "string",
      "comparator",
      "diff",
      "compare",
      "string comparison",
      "string diff",
      "string compare",
      "string comparison tool",
    ],
    createdAt: "2026-09-07",
    updatedAt: "2026-09-07",
  },
  {
    name: "Password generator",
    description:
      "Generate strong and secure passwords with ease using our password generator tool.",
    slug: "password-generator",
    category: "General",
    keywords: [
      "password",
      "generator",
      "strong password",
      "secure password",
      "password generator tool",
      "random password generator",
    ],
    icon: KeySquareIcon,
    createdAt: "2026-09-07",
    updatedAt: "2026-09-07",
  },
  {
    name: "QR code generator",
    description:
      "Create QR codes for URLs, text, and other data with our easy-to-use QR code generator.",
    slug: "qr-code-generator",
    category: "General",
    keywords: [
      "qr code",
      "generator",
      "qr code generator tool",
      "create qr code",
      "generate qr code",
      "qr code generator online",
    ],
    icon: QrCodeIcon,
    createdAt: "2026-09-09",
    updatedAt: "2026-09-09",
  },
  {
    name: "URL sanitizer",
    description:
      "Clean, sanitize and remove invalid characters from URLs to ensure they are accessible.",
    slug: "url-sanitizer",
    category: "General",
    keywords: [
      "url sanitizer",
      "url cleaner",
      "url validation",
      "link sanitizer",
      "link sanitization",
      "link cleaner tool",
    ],
    icon: LinkIcon,
    createdAt: "2026-11-18",
    updatedAt: "2026-11-18",
  },
];
