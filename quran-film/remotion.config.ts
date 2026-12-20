// See all configuration options: https://remotion.dev/docs/config
import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// للبيئات التي لا تستطيع تنزيل Chrome: حدد مسار متصفح محلي عبر متغير البيئة
if (process.env.REMOTION_BROWSER) {
  Config.setBrowserExecutable(process.env.REMOTION_BROWSER);
}
