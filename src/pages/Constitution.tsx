import {Download} from "lucide-react";


export function Constitution() {
    return (
        <section id="Docs" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">

                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                        Constitution & By-Laws
                    </h2>

                    <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
                        View the official Constitution and By-Laws of the East Conference Lay Organization.
                    </p>

                    <div className="mt-6">
                        <a
                            href="/pdfs/East Conference Lay Constitution and Bylaws.pdf"
                            download
                            className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-200"
                        >
                            <Download size={18} />
                            Download PDF
                        </a>
                    </div>
                </div>

                {/* PDF Card */}
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">

                    {/* Top Bar (makes it feel integrated) */}
                    <div className="flex items-center justify-between px-6 py-4 bg-gray-100 border-b">
                        <span className="font-medium text-gray-700">
                            East Conference Constitution
                        </span>

                        <a
                            href="/pdfs/East Conference Lay Constitution and Bylaws.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium text-blue-600 hover:text-blue-800 transition"
                        >
                            Open in New Tab
                        </a>
                    </div>

                    {/* PDF Viewer */}
                    <div className="h-[80vh] w-full">
                        <iframe
                            src="/pdfs/East Conference Lay Constitution and Bylaws.pdf#toolbar=0"
                            title="Constitution PDF"
                            className="w-full h-full"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
}