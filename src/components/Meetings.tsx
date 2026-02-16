import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Clock, MapPin, Calendar } from "lucide-react";

export function Meetings() {
    const year = new Date().getFullYear();
    const fifthSundays = getFifthSundays(year);
  const services = [
    {
      title: "Sunday Worship Service",
      time: "10:00 AM - 11:30 AM",
      location: "Main Sanctuary",
      description: "Join us for our weekly worship service with inspiring messages, beautiful music, and fellowship."
    },
    {
      title: "Bible Study Groups",
      time: "Wednesdays 7:00 PM",
      location: "Fellowship Hall",
      description: "Deep dive into Scripture with guided study groups for all levels of biblical knowledge."
    },
    {
      title: "Youth Ministry",
      time: "Fridays 6:00 PM",
      location: "Youth Center",
      description: "Engaging programs for teenagers focusing on faith development and community building."
    },
    {
      title: "Children's Sunday School",
      time: "Sundays 9:00 AM",
      location: "Education Wing",
      description: "Age-appropriate lessons and activities helping children learn about faith and values."
    },
    {
      title: "Community Outreach",
      time: "Saturdays 9:00 AM",
      location: "Various Locations",
      description: "Volunteer opportunities to serve our local community through various service projects."
    },
    {
      title: "Senior Fellowship",
      time: "Thursdays 2:00 PM",
      location: "Community Room",
      description: "Social gatherings and activities designed specifically for our senior members."
    }
  ];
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


        const meetings = fifthSundays.map((date) => ({
            title: "Quarterly 5th Sunday Lay Meeting",
            date: date.toLocaleDateString(),
            time: "3:00 PM", // manually adjust if needed
            location: "Host Church TBD",
            description:
                "District-wide Lay Organization meeting held on every 5th Sunday."
        }));

        return (
            <section id="services" className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                            Our Meetings
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            We offer a variety of programs and services designed to nurture spiritual growth,
                            build community, and serve others.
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
                                    <div className="flex items-center text-sm text-gray-600">
                                        <MapPin className="h-4 w-4 mr-2 text-primary"/>
                                        {meeting.location}
                                    </div>
                                    <p className="text-gray-600 text-sm">
                                        {meeting.description}
                                    </p>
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