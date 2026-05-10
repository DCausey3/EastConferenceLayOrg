'use client';
import { Card, CardContent } from "./ui/card";
import { Book, HeartHandshake, Sparkles } from "lucide-react";
import { useState } from "react";

export function About() {




    return (
        <section id="about" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">

                {/* ------------------- HEADER ------------------- */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                        About the AME Church
                    </h2>
                    <p className="text-xl text-gray-600 max-w-4xl mx-auto">
                        The African Methodist Episcopal Church embraces the motto:
                        <span className="block mt-2 font-semibold text-gray-900">
              “God Our Father, Christ Our Redeemer, the Holy Spirit Our Comforter, Humankind Our Family.”
            </span>
                    </p>
                </div>

                {/* ------------------- FEATURE CARDS ------------------- */}
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    <Card className="text-center p-6 bg-white shadow-lg hover:shadow-xl transition-shadow">
                        <CardContent className="space-y-4">
                            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                                <Book className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="text-xl font-semibold">Biblical Foundation</h3>
                            <p className="text-gray-600">
                                The A.M.E. Church stands firmly on Scripture, The Apostles’ Creed,
                                and the Twenty-Five Articles of Religion.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="text-center p-6 bg-white shadow-lg hover:shadow-xl transition-shadow">
                        <CardContent className="space-y-4">
                            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                                <Sparkles className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="text-xl font-semibold">Methodist Heritage</h3>
                            <p className="text-gray-600">
                                Rooted in Wesleyan theology, our doctrine aligns with the historic Methodist Church.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="text-center p-6 bg-white shadow-lg hover:shadow-xl transition-shadow">
                        <CardContent className="space-y-4">
                            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                                <HeartHandshake className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="text-xl font-semibold">A Church for All</h3>
                            <p className="text-gray-600">
                                Born in the struggle for dignity and equality, the A.M.E. Church
                                affirms that all people are God’s family.
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* ------------------- APOSTLES CREED ------------------- */}
                <div className="bg-white rounded-lg p-8 shadow-lg mb-12">
                    <h3 className="text-2xl font-semibold mb-4">Apostles’ Creed</h3>
                    <p className="text-gray-700 leading-relaxed">
                        I believe in God the Father Almighty, Maker of heaven and earth;
                        and in Jesus Christ His only Son our Lord, who was conceived by the Holy Spirit,
                        born of the Virgin Mary, suffered under Pontius Pilate, was crucified, dead, and buried.
                        The third day He arose from the dead; He ascended into heaven, and sitteth at the right hand
                        of God the Father Almighty; from thence He shall come to judge the quick and the dead.
                        I believe in the Holy Spirit, the Church Universal, the communion of saints,
                        the forgiveness of sins, the resurrection of the body, and the life everlasting. Amen.
                    </p>
                </div>
                <div className="bg-white rounded-lg p-8 shadow-lg mb-12">
                    <h3 className="text-2xl font-semibold mb-4">
                        About the AME Church
                    </h3>

                    <p className="mb-4 text-gray-700">
                        The African Methodist Episcopal (A.M.E.) Church was officially organized in 1816
                        in Philadelphia, Pennsylvania under the leadership of Bishop Richard Allen.
                        It was formed in response to racial discrimination experienced by African Americans
                        within Methodist congregations and became the first independent Protestant
                        denomination founded by people of African descent.
                    </p>

                    <p className="mb-4 text-gray-700">
                        Since its founding, the A.M.E. Church has remained committed to worship,
                        evangelism, education, social justice, and the uplift of all people.
                        Its connectional structure spans the United States and multiple continents,
                        continuing a legacy of faith, resilience, and service.
                    </p>

                    <p className="mb-4 text-gray-700">
                        The 11th Episcopal District oversees A.M.E. churches throughout Florida
                        and the Bahamas, carrying forward the mission of worship, discipleship,
                        and community engagement within our region.
                    </p>

                    <p className="mb-4 text-gray-700">
                        The District is under the episcopal leadership of The Right Reverend Bishop
                        Marvin C. Zanders, II, Presiding Prelate, and Episcopal Supervisor
                        Winifred Houston Zanders.
                    </p>

                    <div className="border-t pt-12 mt-12">

                        <div className="flex flex-col md:flex-row md:space-x-12">

                            <div className="flex-1 mt-6 mb-4">
                                <h4 className="text-xl font-semibold mb-3">11th Episcopal District Leadership</h4>
                                <ul className="space-y-2 text-gray-700">
                                    <li>
                                        <strong>The Right Reverend Bishop Marvin C. Zanders, II</strong> – Presiding Prelate
                                    </li>
                                    <li>
                                        <strong>Episcopal Supervisor Winifred Houston Zanders</strong>
                                    </li>
                                </ul>
                            </div>

                            <div className="flex-1 mt-6 mb-4">
                                <h4 className="text-xl font-semibold mb-3">East Conference Leadership</h4>
                                <ul className="space-y-2 text-gray-700">
                                    <li><strong>Elder Elizabeth Elaine Yates</strong> – Suwannee North District</li>
                                    <li><strong>Elder Tony D. Hansberry</strong> – Alachua Central District</li>
                                    <li><strong>Consultant Kathi Hansberry</strong></li>
                                    <li><strong>Elder Karl V. Smith</strong> – South District</li>
                                    <li><strong>Consultant Diane M. Smith</strong></li>
                                </ul>
                            </div>

                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4">
                        <a
                            href="https://www.ame-church.com/our-church/our-history/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 bg-primary text-white rounded-lg shadow hover:opacity-90 transition"
                        >
                            Official AME Church Website
                        </a>

                        <a
                            href="https://www.11thamec.org/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition"
                        >
                            11th Episcopal District Website
                        </a>
                    </div>
                </div>


            </div>
        </section>
    );
}
