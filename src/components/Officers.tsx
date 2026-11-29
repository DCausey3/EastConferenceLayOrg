'use client';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { User } from "lucide-react";

interface Officer {
  title: string;
  name: string;
  district?: string;
  isVacant?: boolean;
    image?: string; // Optional image URL for the officer
    imagePosition?: string; // e.g. "center", "top", "bottom", "30% 20%"
}

const officers: Officer[] = [
  { title: "President", name: "Nicholas A. Causey, Sr.", image:'/Leadership/NicholasCausey.jpg',  imagePosition: '50% 5%'},
  { title: "1st Vice President", name: "Carolyn Y. Floyd" ,image:'/Leadership/CarolynFloyd.jpg',  imagePosition: '50% 14%' },
  { title: "2nd Vice President", name: "Reginald Robinson", image:'/Leadership/ReginaldRobinson.jpg',  imagePosition: '50% 10%' },
  { title: "3rd Vice President", name: "Dessie Mathews", image:'/Leadership/DessieMatthews.jpg',  imagePosition: '50% 2%' },
  { title: "Recording Secretary", name: "Shirley Green-Brown", image:'/Leadership/ShirleyBrown.jpg',  imagePosition: '50% 8%' },
  { title: "Corresponding Secretary", name: "Robyne Edwards" },
  { title: "Treasurer", name: "Vacant", isVacant: true, image:'/AMELogo.png',  imagePosition: '50% 10%' },
  { title: "Financial Secretary", name: "Filicia Fair" , image:'/Leadership/FaliciaFair.jpg',  imagePosition: '50% 10%' },
  { title: "Chaplain", name: "Laura Hamilton" ,  imagePosition: '50% 15%' },
  { title: "Parliamentarian", name: "Carla Blalock" },
  { title: "Historiographer", name: "Dionne Arline" , image:'/Leadership/Dionne.jpg',  imagePosition: '50% 20%' },
  { title: "Director of Lay Activities", name: "Delphine Jackson" ,  image:'/Leadership/DelphineJackson.jpg',  imagePosition: '50% 25%' },
  { title: "Director of Public Relations", name: "Vacant", isVacant: true , image:'/AMELogo.png',  imagePosition: '50% 10%' },
  { title: "Director of Lay Benevolent", name: "Maria Pearson Cole", image:'/Leadership/MariaCole.jpg',  imagePosition: '50% 5%' },
  { title: "Young Adult Representative", name: "Vacant" , isVacant: true , image:'/AMELogo.png',  imagePosition: '50% 10%'},
  { title: "Registrar", name: "Jacqueline Bryant" },
  { district: "Suwannee-North", title: "District President", name: "Carla Blalock" },
  { district: "Alachua-Central", title: "District President", name: "Sharon Causey", image:'/Leadership/SharonCausey.jpg',  imagePosition: '50% 10%' },
  { district: "South", title: "District President", name: "LuCretia McBride", image:'/Leadership/LuCretia.jpg',  imagePosition: '50% 15%' },
];

export function Officers() {
  return (
    <section id="officers" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Our Leadership
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the dedicated Executive Board serving the East Conference Lay Organization
            in the 11th Episcopal District of the AME Church.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {officers.map((officer, index) => (
              <Card key={index} className={`${officer.isVacant ? 'border-dashed border-gray-300' : 'border-solid'} hover:shadow-lg transition-shadow overflow-hidden`}>
                  {/* Full-width image at top, or colored header fallback */}
                  {officer.image ? (
                      <div className="w-full h-72 overflow-hidden">
                          <img
                              src={officer.image}
                              alt={officer.name}
                              className="w-full h-full object-cover object-top"
                              style={{ objectPosition: officer.imagePosition ?? 'center top' }}
                          />
                      </div>
                  ) : (
                      <div className={`w-full h-72 flex items-center justify-center ${
                          officer.isVacant ? 'bg-gray-100' : 'bg-primary'
                      }`}>
                          <User className={`w-16 h-16 ${officer.isVacant ? 'text-gray-400' : 'text-white'}`} />
                      </div>
                  )}

                  <CardHeader className="pb-2">
                      {officer.district && (
                          <p className="mb-1 text-center text-sm font-medium text-gray-500">
                              {officer.district} District
                          </p>
                      )}
                      <CardTitle className={`text-center text-lg ${officer.isVacant ? 'text-gray-500' : 'text-gray-900'}`}>
                          {officer.title}
                      </CardTitle>
                  </CardHeader>
                  <CardContent>
                      <p className={`text-center font-medium ${officer.isVacant ? 'text-gray-400 italic' : 'text-gray-700'}`}>
                          {officer.name}
                      </p>
                  </CardContent>
              </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white rounded-lg p-8 shadow-sm border">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Interested in Serving?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              We welcome dedicated members who feel called to serve in leadership roles. 
              If you're interested in filling a vacant position or learning more about 
              officer responsibilities, please contact us.
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Get Involved
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}