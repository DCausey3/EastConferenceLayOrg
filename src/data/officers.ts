export type OfficerGroup = "executive" | "directors" | "districts";

export interface Officer {
    title: string;
    name: string;
    group: OfficerGroup;
    featured?: boolean;
    district?: string;
    isVacant?: boolean;
    image?: string;
    imagePosition?: string;
}

export const officers: Officer[] = [
    { group: "executive", featured: true, title: "President", name: "Nicholas A. Causey, Sr.", image: "/Leadership/NicholasCausey.jpg", imagePosition: "50% 5%" },
    { group: "executive", featured: true, title: "1st Vice President", name: "Carolyn Y. Floyd", image: "/Leadership/CarolynFloyd.jpg", imagePosition: "50% 14%" },
    { group: "executive", featured: true, title: "2nd Vice President", name: "Reginald Robinson", image: "/Leadership/ReginaldRobinson.jpg", imagePosition: "50% 10%" },
    { group: "executive", featured: true, title: "3rd Vice President", name: "Dessie Mathews", image: "/Leadership/DessieMatthews.jpg", imagePosition: "50% 2%" },
    { group: "executive", title: "Recording Secretary", name: "Shirley Green-Brown", image: "/Leadership/ShirleyBrown.jpg", imagePosition: "50% 8%" },
    { group: "executive", title: "Corresponding Secretary", name: "Robyne Edwards" },
    { group: "executive", title: "Treasurer", name: "Vacant", isVacant: true },
    { group: "executive", title: "Financial Secretary", name: "Filicia Fair", image: "/Leadership/FaliciaFair.jpg", imagePosition: "50% 10%" },
    { group: "executive", title: "Chaplain", name: "Laura Hamilton" },
    { group: "directors", title: "Historiographer", name: "Dionne Arline", image: "/Leadership/Dionne.jpg", imagePosition: "50% 20%" },
    { group: "directors", title: "Director of Lay Activities", name: "Delphine Jackson", image: "/Leadership/DelphineJackson.jpg", imagePosition: "50% 25%" },
    { group: "directors", title: "Director of Public Relations", name: "Vacant", isVacant: true },
    { group: "directors", title: "Director of Lay Benevolent", name: "Maria Pearson Cole", image: "/Leadership/MariaCole.jpg", imagePosition: "50% 5%" },
    { group: "directors", title: "Young Adult Representative", name: "Vacant", isVacant: true },
    { group: "directors", title: "Registrar", name: "Jacqueline Bryant" },
    { group: "districts", district: "Suwannee-North", title: "District President & Parliamentarian", name: "Carla Blalock" },
    { group: "districts", district: "Alachua-Central", title: "District President", name: "Sharon Causey", image: "/Leadership/SharonCausey.jpg", imagePosition: "50% 10%" },
    { group: "districts", district: "South", title: "District President", name: "LuCretia McBride", image: "/Leadership/LuCretia.jpg", imagePosition: "50% 15%" },
];
