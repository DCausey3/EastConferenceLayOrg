import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {Clock, Globe, MapPin,} from "lucide-react";

export function EastConferenceChurchs() {
    const suwanneeNorthServices = [
        // existing entries …,

        {
            title: "Greater Grant Memorial AME, Jacksonville",
            time: "",
            location: "5533 Gilchrist Rd, Jacksonville, FL 32219",
            description: ""
        },
        {
            title: "Historic Mount Zion AME, Jacksonville",
            time: "",
            location: "201 E Beaver St, Jacksonville, FL 32202",  // from Wikipedia :contentReference[oaicite:0]{index=0}
            description: ""
        },
        {
            title: "Greater Payne AME, Jacksonville",
            time: "",
            location: "1230 Claudia Spencer St, Jacksonville, FL 32206",  // from Greater Payne website :contentReference[oaicite:1]{index=1}
            description: ""
        },
        {
            title: "Mother Midway AME, Jacksonville",
            time: "",
            location: "1456 Van Buren St, Jacksonville, FL 32206",  // from Visit Jacksonville / MapQuest :contentReference[oaicite:2]{index=2}
            description: ""
        },
        {
            title: "New Fountain Chapel AME, Jacksonville",
            time: "",
            location: "737 Jessie St, Jacksonville, FL 32206",  // from HolyConnection / MapQuest :contentReference[oaicite:3]{index=3}
            description: ""
        },
        {
            title: "Mount Zion AME, Lawtey",
            time: "",
            location: "2229 Lake St, Lawtey, FL 32058",  // from Shepherd’s Stream directory :contentReference[oaicite:4]{index=4}
            description: ""
        },
        {
            title: "Saint Andrew AME, Jacksonville Beach",
            time: "",
            location: "125 9th St S, Jacksonville Beach, FL 32250",  // MapQuest / directory :contentReference[oaicite:5]{index=5}
            description: ""
        },
        {
            title: "Greater New Bethel AME, Live Oak",
            time: "",
            location: "524 Lisle St, Live Oak, FL 32064",  // from Florida business filings :contentReference[oaicite:6]{index=6}
            description: ""
        },

        // For the remaining churches, location is currently unknown / not reliably verified:
        { title: "Ebenezer AME, Live Oak", time: "", location: "", description: "" },
        { title: "Roberts Mount Pisgah AME, Atlantic Beach", time: "", location: "", description: "" },
        { title: "Mount Olive AME, Jacksonville", time: "", location: "", description: "" },
        { title: "Bethlehem AME, McAlpin", time: "", location: "", description: "" },
        { title: "Macedonia AME, Fernandina Beach", time: "", location: "", description: "" },
        { title: "Mount Pisgah AME, Starke", time: "", location: "", description: "" },
        { title: "New Bethel AME, Jasper", time: "", location: "", description: "" },
        { title: "Bethel AME, Jennings", time: "", location: "", description: "" },
        { title: "New Bethel AME, White Springs", time: "", location: "", description: "" },
        { title: "Union Community AME, Jacksonville", time: "", location: "", description: "" },
        { title: "New Bethel AME, Callahan", time: "", location: "", description: "" },
        { title: "New Bethel AME, Jacksonville", time: "", location: "", description: "" },
        { title: "Allen Chapel AME, Live Oak", time: "", location: "", description: "" },
        { title: "Prince Chapel AME, Fernandina Beach", time: "", location: "", description: "" },
        { title: "Greater Allen Chapel AME, Starke", time: "", location: "", description: "" },
        { title: "Mount Zion Olive AME, Live Oak", time: "", location: "", description: "" },
        { title: "Mount Pleasant AME, Jasper", time: "", location: "", description: "" },
        { title: "Saint James AME, Live Oak", time: "", location: "", description: "" },
        { title: "Saint James AME, Lake Butler", time: "", location: "", description: "" },
        { title: "Fort Union AME, Live Oak", time: "", location: "", description: "" },
        { title: "Collins Chapel AME, Baldwin", time: "", location: "", description: "" }
    ];
    const alachuaCentralDistrict = [
        {
            title: "St. Paul AME, Jacksonville",
            location: "6910 New Kings Road, Jacksonville, FL 32219",
            time: "9:30am EST Sunday Online and in-person",
            website: "https://stpaulamejax.com/",
            description: "Bible Study\n" +
                "\n" +
                "Wednesdays at 12pm\n" +
                "\n" +
                "1st Wednesdays 7pm\n" +
                "\n" +
                "(October-May)"
        },
        {
            title: "Greater Bethel AME, Gainesville",
            location: "701 SE 43rd St, Gainesville, FL 32641",
            time: "10:45am EST Sunday Online and in-person",
            website: "https://www.gbgville.com/",
            description: ""
        },

        {
            title: "New Bethel AME-Tyler Street, Jacksonville",
            location: "1231 Tyler St, Jacksonville, FL 32209",
            time: "",
            description: ""
        },
        {
            title: "New Mount Moriah AME, Jacksonville",
            location: "880 Melson Ave, Jacksonville, FL 32254",
            time: "",
            description: ""
        },
        {
            title: "New Mount Pisgah AME, Lake City",
            location: "",
            time: "",
            description: ""
        },
        {
            title: "Mount Olive AME, Gainesville",
            location: "",
            time: "",
            description: ""
        },
        {
            title: "Allen Chapel AME-Swan Street, Jacksonville",
            location: "",
            time: "",
            description: ""
        },
        {
            title: "New Saint James AME, Jacksonville",
            location: "",
            time: "",
            description: ""
        },
        {
            title: "Mount Zion AME, Hawthorne",
            location: "",
            time: "",
            description: ""
        },
        {
            title: "Bethel AME, Lake City",
            location: "",
            time: "",
            description: ""
        },
        {
            title: "Union AME, Lake City",
            location: "357 NW Queen Rd, Lake City, FL 32055",
            time: "",
            description: ""
        },
        {
            title: "Atlas AME, Gainesville",
            location: "19917 NE 13th St, Gainesville, FL 32602",
            time: "",
            description: ""
        },
        {
            title: "Mount Olive AME, Evinston",
            location: "8216 SE 185th Ave, Evinston, FL 32633",
            time: "",
            description: ""
        },
        {
            title: "AME Church of the Master, Jacksonville",
            location: "5637 Vernon Rd, Jacksonville, FL 32209",
            time: "",
            description: ""
        },
        {
            title: "Allen Chapel AME, High Springs",
            location: "10 SE MLK Drive, High Springs, FL",
            time: "",
            description: ""
        },
        {
            title: "Saint Luke AME, Alachua",
            location: "",
            time: "",
            description: ""
        },
        {
            title: "Bethel AME, Lacrosse",
            location: "",
            time: "",
            description: ""
        },
        {
            title: "Mount Tabor AME, Lake City",
            location: "",
            time: "",
            description: ""
        },
        {
            title: "Saint Paul AME Windsor, Gainesville",
            location: "",
            time: "",
            description: ""
        },
        {
            title: "Mount Pisgah AME, Archer",
            location: "",
            time: "",
            description: ""
        }
    ];



    return (
        <section id="services" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                        East Conference Church
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        You can serve and Join a church near you
                    </p>
                </div>
                <div className="bg-primary/5 rounded-lg p-8 text-center">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                    Suwannee-North District
                </h2>
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {suwanneeNorthServices.map((service, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <CardTitle className="text-lg">{service.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex items-center text-sm text-gray-600">
                                <Clock className="h-4 w-4 mr-2 text-primary" />
                                {service.time}
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                                <MapPin className="h-4 w-4 mr-2 text-primary" />
                                {service.location}
                            </div>
                            <p className="text-gray-600 text-sm">
                                {service.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="bg-primary/5 rounded-lg p-8 text-center">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                    Alachua-Central District
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    You can serve and Join a church near you
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {alachuaCentralDistrict.map((service, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <CardTitle className="text-lg">{service.title}</CardTitle>
                        </CardHeader>

                        <CardContent className="space-y-3">

                            {/* Time */}
                            {service.time && (
                                <div className="flex items-center text-sm text-gray-600">
                                    <Clock className="h-4 w-4 mr-2 text-primary" />
                                    {service.time}
                                </div>
                            )}

                            {/* Location */}
                            {service.location && (
                                <div className="flex items-center text-sm text-gray-600">
                                    <MapPin className="h-4 w-4 mr-2 text-primary" />
                                    {service.location}
                                </div>
                            )}



                            {/* Website — Only show if present */}
                            {service.website && (
                                <a
                                    href={service.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center text-sm text-primary hover:underline"
                                >
                                    <Globe className="h-4 w-4 mr-2" />
                                    Visit Website
                                </a>
                            )}
                            {/* Description */}
                            {service.description && (
                                <p className="text-gray-600 text-sm">
                                    {service.description}
                                </p>
                            )}

                        </CardContent>
                    </Card>
                ))}

            </div>

            {/*<div className="bg-primary/5 rounded-lg p-8 text-center">*/}
            {/*    <h3 className="text-2xl font-semibold mb-4">Ready to Join Us?</h3>*/}
            {/*    <p className="text-gray-600 mb-6 max-w-2xl mx-auto">*/}
            {/*        Whether you're new to faith or looking for a church home, we welcome you with open arms.*/}
            {/*        Come as you are and discover how you can grow and serve alongside our community.*/}
            {/*    </p>*/}
            {/*    <div className="flex flex-col sm:flex-row gap-4 justify-center">*/}
            {/*        <Button size="lg" className="px-8">*/}
            {/*            <Calendar className="h-5 w-5 mr-2" />*/}
            {/*            Plan Your Visit*/}
            {/*        </Button>*/}
            {/*        <Button size="lg" variant="outline" className="px-8">*/}
            {/*            Contact Us*/}
            {/*        </Button>*/}
            {/*    </div>*/}

            {/*    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">*/}
            {/*        {services.map((service, index) => (*/}
            {/*            <Card key={index} className="hover:shadow-lg transition-shadow">*/}
            {/*                <CardHeader>*/}
            {/*                    <CardTitle className="text-lg">{service.title}</CardTitle>*/}
            {/*                </CardHeader>*/}
            {/*                <CardContent className="space-y-3">*/}
            {/*                    <div className="flex items-center text-sm text-gray-600">*/}
            {/*                        <Clock className="h-4 w-4 mr-2 text-primary" />*/}
            {/*                        {service.time}*/}
            {/*                    </div>*/}
            {/*                    <div className="flex items-center text-sm text-gray-600">*/}
            {/*                        <MapPin className="h-4 w-4 mr-2 text-primary" />*/}
            {/*                        {service.location}*/}
            {/*                    </div>*/}
            {/*                    <p className="text-gray-600 text-sm">*/}
            {/*                        {service.description}*/}
            {/*                    </p>*/}
            {/*                </CardContent>*/}
            {/*            </Card>*/}
            {/*        ))}*/}
            {/*    </div>*/}

            {/*    <div className="bg-primary/5 rounded-lg p-8 text-center">*/}
            {/*        <h3 className="text-2xl font-semibold mb-4">Ready to Join Us?</h3>*/}
            {/*        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">*/}
            {/*            Whether you're new to faith or looking for a church home, we welcome you with open arms.*/}
            {/*            Come as you are and discover how you can grow and serve alongside our community.*/}
            {/*        </p>*/}
            {/*        <div className="flex flex-col sm:flex-row gap-4 justify-center">*/}
            {/*            <Button size="lg" className="px-8">*/}
            {/*                <Calendar className="h-5 w-5 mr-2" />*/}
            {/*                Plan Your Visit*/}
            {/*            </Button>*/}
            {/*            <Button size="lg" variant="outline" className="px-8">*/}
            {/*                Contact Us*/}
            {/*            </Button>*/}
            {/*        </div>*/}
            {/*    </div>*/}

        </section>
    );
}