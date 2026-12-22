// Guide addresses from the final redirect map (19 Dec 2026). The text of each guide is in src/content/guides/.
export interface Guide { slug: string; title: string; topic: string; homepage: boolean; image?: string; alt?: string }
export const guides: Guide[] = [
  { slug: 'best-areas-hua-hin-retirees', title: 'Best Areas in Hua Hin for Retirees: Pros, Cons and Real Trade-Offs', topic: 'Retirement', homepage: true, image: 'retirement-hua-hin-be-well-medical-centre', alt: 'Be Well medical centre in Hua Hin, a primary healthcare clinic for the expat retirement community' },
  { slug: 'the-hua-hin-neighbourhood-master-guide', title: 'The Hua Hin Neighbourhood Master Guide', topic: 'Areas', homepage: true, image: 'sai-noi-beach-khao-tao-hua-hin', alt: 'Couple walking along Sai Noi Beach in Khao Tao, Hua Hin, beside large rocks' },
  { slug: 'true-cost-owning-pool-villa-hua-hin', title: 'True Cost of Owning a Pool Villa in Hua Hin', topic: 'Costs', homepage: true, image: 'pool-villa-ownership-costs-hua-hin-aerial', alt: 'Aerial view of a modern pool villa with solar panels and a tropical garden in Hua Hin' },
  { slug: 'ultimate-hua-hin-property-guide', title: 'The Ultimate Hua Hin Property Guide', topic: 'Buying', homepage: false, image: 'hua-hin-beachfront', alt: 'Wide sandy beach and calm sea on the Hua Hin beachfront' },
  { slug: 'buying-property-in-hua-hin', title: 'Buying Property in Hua Hin: Everything You Need to Know', topic: 'Buying', homepage: false },
  { slug: 'hua-hin-property-resource', title: 'Hua Hin Property Resource', topic: 'Buying', homepage: false, image: 'hua-hin-coastline-khao-takiab-aerial', alt: 'Aerial view of the Hua Hin coastline looking towards Khao Takiab hill' },
  { slug: 'off-plan-property-hua-hin', title: 'Buying Off-Plan Property in Hua Hin', topic: 'Buying', homepage: false, image: 'off-plan-pool-villa-hua-hin', alt: 'Modern off-plan pool villa in Hua Hin at dusk' },
  { slug: 'new-build-vs-resale-houses-villas-hua-hin', title: 'New Build vs Resale Houses and Villas in Hua Hin', topic: 'Buying', homepage: false, image: 'new-build-pool-villa-hua-hin', alt: 'New build pool villa with covered terrace and sun loungers in Hua Hin' },
  { slug: 'freehold-vs-leasehold-property-hua-hin', title: 'Freehold vs Leasehold Property in Hua Hin', topic: 'Ownership', homepage: false, image: 'hua-hin-land-office', alt: 'Hua Hin Land Office, where property ownership and leases are registered' },
];

// Google reviews supplied by Lee (19 Dec 2026), lightly shortened with his permission.
export const reviews = [
  { name: 'Thomas & Julia, Sweden', text: 'We decided to buy a new build pool villa in Hua Hin and are so glad we chose Lee to guide us. From the very beginning he gave honest advice and explained every step clearly, and made what could have been a stressful experience smooth and straightforward. His after-sales support has been exceptional.' },
  { name: 'Michael and Susa, Germany', text: 'We first met Lee for a coffee and a chat before viewing properties. He listened carefully to our needs, offered valuable advice, and after just three days of viewings we found the property of our dreams. Lee was first class throughout the buying process and continues to provide excellent support even after the sale.' },
  { name: 'David Wakefield, UK', text: 'I have been living in Thailand for 20 years, and Lee is by far the best real estate agent I have ever worked with. He is professional, highly experienced, and has an exceptional knowledge of Hua Hin and the surrounding areas. Beyond his expertise, he is also a genuine pleasure to work with.' },
];

// "Why choose One Property Hua Hin?" tiles, current site wording (18 Dec 2026).
export const whyChoose = [
  { icon: 'pin', title: '15+ Years of Local Expertise', text: 'Serving the Hua Hin property market since 2009, we provide buyers with trusted insights and professional advice backed by deep local knowledge.' },
  { icon: 'home', title: 'Wide Portfolio of Properties', text: 'Our portfolio covers everything from established homes to the latest developments, giving you a wide choice of quality properties across Hua Hin.' },
  { icon: 'chat', title: 'First-Class Customer Service', text: 'We pride ourselves on clear communication, honest advice, and responsive support, making your property search and purchase as smooth as possible.' },
  { icon: 'shield', title: 'Independent & Accountable', text: 'We are a privately owned and fully registered agency with a physical office in Hua Hin, offering complete peace of mind throughout the buying process.' },
  { icon: 'people', title: '500+ Happy Customers', text: 'Over the years we have successfully helped hundreds of clients find their dream homes and investments in Hua Hin, building long-term trust and reputation.' },
];
