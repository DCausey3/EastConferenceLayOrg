'use client';
import { Card, CardContent } from "./ui/card";
import { FileDown } from "lucide-react";

export function DocumentCenter() {
  return (
    <section id="Docs" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Important Documentation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Download and Print Important Documents
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="text-center p-6 bg-white shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="space-y-4">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                        <FileDown className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold">ECLO Constitution and Bylaws</h3>
                    <a href="/pdfs/East Conference Lay Constitution and Bylaws.pdf" target="_blank" rel="noopener noreferrer">
                        View Constitution &amp; Bylaws (PDF)
                    </a>
                </CardContent>
            </Card>

          <Card className="text-center p-6 bg-white shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <FileDown className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">ECLO Letter of Intent (2025 Archive)</h3>
                <a href="/pdfs/ECLO Letter of Intent 2025.pdf" target="_blank" rel="noopener noreferrer">
                    View 2025 Letter of Intent (PDF)
                </a>
            </CardContent>
          </Card>
          

          
          {/*<Card className="text-center p-6 bg-white shadow-lg hover:shadow-xl transition-shadow">*/}
          {/*  <CardContent className="space-y-4">*/}
          {/*    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">*/}
          {/*      <HandHeart className="h-8 w-8 text-white" />*/}
          {/*    </div>*/}
          {/*    <h3 className="text-xl font-semibold">Service</h3>*/}
          {/*    <p className="text-gray-600">*/}
          {/*      Serving others and making a positive impact in our local and global communities.*/}
          {/*    </p>*/}
          {/*  </CardContent>*/}
          {/*</Card>*/}
        </div>
      </div>
    </section>
  );
}