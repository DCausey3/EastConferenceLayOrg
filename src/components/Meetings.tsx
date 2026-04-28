import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import {Clock, MapPin, Calendar, Navigation} from "lucide-react";

export function Meetings() {
    const year = new Date().getFullYear();
    const fifthSundays = getFifthSundays(year);
    function getFifthSundays(year: number) {
        const fifthSundays: Date[] = [];

        for (let month = 0; month < 12; month++) {
            let sundayCount = 0;

            for (let day = 1; day <= 31; day++) {
                const date = new Date(year, month, day);

                // Stop if month rolls over
                if (date.getMonth() !== month) break;

                if (date.getDay() === 0) { // 0 = Sunday
                    sundayCount++;

                    if (sundayCount === 5) {
                        fifthSundays.push(date);
                        break;
                    }
                }
            }
        }

        return fifthSundays;
    }
    const locationByMonth: Record<number, { name: string; address: string; mapsUrl: string }> = {
        2: {
            name: "Bethel AME Church",
            address: "179 Reid St, Palatka, FL 32177",
            mapsUrl: "https://maps.google.com/?q=179+Reid+St,+Palatka,+FL+32177",
        },
        4: {
            name: "Mt. Zion AME Church",
            address: "601 N Washington St, Hastings, FL 32145",
            mapsUrl: "https://maps.google.com/?q=601+N+Washington+St,+Hastings,+FL+32145",
        },
        7: {
            name: "Greater Payne AME Church",
            address: "1230 E 23rd St, Jacksonville, FL 32206",
            mapsUrl: "https://maps.google.com/?q=1230+E+23rd+St,+Jacksonville,+FL+32206",
        },
        10: {
            name: "Location TBD",
            address: "",
            mapsUrl: "",
        },
    };

    const meetings = fifthSundays.map((date) => {
        const loc = locationByMonth[date.getMonth()];
        return {
            title: "Quarterly 5th Sunday Lay Meeting",
            date: date.toDateString(),
            time: "3:30 PM",
            location: loc ?? { name: "Location TBD", address: "", mapsUrl: "" },
            description: "District-wide Lay Organization meeting held on every 5th Sunday.",
        };
    });

        return (
            <section id="meetings" className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                            Connect With Us
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            We gather as a conference every fifth Sunday to discuss our mission, ministry, and the work of the Lay Organization.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                        {meetings.map((meeting, index) => (
                            <Card key={index} className="hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <CardTitle className="text-lg">{meeting.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Calendar className="h-4 w-4 mr-2 text-primary"/>
                                        {meeting.date}
                                    </div>
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Clock className="h-4 w-4 mr-2 text-primary"/>
                                        {meeting.time}
                                    </div>
                                    <div className="flex items-start text-sm text-gray-600">
                                    <MapPin className="h-4 w-4 mr-2 mt-0.5 text-primary shrink-0" />
                                    <div>
                                        {meeting.location.name && (
                                            <p className="font-medium text-gray-800">{meeting.location.name}</p>
                                        )}
                                        {meeting.location.address && (
                                            <p className="text-gray-500">{meeting.location.address}</p>
                                        )}
                                    </div>
                                </div>
                                    <p className="text-gray-600 text-sm">{meeting.description}</p>
                                    {meeting.location.mapsUrl && (

                                      <a  href={meeting.location.mapsUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 mt-2 text-sm font-medium text-primary hover:underline"
                                        >
                                        <Navigation className="h-4 w-4" />
                                        Get Directions
                                        </a>
                                        )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/*<div className="bg-primary/5 rounded-lg p-8 text-center">*/}
                    {/*  <h3 className="text-2xl font-semibold mb-4">Ready to Join Us?</h3>*/}
                    {/*  <p className="text-gray-600 mb-6 max-w-2xl mx-auto">*/}
                    {/*    Whether you're new to faith or looking for a church home, we welcome you with open arms. */}
                    {/*    Come as you are and discover how you can grow and serve alongside our community.*/}
                    {/*  </p>*/}
                    {/*  <div className="flex flex-col sm:flex-row gap-4 justify-center">*/}
                    {/*    <Button size="lg" className="px-8">*/}
                    {/*      <Calendar className="h-5 w-5 mr-2" />*/}
                    {/*      Plan Your Visit*/}
                    {/*    </Button>*/}
                    {/*    <Button size="lg" variant="outline" className="px-8">*/}
                    {/*      Contact Us*/}
                    {/*    </Button>*/}
                    {/*  </div>*/}
                    {/*</div>*/}
                </div>
            </section>
        );

}