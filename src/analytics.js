// Optional GA4, no analytics requests until the visitor opts in.
const id = (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
const configured = /^G-[A-Z0-9]+$/.test(id);
const key = 'growth-advisor-analytics-consent';
let allowed=false, loaded=false;
try { allowed=localStorage.getItem(key)==='yes'; } catch {}
const events = new Set(['business_brief_completed','sample_brief_used','ai_connect_started','ai_connect_completed','ai_connect_failed','growth_plan_started','growth_plan_generated','growth_plan_failed','first_plan_generated','growth_plan_copied','pdf_export_opened']);
function load(){
  if(!configured||!allowed)return;
  window['ga-disable-'+id]=false;
  if(loaded){window.gtag?.('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});return;}
  loaded=true;
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){window.dataLayer.push(arguments);};
  window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  window.gtag('js',new Date());
  window.gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:''});
  const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.append(script);
  window.gtag('event','page_view',{page_location:location.origin+location.pathname,page_referrer:''});
}
export function initAnalytics(){load();}
export function setAnalyticsConsent(value){
  allowed=!!value;try{localStorage.setItem(key,allowed?'yes':'no');}catch{}
  if(allowed)load();else if(configured){window['ga-disable-'+id]=true;window.gtag?.('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});}
}
export function analyticsStatus(){return !configured?'Analytics is not configured for this deployment. No GA4 requests are made.':allowed?'Optional analytics is enabled. You can turn it off at any time.':'Optional analytics is off. You can choose to enable it.';}
export function track(name){if(configured&&allowed&&events.has(name)){window.gtag?.('event',name,{page_location:location.origin+location.pathname,page_referrer:''});}}
