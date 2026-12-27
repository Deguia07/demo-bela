// All presentation wording lives here. Edit this file to change what the slides say.

export const PROTOTYPE_URL = 'https://belafrontend.vercel.app/'

export const journey = [
  { name: 'Discover', screen: 'home', text: 'Couples land on a page that shows your real work first, with clear buttons to shop or see packages.' },
  { name: 'Browse', screen: 'shop', text: 'All 12 sample products in one place. Customers search, filter by category or price, and sort.' },
  { name: 'Personalize', screen: 'product', text: 'They pick colors and lettering on the product page, and can chat about a small change before ordering.' },
  { name: 'Or pick a set', screen: 'packages', text: 'Four ready-made wedding packages, with a side-by-side comparison for couples who want it simple.' },
  { name: 'Check out', screen: 'checkout', text: 'Delivery details, courier and payment choice on one page. The shipping fee updates by itself. No account needed.' },
  { name: 'Track', screen: 'account', text: 'With an account, customers see exactly where their order is, so they do not have to message you to ask.' },
]

export const studio = [
  { name: 'Overview', screen: 'admin-dashboard', text: 'Start the day here: sales, orders to work on, and a short list of what needs your attention.' },
  { name: 'Orders', screen: 'admin-orders', text: 'Every order in one list. Update its status, add tracking, print a packing slip or receipt, or export to CSV.' },
  { name: 'Messages', screen: 'admin-messages', text: 'All website chats in one inbox. Use quick replies, or step in whenever a customer asks for a person.' },
  { name: 'Products', screen: 'admin-catalog', text: 'Add products, change prices, mark best sellers or hide an item. The shop updates right away.' },
  { name: 'Settings', screen: 'admin-settings', text: 'Turn the chat assistant on or off, set your business hours, and test its answers before customers see them.' },
]

export const orderStages = [
  { name: 'Order placed', customer: 'We’ll confirm once your payment is received.', studio: 'The order appears in your list, marked as waiting for payment.' },
  { name: 'Confirmed', customer: 'Your order is confirmed. Production starts soon.', studio: 'You check the payment and accept the order.' },
  { name: 'In production', customer: 'We’re printing, cutting and assembling your pieces.', studio: 'Your team makes the items and keeps private notes on the order.' },
  { name: 'Shipped', customer: 'On its way! Use the tracking number below.', studio: 'You add the tracking number and print the packing slip.' },
  { name: 'Completed', customer: 'Delivered. We hope you love it!', studio: 'The order is closed and stays in your records.' },
]

export const readiness = {
  now: [
    'The full design, on computer and phone',
    'The shopping journey, from browsing to order confirmation',
    'The studio dashboard, with sample orders and chats',
    'A sample chat assistant with prepared answers',
  ],
  launch: [
    'A shared database, so orders reach you from any device',
    'Secure logins for you and your customers',
    'Payment confirmation and real order notifications',
    'A live chat connection between customers and your team',
  ],
}

export const decisions = [
  { title: 'Products and prices', text: 'Final list, photos, prices and package contents. The current ones are samples.' },
  { title: 'Payment and delivery', text: 'Which payment methods and couriers you want, and your shipping fees.' },
  { title: 'Your policies', text: 'Production time, cancellations, refunds and customization limits.' },
  { title: 'Changes to the design', text: 'Anything you want added, removed or worded differently before we build the full system.' },
]
