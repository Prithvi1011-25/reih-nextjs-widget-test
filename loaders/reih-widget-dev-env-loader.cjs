const WIDGET_DEV_APP_URL =
  "https://reimaginehome-embed-widget-app-git-dev-styldod.vercel.app";
const WIDGET_DEV_API_BASE_URL =
  "https://oetb78o6i5.execute-api.us-west-2.amazonaws.com/dev";
const WIDGET_PROD_APP_URL = "https://widget.styldod.com";
const WIDGET_PROD_API_BASE_URL =
  "https://oetb78o6i5.execute-api.us-west-2.amazonaws.com/prod";

/** Rewrites reimaginehome-widget prod URLs to dev at bundle time */
module.exports = function reihWidgetDevEnvLoader(source) {
  return source
    .replaceAll(WIDGET_PROD_API_BASE_URL, WIDGET_DEV_API_BASE_URL)
    .replaceAll(WIDGET_PROD_APP_URL, WIDGET_DEV_APP_URL)
    .replace('return "prod"', 'return "dev"');
};
