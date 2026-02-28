import {Download, ExternalLink, FileText} from "lucide-react";

export function Constitution() {
    const pdfUrl = "https://eastconferencelay.org/pdfs/East%20Conference%20Lay%20Constitution%20and%20Bylaws.pdf";
    const googleViewerUrl = `https://docs.google.com/gview?url=${encodeURIComponent(pdfUrl)}&embedded=true`;

    return (
        <section id="Docs" className="py-24 bg-gradient-to-b from-gray-50 to-white">
            <div className="container mx-auto px-4 max-w-6xl">

                {/* Section Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 text-[#004a99] font-semibold mb-3">
                        <FileText size={18} />
                        Official Governing Document
                    </div>

                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                        Constitution & By-Laws
                    </h2>

                    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                        View the official Constitution and By-Laws of the East Conference Lay Organization of the Eleventh Episcopal District.
                    </p>
                </div>

                {/* PDF Card */}
                <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">

                    {/* Top Bar */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 px-6 py-5 bg-[#004a99] text-white">
                        <span className="font-semibold text-lg">
                            East Conference Constitution
                        </span>

                        <div className="flex gap-3">
                            <a
                                href={pdfUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl transition text-sm font-medium"
                            >
                                <ExternalLink size={16} />
                                Open Fullscreen
                            </a>

                            <a
                                href={pdfUrl}
                                download
                                className="inline-flex items-center gap-2 bg-white text-[#004a99] hover:bg-gray-100 px-4 py-2 rounded-xl transition text-sm font-medium"
                            >
                                <Download size={16} />
                                Download
                            </a>
                        </div>
                    </div>

                    {/* PDF Viewer */}
                    <div className="h-[70vh] md:h-[85vh] w-full bg-gray-100">
                        <iframe
                            src={googleViewerUrl}
                            title="Constitution PDF"
                            className="w-full h-full border-none"
                        />
                    </div>
                </div>

                {/* Subtle Footer Note */}
                <p className="text-center text-sm text-gray-500 mt-6">
                    If you experience viewing issues on mobile devices, please use the “Open Fullscreen” option.
                </p>
            </div>
        </section>
    );
}