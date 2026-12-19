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

    const meetingDates = [...getMeetingDates(year), ...getMeetingDates(year + 1)];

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

    const nextMeeting = rawMeetings
        .filter((meeting) => !meeting.isPast)
        .sort((a, b) => a.date.getTime() - b.date.getTime())[0];

    return (
        <section id="meetings" className="bg-gray-50 py-16">
            <div className="container mx-auto px-4">
                <div className="text-center mb-10">
                    <h2 className="text-3xl lg:text-4xl font-bold text-[#1B365D] mb-4">
                        Next Quarterly Lay Meeting
                    </h2>
                    <p className="text-gray-600 max-w-3xl mx-auto">
                        Join East Conference members for fellowship, planning, and the work of the Lay Organization.
                    </p>
                </div>

                <div className="mx-auto max-w-2xl">
                    {nextMeeting ? (
                        <Card className="border-2 border-[#D4AF37] shadow-md">
                            <div className="flex items-center gap-2 px-6 pt-6 text-sm font-semibold text-[#1B365D]">
                                <Star className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]" />
                                Next Meeting
                            </div>
                            <CardHeader>
                                <CardTitle className="text-xl text-[#1B365D]">{nextMeeting.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex items-center text-sm text-gray-600">
                                    <Calendar className="h-4 w-4 mr-2 text-primary" />
                                    {nextMeeting.dateString}
                                </div>
                                <div className="flex items-center text-sm text-gray-600">
                                    <Clock className="h-4 w-4 mr-2 text-primary" />
                                    {nextMeeting.time}
                                </div>
                                <div className="flex items-start text-sm text-gray-600">
                                    <MapPin className="h-4 w-4 mr-2 mt-0.5 text-primary shrink-0" />
                                    <div>
                                        {nextMeeting.location.name !== "Location TBD" ? (
                                            <>
                                                <p className="font-medium text-gray-800">{nextMeeting.location.name}</p>
                                                {nextMeeting.location.address && (
                                                    <p className="text-gray-500">{nextMeeting.location.address}</p>
                                                )}
                                            </>
                                        ) : (
                                            <p className="font-medium text-gray-800">Meeting location to be announced</p>
                                        )}
                                    </div>
                                </div>
                                <p className="text-gray-600 text-sm">{nextMeeting.description}</p>
                                {nextMeeting.location.mapsUrl && (
                                    <a
                                        href={nextMeeting.location.mapsUrl}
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
                    ) : (
                        <p className="rounded-xl bg-white p-8 text-center text-gray-600 shadow-sm">
                            The next quarterly meeting date is being finalized.
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
}