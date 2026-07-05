// ─── Church data ──────────────────────────────────────────────────────────────
export interface Church {
    title: string;
    location: string;
    serviceTime?: string;
    bibleStudy?: string;
    pastor?: string;
    website?: string;
    description?: string;
    time?: string; // alias used in alachuaCentral data
}
export const suwanneeNorthChurches: Church[] = [
    { title: "Greater Grant Memorial AME",    location: "5533 Gilchrist Rd, Jacksonville, FL 32219",   serviceTime: "Sun: 10:30 AM", bibleStudy: "Sun: 9:00 AM",  pastor: "Rev. Octavius Smith",         description: "Focuses on community outreach and spiritual growth." },
    { title: "Historic Mount Zion AME",       location: "201 E Beaver St, Jacksonville, FL 32202",     serviceTime: "Sun: 10:00 AM", bibleStudy: "Wed: 10:00 AM", pastor: "Rev. Dr. Victor D. Cole",     description: "Historic AME church with deep roots in Jacksonville." },
    { title: "Greater Payne AME",             location: "1230 Claudia Spencer St, Jacksonville, FL 32206", serviceTime: "Sun: 11:00 AM", bibleStudy: "Wed: 6:00 PM", pastor: "Rev. Kennetta C. Carter",  description: "Active worship and service in the Eastside." },
    { title: "Mother Midway AME",             location: "1456 Van Buren St, Jacksonville, FL 32206",   serviceTime: "Sun: 11:00 AM", bibleStudy: "Wed: 7:00 PM",  pastor: "Rev. Louis C. Kirkland",      description: "A historic AME congregation in Jacksonville." },
    { title: "Ebenezer AME",                  location: "508 SW 11th St, Live Oak, FL 32064",           serviceTime: "Sun: 11:00 AM", bibleStudy: "Wed: 6:00 PM",  pastor: "Rev. Jeffrey Graham",         description: "Part of the Suwannee North cluster serving Live Oak." },
    { title: "New Fountain Chapel AME",       location: "737 Jessie St, Jacksonville, FL 32206",        serviceTime: "Sun: 11:00 AM", bibleStudy: "Wed: 6:30 PM",  pastor: "Rev. Donald Rocker",          description: "Dedicated to teaching and community care." },
    { title: "Roberts Mount Pisgah AME",      location: "115 5th St, Atlantic Beach, FL 32233",         serviceTime: "Sun: 11:00 AM", bibleStudy: "Wed: 6:00 PM",  pastor: "Rev. LaMone A. Gibson",       description: "Serving Atlantic Beach and surrounding communities." },
    { title: "Greater New Bethel AME",        location: "524 Lisle St, Live Oak, FL 32064",             serviceTime: "Sun: 11:00 AM", bibleStudy: "Wed: 6:30 PM",  pastor: "Rev. Michael Ward",           description: "Cornerstone AME congregation in Live Oak." },
    { title: "Mount Olive AME",               location: "841 Franklin St, Jacksonville, FL 32206",      serviceTime: "Sun: 11:00 AM", bibleStudy: "Wed: 6:30 PM",  pastor: "Rev. Chauncey Waley",         description: "Tradition-rich congregation in Jacksonville." },
    { title: "Saint Andrew AME",              location: "125 9th St S, Jacksonville Beach, FL 32250",   serviceTime: "Sun: 11:00 AM", bibleStudy: "Wed: 7:00 PM",  pastor: "Rev. LaTefonie Gulama",       description: "Serving the Jacksonville Beach community." },
    { title: "Bethlehem AME",                 location: "16428 Bethlehem Ave, McAlpin, FL 32062",       serviceTime: "Sun: 11:00 AM", bibleStudy: "Wed: 6:00 PM",  pastor: "Rev. Anthony L. Newton",      description: "Serving McAlpin and surrounding areas." },
    { title: "Historic Macedonia AME",        location: "202 S 9th St, Fernandina Beach, FL 32034",     serviceTime: "Sun: 11:00 AM", bibleStudy: "Wed: 7:00 PM",  pastor: "Rev. Christopher Thomas",     description: "Historic AME presence in Fernandina Beach." },
    { title: "Mount Pisgah AME",              location: "321 S Water St, Starke, FL 32091",             serviceTime: "Sun: 11:00 AM", bibleStudy: "Wed: 6:00 PM",  pastor: "Rev. Nicole Pledger",         description: "Part of the Starke community." },
    { title: "New Bethel AME (Jasper)",       location: "608 6th Ave SW, Jasper, FL 32052",             serviceTime: "Sun: 11:00 AM", bibleStudy: "Wed: 6:00 PM",  pastor: "Rev. Hardy Jenkins",          description: "Hamilton County AME ministry." },
    { title: "New Bethel AME (Jennings)",     location: "501 W Orange Ave, Jennings, FL 32053",         serviceTime: "Sun: TBD",      bibleStudy: "Wed: TBD",      pastor: "Rev. Nekeshia S. Harris",     description: "Serving the Jennings area." },
    { title: "New Bethel AME (White Springs)",location: "16581 SE 113th Blvd, White Springs, FL 32096", serviceTime: "Sun: 11:00 AM", bibleStudy: "Wed: 6:00 PM",  pastor: "Rev. Tracey Mills",           description: "AME ministry in White Springs." },
    { title: "New Bethel AME (New Berlin)",   location: "Live Oak, FL 32064",                           serviceTime: "Sun: TBD",      bibleStudy: "Wed: TBD",      pastor: "Rev. Dr. Rita Love",          description: "Church serving the New Berlin community within Suwannee North." },
    { title: "Union Community AME",           location: "5020 Shannon Ridge Dr, Jacksonville, FL 32277",serviceTime: "Sun: 10:00 AM", bibleStudy: "Wed: 7:00 PM",  pastor: "Rev. Stephanie McGhee",       description: "Urban AME congregation in Jacksonville." },
    { title: "Allen Chapel AME (Live Oak)",   location: "Live Oak, FL 32064",                           serviceTime: "Sun: TBD",      bibleStudy: "Wed: TBD",      pastor: "Rev. Terrell L. Blair, Sr.",  description: "Live Oak AME church presence." },
    { title: "Mount Zion Olive AME",          location: "Live Oak, FL 32060",                           serviceTime: "Sun: 11:00 AM", bibleStudy: "Thu: 6:00 PM",  pastor: "Rev. Charles Burke*",         description: "Serving rural Live Oak area." },
    { title: "Mount Pleasant AME",            location: "Jasper, FL 32052",                             serviceTime: "Sun: 11:00 AM", bibleStudy: "Wed: 5:00 PM",  pastor: "Rev. Lisa Darling",           description: "Rural AME church in Jasper." },
    { title: "Saint James AME (Live Oak)",    location: "Live Oak, FL 32060",                           serviceTime: "Sun: 11:00 AM", bibleStudy: "Wed: 6:30 PM",  pastor: "Rev. Marvin Bouquette",       description: "Part of the Suwannee North cluster." },
    { title: "Saint James AME (Lake Butler)", location: "2905 SW 2nd Ave, Lake Butler, FL 32054",       serviceTime: "Sun: 11:00 AM", bibleStudy: "Wed: 6:00 PM",  pastor: "Rev. Willie Williams",        description: "Serving the Lake Butler community." },
    { title: "Fort Union AME",                location: "Live Oak, FL 32060",                           serviceTime: "Sun: TBD",      bibleStudy: "Tue: 6:00 PM",  pastor: "Rev. Charles Burke*",         description: "Serving northern Suwannee County." },
    { title: "Collins Chapel AME",            location: "630 Marion St, Baldwin, FL 32234",             serviceTime: "Sun: 11:00 AM", bibleStudy: "Wed: 12:00 PM", pastor: "TBD",                         description: "Sunday worship in Baldwin." },
    { title: "New Bethel AME (Callahan)",     location: "Callahan, FL",                                 serviceTime: "Sun: TBD",      bibleStudy: "Wed: TBD",      pastor: "Rev. Marva T. Mitchell*",     description: "Serving the Callahan community." },
    { title: "Mount Zion AME (Lawtey)",       location: "Lawtey, FL",                                   serviceTime: "Sun: TBD",      bibleStudy: "Wed: TBD",      pastor: "Rev. Dr. Jacqueline DuPree",  description: "Part of the Suwannee North district in Lawtey." },
    { title: "Prince Chapel AME (Nassauville)",location: "Nassauville, FL",                             serviceTime: "Sun: TBD",      bibleStudy: "Wed: TBD",      pastor: "Rev. Karl Brown, Sr.",        description: "Serving the Nassauville community." },
    { title: "Greater Allen Chapel AME",      location: "Starke, FL",                                   serviceTime: "Sun: TBD",      bibleStudy: "Wed: TBD",      pastor: "Rev. Dr. Cynthia Bailey",     description: "AME ministry in the Starke area." },
    { title: "Bethel AME (Bellville)",        location: "Jennings, FL",                                 serviceTime: "Sun: TBD",      bibleStudy: "Wed: TBD",      pastor: "Rev. Nekeshia S. Harris",     description: "Serving the Bellville/Jennings community." },
];

export const alachuaCentralChurches: Church[] = [
    { title: "St. Paul AME, Jacksonville",          location: "6910 New Kings Road, Jacksonville, FL 32219",  time: "Sun: 9:30 AM (In-person & Online)", bibleStudy: "Wed: 12 PM; 1st Wed 7 PM (Oct–May)", pastor: "Rev. Dr. Willie N. Barnes, Jr.", website: "https://stpaulamejax.com/" },
    { title: "Greater Bethel AME, Gainesville",     location: "701 SE 43rd St, Gainesville, FL 32641",        time: "Sun: 10:45 AM (In-person & Online)",bibleStudy: "Wed: 6:30 PM",  pastor: "Rev. Ron Rawls",                    website: "https://www.gbgville.com/" },
    { title: "New Bethel AME-Tyler Street",         location: "1231 Tyler St, Jacksonville, FL 32209",        time: "Sun: 11:00 AM",                     bibleStudy: "Wed: 6:00 PM",  pastor: "Rev. Dr. Helen D. Jackson" },
    { title: "New Mount Moriah AME",                location: "880 Melson Ave, Jacksonville, FL 32254",       time: "Sun: 11:00 AM",                     bibleStudy: "Wed: 7:00 PM",  pastor: "Rev. Sha'Reff A. Rashad" },
    { title: "New Mount Pisgah AME, Lake City",     location: "345 NE Washington Street, Lake City, FL 32055",time: "Sun: 10:00 AM",                     bibleStudy: "Tue: 6:00 PM",  pastor: "Rev. Jon A. Ingraham" },
    { title: "Mount Olive AME, Gainesville",        location: "721 SE 8th Street, Gainesville, FL 32601",     time: "Sun: 11:00 AM",                     bibleStudy: "Wed: 6:00 PM",  pastor: "Rev. John D. Williams, Sr." },
    { title: "Allen Chapel AME-Swan Street",        location: "1529 Swan Street, Jacksonville, FL 32205",     time: "Sun: 11:00 AM",                     bibleStudy: "Wed: 12:00 PM", pastor: "Rev. Dr. Leslie C. Washington" },
    { title: "New Saint James AME",                 location: "2128 Forest Street, Jacksonville, FL 32204",   time: "Sun: 11:00 AM",                     bibleStudy: "Wed: 6:30 PM",  pastor: "Rev. Dr. Kimberly L. Shackleford" },
    { title: "Mount Zion AME, Hawthorne",           location: "7220 SE 225th Terrace, Hawthorne, FL 32640",   time: "Sun: 11:00 AM",                     bibleStudy: "Wed: 6:00 PM",  pastor: "Rev. Carl L. Smart" },
    { title: "Bethel AME, Lake City",               location: "838 SW 242 A, Lake City, FL 32025",            time: "Sun: 11:00 AM",                     bibleStudy: "Wed: 7:00 PM",  pastor: "Rev. Jessie L. Steele" },
    { title: "Union AME, Lake City",                location: "357 NW Queen Rd, Lake City, FL 32055",         time: "Sun: 11:00 AM",                     bibleStudy: "Wed: 6:00 PM",  pastor: "Rev. Raynetta L. Pandley" },
    { title: "Atlas AME, Gainesville",              location: "19917 NE 13th St, Gainesville, FL 32609",      time: "Sun: 11:00 AM",                     bibleStudy: "Thu: 6:00 PM",  pastor: "Rev. George C. Pratt" },
    { title: "Mount Olive AME, Evinston",           location: "8216 SE 185th Ave, Evinston, FL 32633",        time: "Sun: 11:00 AM",                     bibleStudy: "Tue: 6:30 PM",  pastor: "Rev. David W. Green, Jr." },
    { title: "AME Church of the Master",            location: "5637 Vernon Rd, Jacksonville, FL 32209",       time: "Sun: 10:00 AM",                     bibleStudy: "Wed: 7:00 PM",  pastor: "Rev. Lavern D. Glasco" },
    { title: "Allen Chapel AME, High Springs",      location: "10 SE MLK Drive, High Springs, FL 32643",      time: "Sun: 11:00 AM (1st & 3rd)",         bibleStudy: "—",             pastor: "Rev. Brenda D. McCaslin",           description: "Circuit church with Bethel LaCrosse." },
    { title: "Saint Luke AME, Alachua",             location: "14950 MLK Blvd, Alachua, FL 32615",            time: "Sun: 11:00 AM",                     bibleStudy: "Wed: 6:30 PM",  pastor: "Rev. Dr. Debra W. King" },
    { title: "Bethel AME, Lacrosse",                location: "670 Water Oak Avenue, LaCrosse, FL 32658",     time: "Sun: 11:00 AM (2nd & 4th)",         bibleStudy: "—",             pastor: "Rev. Brenda D. McCaslin",           description: "Circuit church; rotates with Allen Chapel High Springs." },
    { title: "Mount Tabor AME, Lake City",          location: "519 SW L M Aaron Drive, Lake City, FL 32056",  time: "Sun: 11:00 AM",                     bibleStudy: "Wed: 6:00 PM",  pastor: "Rev. Dr. Nathaniel Moore" },
    { title: "Saint Paul AME Windsor, Gainesville", location: "13200 SE CR 1474, Hawthorne, FL 32640",        time: "Sun: 11:00 AM",                     bibleStudy: "—",             pastor: "Rev. John E. Brown",                description: "Community-focused rural ministry." },
    { title: "Mount Pisgah AME, Archer",            location: "12351 SW State Rd 45, Archer, FL 32618",       time: "Sun: 11:00 AM",                     bibleStudy: "Wed: 6:00 PM",  pastor: "Rev. Michelle Smith-Barton" },
];

export const southChurches: Church[] = [
    { title: "St. Stephen AME",                  location: "913 W. 5th Street, Jacksonville, FL 32209",       serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Jarre B. Washington" },
    { title: "Wayman Temple AME",                location: "8855 Sanchez Road, Jacksonville, FL 32217",       serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Dr. Mark Griffin",    website: "https://wayman.org/ministries/", description: "Prominent Jacksonville ministry." },
    { title: "First AME",                        location: "91 Old Kings Rd, Palm Coast, FL 32135",            serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Dr. Melvin Kennerly" },
    { title: "St. Paul AME (St. Augustine)",     location: "85 M.L. King Ave, St. Augustine, FL 32084",       serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Dr. Alesia Ford-Burse", description: "Located in historic St. Augustine." },
    { title: "St. James AME (Orange Park)",      location: "535 McIntosh Ave, Orange Park, FL 32073",         serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Jeffrey Dove" },
    { title: "Mt. Zion AME (Southside)",         location: "3811 St. Augustine Rd, Jacksonville, FL 32207",   serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. George Hartsfield" },
    { title: "Philip R. Cousin AME",             location: "2625 Orange Picker Rd, Jacksonville, FL 32223",   serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Roger L.D. Williams, Esq." },
    { title: "Bethel AME (Palatka)",             location: "719 Reid Street, Palatka, FL 32177",               serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Mandella P. Smith",   description: "Historic congregation dating to 1866." },
    { title: "Greater New Hope AME",             location: "2708 North Davis Street, Jacksonville, FL 32209", serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Anthony Rogers" },
    { title: "Mt. Zion AME (Hastings)",          location: "Hastings, FL 32145",                               serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. D'Mrtri Burke" },
    { title: "New Bethel AME (San Mateo)",       location: "154 N. Boundary Ave, San Mateo, FL 32187",        serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Charlettaa Robinson" },
    { title: "Mt. Zion AME (Green Cove Springs)",location: "Green Cove Springs, FL 32043",                    serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. George L. Reed, Jr." },
    { title: "St. Luke AME",                     location: "694 Pearl Street, St. Augustine, FL",              serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Steffanie Ramsey" },
    { title: "Hurst Chapel AME",                 location: "85 East Bernard St, St. Augustine, FL 32084",     serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Rosalynn Long" },
    { title: "New Zion AME",                     location: "182295 NE 75th Street, Williston, FL 32696",      serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Elizabeth Carnegie" },
    { title: "Allen Chapel AME (Williston)",     location: "48 NE 9th Street, Williston, FL 32696",           serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Keith Lowery" },
    { title: "Greggs Temple AME",                location: "1510 W 45th Street, Jacksonville, FL 32208",      serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. James Graham" },
    { title: "Bethel AME (Trenton)",             location: "Trenton, FL 32693",                                serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Frank James" },
    { title: "Mount Olive AME (East Palatka)",   location: "115 Pine Street, East Palatka, FL 32131",         serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Holloway J. Samuel" },
    { title: "Pleasant Grove AME",               location: "Georgetown, FL 32139",                             serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Titerian Fields" },
    { title: "New Hope AME (Bronson)",           location: "515 School Street, Bronson, FL 32621",            serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Frank James" },
    { title: "St. James AME (Welaka)",           location: "Welaka, FL 32193",                                 serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Sandra Gilyard" },
    { title: "St. Paul AME (Atlantic Beach)",    location: "1410 Pearl Street, Atlantic Beach, FL 32233",     serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Malinda Samuel" },
    { title: "Union Bethel AME",                 location: "Crescent City, FL 32112",                          serviceTime: "Sun: TBD", bibleStudy: "Wed: TBD", pastor: "Rev. Angela Scott" },
];