// Text of the 12 area guides (drafted 22 Dec 2026 from Lee's own property guides plus checked local facts;
// awaiting Lee's check). Price ranges come only from the comparison table in the complete buyer's guide.
import type { AreaSlug } from './taxonomy';

export interface AreaGuide {
  intro: string;
  facts: { label: string; value: string }[];
  life: string[];
  property: string[];
  landmarks: string[];
  likes: string[];
  consider: string[];
}

const facts = (beach: string, homes: string, best: string, price?: string) => [
  { label: 'Beach', value: beach },
  { label: 'Typical homes', value: homes },
  ...(price ? [{ label: 'Typical villa prices', value: price }] : []),
  { label: 'Best for', value: best },
];

export const areaGuides: Record<AreaSlug, AreaGuide> = {
  'hua-hin-center': {
    intro: 'The original town: the railway station, the night market and the main beach, all within a short walk of each other.',
    facts: facts('Walking distance', 'Condos and townhouses', 'Town life without a car'),
    life: [
      'Hua Hin Center is where the town began, and it still has the most going on. The old railway station with its royal waiting pavilion, the night market on Dechanuchit Road and the main beach sit close together, with seafood restaurants, cafés and small shops in the lanes between them.',
      'You can manage most days here on foot, which is rare in Hua Hin. The other side of that is noise and traffic, especially at weekends, on public holidays and through high season.',
    ],
    property: [
      'Most homes for sale in the centre are condos and townhouses. Plots are small and new land is limited, so pool villas are few and buyers who want a garden usually look a little further out.',
      'Condos here suit people who want a lock-up-and-leave base near the beach. Foreign buyers can own a condo in their own name when the building is within its foreign quota.',
    ],
    landmarks: ['Hua Hin railway station', 'Hua Hin night market', 'Hua Hin beach'],
    likes: ['Beach, food and shops on foot', 'No car needed for daily life', 'Established streets and services'],
    consider: ['Busy and noisy at peak times', 'Parking can be difficult', 'Few pool villas or larger plots'],
  },
  'nong-kae': {
    intro: 'The social side of Hua Hin, just south of the centre, with restaurants, gyms, shopping and the beach all close by.',
    facts: facts('Walking distance to beachfront', 'Condos and luxury residences', 'Condo buyers and beach lifestyle', '฿3M to ฿25M'),
    life: [
      'Nong Kae suits people who like to be out and about. Soi 94 and Soi 102 are known for their cafés and restaurants, and BluPort, Arena Hua Hin and the Cicada and Tamarind weekend markets are all nearby.',
      'Back lanes connect many of the sois, so you can often reach the beach, the gym or the shops without using Phetkasem Road. The green songthaew runs along the main road, and ride-hailing cover is good, so living here without a car is realistic.',
    ],
    property: [
      'Nong Kae has a wide choice of condos, from modest units to beachfront residences, with villas and townhouses in the sois. Rental demand is high.',
      'Land is in short supply, so new villa projects are rare and prices run higher than inland. Some spots near the canals have had drainage problems in heavy rain, so check the history of the exact address.',
    ],
    landmarks: ['BluPort', 'Arena Hua Hin', 'Cicada and Tamarind markets', 'Bangkok Hospital Hua Hin'],
    likes: ['Close to the beach, shops and hospitals', 'Strong café and restaurant scene', 'Easy to live without a car'],
    consider: ['Higher prices than inland areas', 'Few new villa projects', 'Some streets are noisy at night'],
  },
  'khao-takiab': {
    intro: 'A beach village at the southern end of Hua Hin bay, with a temple-topped hill and a long line of condos by the sand.',
    facts: facts('Beachfront or walking distance', 'Condos and villas', 'Beach living', '฿4M to ฿20M'),
    life: [
      'Khao Takiab is named after the hill at its southern end, where a temple looks back along the bay to Hua Hin. The beach below is calmer than the central stretch, and the area feels more like a village than a town.',
      'Seafood restaurants, small bars and local shops cover everyday needs, the weekend markets are nearby, and the centre of Hua Hin is a short drive or songthaew ride away.',
    ],
    property: [
      'This is one of the main condo areas in Hua Hin, with everything from older low-rise buildings to modern sea-view projects. There are villas and houses in the sois behind the beach road.',
      'Rental demand is high, particularly for condos within walking distance of the sand. Age and upkeep vary a lot between buildings, so compare common fees and the condition of shared areas as well as the price.',
    ],
    landmarks: ['Khao Takiab hill and temple', 'Khao Takiab beach', 'Cicada Market'],
    likes: ['Beach on the doorstep', 'Good choice of condos', 'Strong rental demand'],
    consider: ['Busier at weekends and in high season', 'Condo age and upkeep vary', 'Limited land for new villas'],
  },
  'khao-tao': {
    intro: 'A fishing village with a lake, quiet beaches and some of the best swimming in the Hua Hin area.',
    facts: facts('5 to 10 minutes by car', 'Low-density villas and beachside condos', 'Quiet living and nature', '฿6M to ฿20M'),
    life: [
      'People choose Khao Tao for calm. Sai Noi beach has clearer, deeper water than the town beach, and the 2.4 km path around the reservoir is part of the daily routine for many residents, morning and evening.',
      'The village has kept its fishing-community feel while adding good cafés. Central Hua Hin is about 15 minutes away by car outside busy periods, so quiet here does not mean cut off.',
    ],
    property: [
      'You will find low-density villas around the village and the lake, and condos and villas along the coast on sois such as 101, 105 and 126.',
      'A car is needed for most errands and evenings are quiet. That suits couples and people who enjoy their own company. Those who want daily social life may prefer Nong Kae.',
    ],
    landmarks: ['Sai Noi beach', 'Khao Tao reservoir', 'Khao Tao village'],
    likes: ['Excellent swimming beach', 'Lakeside walking and running', 'Peaceful, low-density setting'],
    consider: ['A car is needed for most errands', 'Quiet evenings', 'Fewer food delivery options'],
  },
  'north-hua-hin': {
    intro: 'The stretch from the edge of town up towards Cha-Am, with quieter beaches and quick access to the road to Bangkok.',
    facts: facts('Varies by soi, from beachfront to a short drive', 'Condos, houses and villas', 'Quieter beaches near town'),
    life: [
      'North Hua Hin starts where the town centre ends. Klai Kangwon Palace, a royal residence, sits just north of town, and beyond it the beaches are generally quieter than the central stretch.',
      'It is a practical base for anyone who travels to Bangkok often, as you leave town without crossing the centre. Hua Hin Airport is on this side too.',
    ],
    property: [
      'Homes here range from beachfront condos on the sea side of Phetkasem Road to houses and small villa projects inland.',
      'The area is spread out, so two homes with the same description can feel very different. Check the walk to the beach, the distance to the shops you will use, and any noise from the road, the railway or the airport.',
    ],
    landmarks: ['Klai Kangwon Palace', 'Hua Hin Airport', 'Bor Fai temple'],
    likes: ['Quieter beaches', 'Easy drive to Bangkok and Cha-Am', 'Still close to the town centre'],
    consider: ['Spread out, so a car helps', 'Fewer restaurants than Nong Kae', 'Check for road, rail and airport noise'],
  },
  'hin-lek-fai': {
    intro: 'Hillside villas, larger plots and fresh air to the west of town, with a settled community of long-term residents.',
    facts: facts('15 to 20 minutes by car', 'Pool villas in gated developments', 'Families, retirees and golfers', '฿6M to ฿15M'),
    life: [
      'Hin Lek Fai is somewhere people settle rather than pass through. Its higher ground brings breezes and views, and Soi 70 has grown into a local centre of its own, with grocery shops, gyms, fresh markets, and Thai and Western restaurants.',
      'Hua Hin International School makes it a natural choice for families. The Hin Lek Fai viewpoint and Baan Sillapin, the artists’ village, are close by.',
    ],
    property: [
      'Pool villas in gated developments are the main type of home, usually on larger plots than you would get near the beach for the same money. It is one of the strongest areas for villa demand in Hua Hin.',
      'You will need a car or scooter. The junction of Soi 70 and Phetkasem Road slows down at school times, and the railway crossing can add a few minutes.',
    ],
    landmarks: ['Hin Lek Fai viewpoint', 'Hua Hin International School', 'Baan Sillapin artists’ village', 'Black Mountain Golf Club'],
    likes: ['More space for your money', 'Cooler hillside setting', 'Close to schools and golf'],
    consider: ['A car or scooter is essential', 'School-run traffic on Soi 70', 'Not a beach location'],
  },
  'black-mountain': {
    intro: 'A valley about 10 km west of town, built around one of Thailand’s best-known golf courses.',
    facts: facts('About 25 to 30 minutes by car', 'Golf course homes and pool villas', 'Golfers and larger homes'),
    life: [
      'Life here centres on Black Mountain Golf Club, a 27-hole course that opened in 2007, set in a valley beneath dark granite hills. The water park nearby gives families something to do as well.',
      'It is greener and quieter than Hin Lek Fai, which lies between here and the town. Everyday shopping and most restaurants are along Soi 70, and Be Well has a medical centre nearby.',
    ],
    property: [
      'Expect golf course homes, pool villas in gated estates and some larger plots. Many buyers are golfers or people who want a bigger house and garden with open views.',
      'Estate fees and services vary, so compare what each one includes. Ask, too, whether a golf membership or green fee rate comes with the home, as this differs from one estate to the next.',
    ],
    landmarks: ['Black Mountain Golf Club', 'Black Mountain Water Park', 'Be Well Medical Center, Hin Lek Fai'],
    likes: ['Championship golf on the doorstep', 'Open green views', 'Quiet, spacious estates'],
    consider: ['The furthest of the inland villa areas from the beach', 'A car is essential', 'Few shops within walking distance'],
  },
  'thap-tai': {
    intro: 'New villa projects and wide roads south-west of town, with quick routes to the centre, the bypass and the southern beaches.',
    facts: facts('15 to 20 minutes by car', 'New pool villas and land plots', 'New-build buyers and value', '฿5M to ฿12M'),
    life: [
      'Thap Tai has changed quickly. Soi 112 is the main route through it, a wide road that links the town, the flyover and the Bangkok bypass, so getting around is easier than the map suggests.',
      'Pineapple Valley Golf Club is close, and it is simple to head south to Pranburi or Sam Roi Yot without going through town. Our office is in Thap Tai, so this is an area we know day to day.',
    ],
    property: [
      'This is the busiest area for new villa developments, with modern layouts, solar systems and, in some projects, underground electricity. Land plots are available for people who want to build.',
      'Some lower-lying, older parts have had drainage problems in the past. Newer estates are usually better planned, but look at each project on its own record.',
    ],
    landmarks: ['Pineapple Valley Golf Club', 'Thap Tai lakeside night market', 'Vana Nava Water Jungle'],
    likes: ['Wide choice of new villas', 'Fast road connections', 'Good value for modern homes'],
    consider: ['A car is needed', 'Check drainage in older, lower areas', 'Some projects are still being built'],
  },
  'wang-pong': {
    intro: 'Rural land and pool villas south of Hua Hin, for buyers who put space and privacy first.',
    facts: facts('10 to 15 minutes by car', 'Villas and land plots', 'Space, privacy and building your own home', '฿5M to ฿14M'),
    life: [
      'Wang Pong lies in Pranburi district, inland between Hua Hin and Pranburi town. The setting is rural, with open land, hills in the distance and far less traffic than Hua Hin.',
      'Pranburi town covers everyday shopping, and the beaches at Pak Nam Pran and Khao Tao are both within reach. You will drive for most things, so check the road to each property in the rainy season as well as the dry.',
    ],
    property: [
      'Buyers come here for land and for villas with room around them. Demand for both has grown, because you get more space and privacy than in areas closer to town.',
      'If you are buying land, check the title deed, road access, water and electricity before you agree a price. Those details decide what you can build and what it will cost.',
    ],
    landmarks: ['Pranburi town', 'Pranburi river', 'Pak Nam Pran beach'],
    likes: ['Large plots and privacy', 'Good value for space', 'Quiet, green setting'],
    consider: ['Rural, so a car is essential', 'Check access and utilities on land', 'Fewer restaurants and services nearby'],
  },
  'cha-am': {
    intro: 'A relaxed beach town about 25 km north of Hua Hin, with a long tree-lined beach and a slower pace.',
    facts: facts('Beachfront to a short drive', 'Condos, houses and villas', 'A quieter beach town'),
    life: [
      'Cha-Am is a town in its own right, in Phetchaburi province rather than Prachuap Khiri Khan. A long, straight beach backed by trees runs along the front, with food stalls, seafood restaurants and small hotels across the road.',
      'It is popular with Thai families from Bangkok, so weekends and holidays are lively and weekdays are calm. Mrigadayavan Palace, a seaside royal summer house built in teak, lies between Cha-Am and Hua Hin.',
    ],
    property: [
      'There are beachfront and beach-road condos, houses in town, and villas inland and along the coast towards Hua Hin.',
      'Because Cha-Am is in a different province, some paperwork is handled by a different Land Office from Hua Hin. We cover Cha-Am and can explain how that affects your purchase.',
    ],
    landmarks: ['Cha-Am beach', 'Mrigadayavan Palace', 'Cha-Am railway station'],
    likes: ['Long beach with shade', 'Calm on weekdays', 'Closer to Bangkok'],
    consider: ['Busy at weekends and on holidays', 'Fewer international services than Hua Hin', 'About 25 km from Hua Hin centre'],
  },
  'pranburi': {
    intro: 'Coast, river and countryside about 25 to 30 km south of Hua Hin, with open beaches at Pak Nam Pran.',
    facts: facts('Beachfront at Pak Nam Pran', 'Villas and land', 'Coastal living and beachfront homes', '฿6M to ฿22M (Pak Nam Pran)'),
    life: [
      'Pranburi has two sides: a working market town inland, and the coast at Pak Nam Pran, a fishing village with a long, open beach and a few small resorts.',
      'The dry-season winds draw kitesurfers, and Pranburi Forest Park has a boardwalk through the mangroves by the river. People who live here tend to value quiet and nature over nightlife.',
    ],
    property: [
      'Villas and land are the main choices. Demand on the coast at Pak Nam Pran is steady, and larger plots are available inland for people who want to build.',
      'Homes near the sea need more upkeep because of the salt air, so ask about the age of roofs, metalwork and air conditioning. For hospitals and larger shops, most residents go to Hua Hin.',
    ],
    landmarks: ['Pak Nam Pran beach', 'Pranburi Forest Park', 'Pranburi river'],
    likes: ['Open, uncrowded beaches', 'Nature and water sports', 'Larger plots than Hua Hin'],
    consider: ['A drive to Hua Hin for hospitals and malls', 'Quiet evenings', 'Salt air means more upkeep near the sea'],
  },
  'sam-roi-yot': {
    intro: 'Limestone peaks, empty beaches and rural land beside Thailand’s first coastal national park.',
    facts: facts('Rural and inland, with beaches nearby', 'Land and lifestyle villas', 'Rural living, space and privacy', '฿3M to ฿10M'),
    life: [
      'Sam Roi Yot is the most rural of the areas we cover. The name means “three hundred peaks”, after the limestone hills of Khao Sam Roi Yot National Park.',
      'The park is home to Phraya Nakhon cave, with its royal pavilion, and to one of Thailand’s largest freshwater marshes. The drive from Hua Hin to the park takes about an hour, so this is a place to live for the setting rather than for town.',
    ],
    property: [
      'Land and low-density villas make up most of what is for sale, and prices start lower than in Hua Hin. Rental demand is low, so it suits people buying a home to live in more than an investment.',
      'Land close to a national park can come with restrictions. Have a lawyer check the title deed and the park boundary before you pay a deposit.',
    ],
    landmarks: ['Khao Sam Roi Yot National Park', 'Phraya Nakhon cave', 'Sam Phraya beach'],
    likes: ['Dramatic scenery', 'Lower entry prices', 'Real space and quiet'],
    consider: ['About an hour from Hua Hin', 'Low rental demand', 'Check land titles carefully'],
  },
};
