export type Photo = {
    src: string;
    category: string;
    label: string;
    title: string;
    span: "tall" | "wide" | "normal";
    featured?: boolean;
};

export const photos: Photo[] = [
    {
        src: "/EastConferencePresident.jpg",
        category: "eastconf",
        label: "East Conference",
        title: "President Nicholas Causey at the Alachua County Sleeping Bag Giveaway",
        span: "normal",
        featured: true,
    },
    {
        src: "/EastConferenceFiancialSecretary.jpg",
        category: "eastconf",
        label: "East Conference",
        title: "Alachua County Community Sleeping Bag Giveaway",
        span: "normal",
    },
    {
        src: "/EastConferenceFinacialSeceratry.jpg",
        category: "eastconf",
        label: "East Conference",
        title: "Financial Secretary Filicia Fair Serves the Community",
        span: "normal",
        featured: true,
    },
    {
        src: "/AlachuaCentralPresidentReciviengAward.png",
        category: "leadership",
        label: "Leadership",
        title: "Alachua Central President Sharon Causey Receives an Award",
        span: "normal",
    },
    {
        src: "/AlachuaCentralPresidentAwarded.png",
        category: "leadership",
        label: "Leadership",
        title: "Award Recognizing Sharon Causey's Dedicated Support",
        span: "normal",
    },
    { src: "/convention1.jpg", category: "convention", label: "Lay Convention", title: "Opening Worship", span: "tall", featured: true },
    { src: "/convention2.jpg", category: "convention", label: "Lay Convention", title: "Day 1 of Lay Convention", span: "tall" },
    { src: "/convention3.jpg", category: "convention", label: "Lay Convention", title: "Fireside Chat", span: "tall" },
    { src: "/convention4.jpg", category: "convention", label: "Lay Convention", title: "Fireside Chat", span: "tall" },
    { src: "/convention5.jpg", category: "convention", label: "Lay Convention", title: "Day 1 of Lay Convention", span: "tall" },
    { src: "/convention6.jpg", category: "convention", label: "Lay Convention", title: "Lay Organization Members", span: "tall" },
    { src: "/convention7.jpg", category: "convention", label: "Lay Convention", title: "Opening Worship", span: "tall" },
    { src: "/convention8.jpg", category: "convention", label: "Lay Convention", title: "Opening Worship", span: "tall" },
    { src: "/convention9.jpg", category: "convention", label: "Lay Convention", title: "Opening Worship", span: "tall" },
    {
        src: "/convention10.jpg",
        category: "convention",
        label: "Lay Convention",
        title: "Opening Worship with Presiding Elder Yates",
        span: "tall",
    },
];

export const featuredPhotos = photos.filter((photo) => photo.featured);
