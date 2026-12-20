import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const SERIF = "Amiri"; // للتعليق والنصوص الأدبية
export const KUFI = "Noto Kufi Arabic"; // للعناوين والشعار

loadFont({ family: SERIF, url: staticFile("fonts/amiri-400.woff2"), weight: "400" });
loadFont({ family: SERIF, url: staticFile("fonts/amiri-700.woff2"), weight: "700" });
loadFont({ family: KUFI, url: staticFile("fonts/kufi-300.woff2"), weight: "300" });
loadFont({ family: KUFI, url: staticFile("fonts/kufi-500.woff2"), weight: "500" });
loadFont({ family: KUFI, url: staticFile("fonts/kufi-700.woff2"), weight: "700" });
