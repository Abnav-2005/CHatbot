const flows = {
  guestLogin: `
Guest Login / Booking Flow 

Start → Homepage → 
A: "Book a Stunt" → Bookings Page → Book Hotel/Room → Transactions
B: "Explore Destinations" → Destination List → Select Place → Destination Details (Maps, Photos) → Book Hotel → Transactions
`,

  marketplace: `
Marketplace Flow 

Start → Marketplace → Start Exploring → 
Filter/Search → Book now / Add to Cart → Purchases / Transactions
`,

  bookings: `
Bookings Page

For Buses: Search → Select → Reserve Seat → Reservation Page → Payment History
For Cabs: Rent → Select → Reservation Page → Payment History
For Hotels: Book → Select → Confirm → Payment History
Marketplace: Add to Cart → Cart Page → Confirm → Payment History
`,

  signIn: `
Sign-In 

Sign In → Found? → ID Verified → Vendor?
Yes → Marketplace Access
No → Explore / Homepage
`,

  trending: `
Trending

User → "What's Trending?" →
Vendor? → Yes: Trending product analysis
No: Destination suggestions, Artifacts/Cuisine recommendations
`,

  feedback: `
Feedback

"Contact Us / Help?" →
A: Custom → Message box → Feedback DB → Analysis
B: Pre-defined → Feedback DB → Analysis
`,

  navigation: `For navigation help, type a location in Jharkhand. I’ll guide you using OpenStreetMap!`
};

export default flows;
