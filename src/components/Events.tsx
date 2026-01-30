import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Calendar, Clock, MapPin, Users } from "lucide-react";

export function Events() {
  const events = [
    {
      title: "Annual Fall Festival",
      date: "October 15, 2024",
      time: "2:00 PM - 8:00 PM",
      location: "Church Grounds",
      category: "Community",
      description: "Join us for our annual fall celebration with food, games, live music, and fellowship for the whole family.",
      attendees: "200+ expected"
    },
    {
      title: "Youth Leadership Conference",
      date: "November 2-3, 2024",
      time: "Friday 6 PM - Saturday 5 PM",
      location: "Conference Center",
      category: "Youth",
      description: "A weekend intensive focused on developing leadership skills and spiritual growth for teenagers.",
      attendees: "50 youth"
    },
    {
      title: "Community Food Drive",
      date: "November 20, 2024",
      time: "9:00 AM - 4:00 PM",
      location: "Main Parking Lot",
      category: "Outreach",
      description: "Help us collect non-perishable food items for local families in need this holiday season.",
      attendees: "Volunteers needed"
    },
    {
      title: "Christmas Concert",
      date: "December 15, 2024",
      time: "7:00 PM - 9:00 PM",
      location: "Main Sanctuary",
      category: "Worship",
      description: "Celebrate the season with beautiful music from our choir and special guest performers.",
      attendees: "300+ expected"
    },
    {
      title: "New Year Prayer Service",
      date: "December 31, 2024",
      time: "10:00 PM - 12:30 AM",
      location: "Main Sanctuary",
      category: "Worship",
      description: "Join us as we pray in the new year together with reflection, gratitude, and hope.",
      attendees: "All welcome"
    },
    {
      title: "Mission Trip Preparation",
      date: "January 10-12, 2025",
      time: "Weekend Retreat",
      location: "Retreat Center",
      category: "Mission",
      description: "Prepare for our upcoming mission trip with training, team building, and spiritual preparation.",
      attendees: "20 participants"
    }
  ];

  const categoryColors = {
    Community: "bg-green-100 text-green-800",
    Youth: "bg-purple-100 text-purple-800",
    Outreach: "bg-orange-100 text-orange-800",
    Worship: "bg-blue-100 text-blue-800",
    Mission: "bg-red-100 text-red-800"
  };

  return (
    <section id="events" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Upcoming Events
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay connected with our community through special events, workshops, and gatherings 
            designed to strengthen faith and fellowship.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {events.map((event, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow bg-white">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg flex-1">{event.title}</CardTitle>
                  <Badge className={categoryColors[event.category as keyof typeof categoryColors]}>
                    {event.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2 text-primary" />
                  {event.date}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="h-4 w-4 mr-2 text-primary" />
                  {event.time}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mr-2 text-primary" />
                  {event.location}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="h-4 w-4 mr-2 text-primary" />
                  {event.attendees}
                </div>
                <p className="text-gray-600 text-sm">
                  {event.description}
                </p>
                <Button variant="outline" size="sm" className="w-full mt-4">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <Button size="lg" className="px-8">
            View All Events
          </Button>
        </div>
      </div>
    </section>
  );
}