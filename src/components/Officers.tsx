import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { User } from "lucide-react";

interface Officer {
  title: string;
  name: string;
  isVacant?: boolean;
}

const officers: Officer[] = [
  { title: "President", name: "Nicholas A. Causey, Sr." },
  { title: "1st Vice President", name: "Carolyn Y. Floyd" },
  { title: "2nd Vice President", name: "Vacant", isVacant: true },
  { title: "3rd Vice President", name: "Dessie Mathews" },
  { title: "Recording Secretary", name: "Shirley Green-Brown" },
  { title: "Corresponding Secretary", name: "Robyne Edwards" },
  { title: "Treasurer", name: "Vacant", isVacant: true },
  { title: "Financial Secretary", name: "Filicia Fair" },
  { title: "Chaplain", name: "Brenda Green" },
  { title: "Parliamentarian", name: "Carla Blalock" },
  { title: "Historiographer", name: "Dionne Arline" },
  { title: "Director of Lay Activities", name: "Delphine Jackson" },
  { title: "Director of Public Relations", name: "Vacant", isVacant: true },
  { title: "Director of Lay Benevolent", name: "Maria Pearson Cole" },
  { title: "Young Adult Representative", name: "Garian Cason" },
  { title: "Registrar", name: "Jacqueline Bryant" },
    { title: "Suwannee-North District President", name: "Rhoshonda L. Herring" },
    { title: "Alachua-Central District President", name: "Sharon Causey" },
    { title: "South District President", name: "LuCretia McBride" },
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
            <Card key={index} className={`${officer.isVacant ? 'border-dashed border-gray-300' : 'border-solid'} hover:shadow-lg transition-shadow`}>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-center mb-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    officer.isVacant 
                      ? 'bg-gray-100 text-gray-400' 
                      : 'bg-primary text-white'
                  }`}>
                    <User className="w-6 h-6" />
                  </div>
                </div>
                <CardTitle className={`text-center text-lg ${
                  officer.isVacant ? 'text-gray-500' : 'text-gray-900'
                }`}>
                  {officer.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className={`text-center font-medium ${
                  officer.isVacant 
                    ? 'text-gray-400 italic' 
                    : 'text-gray-700'
                }`}>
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