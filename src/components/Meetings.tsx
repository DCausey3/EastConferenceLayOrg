'use client';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Clock, MapPin, Calendar, Navigation, Star } from "lucide-react";

export function Meetings() {
    const year = new Date().getFullYear();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Meetings default to the 5th Sunday of the month. Add a month here (0 = Jan ... 11 = Dec)
    // when a meeting is held on a different Sunday instead.
    const sundayOverrides: Record<number, number> = {
        10: 4, // November: Allen Chapel meets on the 4th Sunday
    };

    // Returns the nth Sunday of a month, or null if that month doesn't have one
    function getNthSunday(year: number, month: number, n: number): Date | null {
        let sundayCount = 0;

        for (let day = 1; day <= 31; day++) {
            const date = new Date(year, month, day);
            if (date.getMonth() !== month) break;

            if (date.getDay() === 0) {
                sundayCount++;
                if (sundayCount === n) return date;
            }
        }

        return null;
    }

    function getMeetingDates(year: number) {
        const dates: { date: Date; nth: number }[] = [];

        for (let month = 0; month < 12; month++) {
            const nth = sundayOverrides[month] ?? 5;
            const date = getNthSunday(year, month, nth);
            if (date) dates.push({ date, nth });
        }

        return dates;
    }

    const meetingDates = getMeetingDates(year);

    const locationByMonth: Record<number, { name: string; address: string; mapsUrl: string }> = {
        2: {
            name: "Bethel AME Church",
            address: "179 Reid St, Palatka, FL 32177",
            mapsUrl: "https://maps.google.com/?q=179+Reid+St,+Palatka,+FL+32177",
        },
        7: {
            name: "Mt. Zion AME Church",
            address: "601 N Washington St, Hastings, FL 32145",
            mapsUrl: "https://maps.google.com/?q=601+N+Washington+St,+Hastings,+FL+32145",
        },
        4: {
            name: "Greater Payne AME Church",
            address: "1230 E 23rd St, Jacksonville, FL 32206",
            mapsUrl: "https://maps.google.com/?q=1230+E+23rd+St,+Jacksonville,+FL+32206",
        },
        10: {
            name: "Allen Chapel AME Church (Swan Street)",
            address: "529 Swan St, Jacksonville, FL 32204",
            mapsUrl: "https://maps.google.com/?q=529+Swan+St,+Jacksonville,+FL+32204",
        },
    };

    const rawMeetings = meetingDates.map(({ date, nth }) => {
        const loc = locationByMonth[date.getMonth()];
        const isPast = date < today;
        return {
            title: "Quarterly Lay Meeting",
            date,
            dateString: date.toDateString(),
            time: "3:30 PM",
            location: loc ?? { name: "Location TBD", address: "", mapsUrl: "" },
            description:
                nth === 5
                    ? "District-wide Lay Organization meeting held on every 5th Sunday."
                    : `District-wide Lay Organization meeting, held on the ${nth}th Sunday this quarter.`,
            isPast,
        };
    });

    // Separate upcoming and past, then sort each group
    const upcoming = rawMeetings.filter((m) => !m.isPast).sort((a, b) => a.date.getTime() - b.date.getTime());
    const past = rawMeetings.filter((m) => m.isPast).sort((a, b) => a.date.getTime() - b.date.getTime());

    // Upcoming first, then past ones rotate to the end
    const meetings = [...upcoming, ...past];

    // The first upcoming meeting gets the highlight
    const nextMeetingIndex = meetings.findIndex((m) => !m.isPast);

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
                    {meetings.map((meeting, index) => {
                        const isNext = index === nextMeetingIndex;
                        const isPast = meeting.isPast;

                        return (
                            <Card
                                key={index}
                                className={`relative hover:shadow-lg transition-shadow
                                    ${isNext ? "border-2 border-primary shadow-md" : ""}
                                    ${isPast ? "opacity-60 grayscale-[30%]" : ""}
                                `}
                            >
                                {/* Next Meeting badge */}
                                {isNext && (
                                    <div className="absolute -top-3 left-4 flex items-center gap-1 bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                                        <Star className="h-3 w-3 fill-white" />
                                        Next Meeting
                                    </div>
                                )}

                                {/* Past badge */}
                                {isPast && (
                                    <div className="absolute -top-3 left-4 bg-gray-400 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                                        Past
                                    </div>
                                )}

                                <CardHeader>
                                    <CardTitle className="text-lg">{meeting.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Calendar className="h-4 w-4 mr-2 text-primary" />
                                        {meeting.dateString}
                                    </div>
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Clock className="h-4 w-4 mr-2 text-primary" />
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
                                        <a
                                            href={meeting.location.mapsUrl}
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
                        );
                    })}
                </div>
            </div>
        </section>
    );
}