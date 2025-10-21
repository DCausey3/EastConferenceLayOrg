import { Card, CardContent } from "./ui/card";
import { Heart, Users, HandHeart } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            About Our Organization
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            East Conference Lay Organization, proudly serving as part of the 11th Episcopal District 
            of the African Methodist Episcopal Church, has been strengthening our community for over 25 years 
            through faith, service, and fellowship.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="text-center p-6 bg-white shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Faith & Worship</h3>
              <p className="text-gray-600">
                Deepening our relationship with God through prayer, study, and worship services.
              </p>
            </CardContent>
          </Card>
          
          <Card className="text-center p-6 bg-white shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Community</h3>
              <p className="text-gray-600">
                Building lasting relationships and supporting one another through life's journey.
              </p>
            </CardContent>
          </Card>
          
          <Card className="text-center p-6 bg-white shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <HandHeart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Service</h3>
              <p className="text-gray-600">
                Serving others and making a positive impact in our local and global communities.
              </p>
            </CardContent>
          </Card>
        </div>
        
        <div className="bg-white rounded-lg p-8 shadow-lg">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
              <p className="text-gray-600 mb-4">
                As part of the African Methodist Episcopal Church tradition, we create a welcoming community 
                where individuals and families can grow in faith, find support, and serve others. We believe 
                in the power of unity and the importance of living out our values through action.
              </p>
              <p className="text-gray-600">
                Under the guidance of the 11th Episcopal District, our organization operates on the 
                principles of love, service, and fellowship, working to strengthen both our local 
                community and extend our reach to those in need worldwide.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">25+</span>
                </div>
                <div>
                  <h4 className="font-semibold">Years of Service</h4>
                  <p className="text-gray-600 text-sm">Serving our community since 1999</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">500+</span>
                </div>
                <div>
                  <h4 className="font-semibold">Active Members</h4>
                  <p className="text-gray-600 text-sm">Growing community of believers</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">50+</span>
                </div>
                <div>
                  <h4 className="font-semibold">Weekly Programs</h4>
                  <p className="text-gray-600 text-sm">Activities for all ages</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}