const publicRouteMetadata=[
  [/^\/faq(?:s)?$/,'FAQs','Ordering, customisation, delivery and exchanges at Haya Moon Abaya.'],
  [/^\/size-guide$/,'Size Guide','How to measure and choose your Haya Moon Abaya size.'],
  [/^\/returns$/,'Returns and Exchanges','Support for damaged or incorrect products and customised items.'],
  [/^\/customise$/,'Customise Your Own','Explore abayas from Haya Moon Abaya.'],
  [/^\/contact$/,'Contact Us','Contact Haya Moon Abaya through WhatsApp and Instagram.'],
  [/^\/$/,'A considered wardrobe','Discover the latest Haya Moon Abaya collection.'],
  [/^\/shop$/,'The collection','Explore considered pieces from Haya Moon Abaya.'],
  [/^\/search$/,'Search','Search Haya Moon Abaya collection.'],
  [/^\/collections(\/|$)/,'Collections','Explore collections from Haya Moon Abaya.'],
  [/^\/accessories(\/|$)/,'Accessories','Explore accessories from Haya Moon Abaya.'],
  [/^\/product\//,'Product','Discover a considered piece from Haya Moon Abaya.'],
  [/^\/about$/,'Our perspective','The point of view behind Haya Moon Abaya.'],
  [/^\/register$/,'Create an account','Create your Haya Moon Abaya account.'],
  [/^\/reset-password$/,'Choose a new password','Reset your Haya Moon Abaya account password.'],
  [/^\/login$/,'Sign in','Access your Haya Moon Abaya wardrobe.'],
  [/^\/auth$/,'Sign in','Access your Haya Moon Abaya wardrobe.'],
  [/^\/cart$/,'Shopping bag','Review the pieces in your Haya Moon Abaya bag.'],
  [/^\/checkout$/,'Checkout','Complete your Haya Moon Abaya order.'],
  [/^\/order-confirmation\//,'Order confirmation','Review your Haya Moon Abaya order confirmation.'],
  [/^\/orders$/,'Order history','Review your Haya Moon Abaya orders.'],
  [/^\/wishlist$/,'Wishlist','Your saved Haya Moon Abaya pieces.'],
  [/^\/account$/,'My account','Manage your Haya Moon Abaya account.'],
  [/^\/support$/,'Support','Contact Haya Moon Abaya customer support.'],
  [/^\/contact-support$/,'Contact Support','Contact Haya Moon Abaya customer support.'],
];

const privateRoute=/^\/(login|register|reset-password|auth|cart|checkout|order-confirmation|orders|wishlist|account|support)(\/|$)/;

export function getStoreRouteMetadata(pathname,search=''){
  const params=new URLSearchParams(search);
  const mode=params.get('mode');
  let route=publicRouteMetadata.find(([pattern])=>pattern.test(pathname));
  if((pathname==='/reset-password'||pathname==='/login'||pathname==='/auth')&&mode==='forgot')route=[null,'Reset your password','Request a password reset for your Haya Moon Abaya account.'];
  if((pathname==='/login'||pathname==='/auth')&&mode==='signup')route=[null,'Create an account','Create your Haya Moon Abaya account.'];
  return {
    title:route?.[1]||'Page not found',
    description:route?.[2]||'The page may have moved, or the address may be incomplete.',
    noindex:!route||privateRoute.test(pathname),
  };
}