export type SiteEvent = {
    title: string;
    date: string;
    startDate: string;
    month: string;
    time: string;
    location: string;
    category: string;
    host: string;
    description: string;
    registrationStatus?: "open" | "soon" | "closed";
    registrationLink?: string;
    flyer?: string;
    featured?: boolean;
    district?: "alachua-central" | "suwannee-north";
};

export const events: SiteEvent[] = [
    {
        title: "11th Episcopal District Lay Executive Board",
        date: "January 9-10, 2026",
        startDate: "2026-01-09",
        month: "January",
        time: "TBD",
        location: "Tallahassee, Florida",
        category: "Lay",
        host: "Episcopal District",
        description: "Executive leadership planning session for the 11th Episcopal District Lay Organization."
    },
    {
        title: "East Conference Convention",
        date: "March 13-14, 2026",
        startDate: "2026-03-13",
        month: "March",
        time: "TBD",
        location: "New Mt. Moriah AME Church, 880 Melson Ave, Jacksonville, FL 32254",
        category: "Conference",
        host: "East Conference",
        description: "An action-packed convention filled with powerful worship, impactful training, and an exclusive fireside chat with presiding elders."
    },
    {
        title: "11th Episcopal District Lay Retreat",
        date: "February 27-28, 2026",
        startDate: "2026-02-27",
        month: "February",
        time: "Virtual",
        location: "Zoom",
        category: "Lay",
        host: "Episcopal District",
        description: "District-wide virtual retreat focused on spiritual renewal and leadership development."
    },
    {
        title: "11th Episcopal District Mid-Year Convocation",
        date: "March 2026 (TBD)",
        startDate: "2026-03-01",
        month: "March",
        time: "TBD",
        location: "Venue TBD",
        category: "Episcopal",
        host: "Episcopal District",
        description: "Mid-year gathering for planning, alignment, and ministry updates across the district."
    },
    {
        title: "11th Episcopal District WIM Retreat",
        date: "April 2026 (TBD)",
        startDate: "2026-04-01",
        month: "April",
        time: "TBD",
        location: "Venue TBD",
        category: "WIM",
        host: "Episcopal District",
        description: "Women in Ministry retreat for empowerment, fellowship, and leadership development."
    },
    {
        title: "11th Episcopal District Lay Convention",
        date: "June 8-12, 2026",
        startDate: "2026-06-08",
        month: "June",
        time: "TBD",
        location: "DoubleTree Hilton, Tallahassee, FL",
        category: "Lay",
        host: "Episcopal District",
        description: "Annual Lay Convention featuring legislation, elections, workshops, and district training."
    },
    {
        title: "Investiture Celebration — Bishop Marvin Clyde Zanders, II",
        date: "June 23, 2026",
        startDate: "2026-06-23",
        month: "June",
        time: "7:00 PM",
        location: "Rosen Shingle Creek, 9939 Universal Blvd, Orlando, FL",
        category: "Connectional",
        host: "AME Church",
        description: "The 11th Episcopal District presents the Investiture Celebration honoring Bishop Marvin Clyde Zanders, II as President of the Council of Bishops of the AME Church."
    },
    {
        title: "AME Bishops’ Council & General Board Meeting",
        date: "June 22-24, 2026",
        startDate: "2026-06-22",
        month: "June",
        time: "TBD",
        location: "Rosen Shingle Creek, 9939 Universal Blvd, Orlando, FL",
        category: "Connectional",
        host: "AME Church",
        description: "Connectional leadership gathering including the Bishops’ Council and General Board."
    },
    {
        title: "Connectional Christian Education Meeting",
        date: "June 24-27, 2026",
        startDate: "2026-06-24",
        month: "June",
        time: "TBD",
        location: "Orlando, Florida",
        category: "Christian Education",
        host: "Connectional",
        description: "Connectional training and development meeting for Christian Education leaders."
    },
    {
        title: "11th Episcopal District Debutante and Masters Ceremony",
        date: "July 12, 2026",
        startDate: "2026-07-12",
        month: "July",
        time: "TBD",
        location: "TBD",
        category: "District",
        host: "Episcopal District",
        description: "Annual ceremony recognizing young leaders and scholarship participants."
    },
    {
        title: "11th Episcopal District Christian Education & Youth Leadership Congress",
        date: "July 13-16, 2026",
        startDate: "2026-07-13",
        month: "July",
        time: "TBD",
        location: "TBD",
        category: "Christian Education",
        host: "Episcopal District",
        description: "Leadership congress focused on youth development and Christian education training."
    },
    {
        title: "Mount Zion AME Church Lay Annual Day",
        date: "August 23, 2026",
        startDate: "2026-08-23",
        month: "August",
        time: "3:00 PM",
        location: "Mt Zion AME Church, 2229 Lake Street, Lawtey, FL 32058",
        category: "District",
        host: "Mount Zion AME Church",
        description: "Laity walking humbly with our God — Micah 6:8, featuring guest speaker Bro. Nicholas Causey, East Conference Lay President, with Rev. Dr. Jacqueline L. Dupree presiding.",
        flyer: "/flyers/mount-zion-annual-day.png",
        district: "suwannee-north"
    },
    {
        title: "Union Community AME Lay Day 2026",
        date: "August 29-30, 2026",
        startDate: "2026-08-29",
        month: "August",
        time: "Sat 10:00 AM / Sun 10:30 AM",
        location: "Union Community AME Church, 1155 West Beaver Street, Jacksonville, FL 32204",
        category: "District",
        host: "Union Community AME Church",
        description: "Knowing Our Story, Owning Our Mission — John 8:31-32, featuring guest speaker Bro. Dante Buckson, 11th District Lay Young Adult Representative, with Rev. Stephanie Wormack McGhee, Pastor.",
        flyer: "/flyers/union-community-lay-day.jpg",
        district: "suwannee-north"
    },
    {
        title: "ALACHUA-CENTRAL DISTRICT LAY ORGANIZATION VIRTUAL CONVENTION",
        date: "September 26, 2026",
        startDate: "2026-09-26",
        month: "September",
        time: "10:00 AM",
        location: "Virtual",
        category: "District",
        host: "Alachua-Central District",
        description: "Theme: Renewing the Mind, Body, and Soul (Romans 12:2). Presiding: Sharon Causey, District President. Delphine Jackson, Director of Lay Activities.",
        flyer: "/ACLO/acd-virtual-convention.png",
        featured: true,
        district: "alachua-central"
    },
    {
        title: "Flipper Chapel AME Lay Awareness Sunday",
        date: "October 11, 2026",
        startDate: "2026-10-11",
        month: "October",
        time: "11:00 AM",
        location: "Flipper Chapel AME Church, 708 Osceola Street, Tallahassee, FL 32310",
        category: "District",
        host: "Flipper Chapel AME Church",
        description: "The God of More Than Enough — John 3:16-21, featuring presenter Bro. Nicholas Causey, East Conference Lay President, with Rev. Willie L. Merrick, Pastor.",
        flyer: "/flyers/LayawarenesFlipper.png"
    },
    {
        title: "East Conference Annual Lay Witness Worship Service",
        date: "October 29, 2026",
        startDate: "2026-10-29",
        month: "October",
        time: "7:00 PM",
        location: "Historic Mt. Zion AME Church, Jacksonville, FL",
        category: "Conference",
        host: "East Conference Lay Organization",
        description: "Leadership, Commitment, and Faith. Annual worship service of the East Conference Lay Organization, with Bishop Marvin C. Zanders II presiding and Bro. Garien Cason leading worship.",
        featured: true
    },
    {
        title: "11th Episcopal District Planning Convocation",
        date: "November 18-20, 2026",
        startDate: "2026-11-18",
        month: "November",
        time: "TBD",
        location: "Venue TBD",
        category: "Episcopal",
        host: "Episcopal District",
        description: "Strategic planning convocation for vision casting, ministry alignment, and district preparation.",
        featured: true
    }
];

export function getUpcomingEvents(
    eventList: SiteEvent[],
    now: Date = new Date()
): SiteEvent[] {
    const today = new Date(now);
    today.setHours(0, 0, 0, 0);

    return eventList
        .filter((event) => new Date(`${event.startDate}T00:00:00`) >= today)
        .sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export function getDaysUntilEvent(startDate: string, now: Date = new Date()): number {
    const today = new Date(now);
    today.setHours(0, 0, 0, 0);
    const eventDay = new Date(`${startDate}T00:00:00`);
    return Math.ceil((eventDay.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}
