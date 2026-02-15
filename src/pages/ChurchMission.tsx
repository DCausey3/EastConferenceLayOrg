import { Card, CardContent } from "../components/ui/card";
import { Heart, Users, HandHeart } from "lucide-react";

export function ChurchMission() {
    return (
        <section id="Docs" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
                        style={{
                            fontSize: 'clamp(1.875rem, 4vw, 2.25rem)',
                            fontWeight: 700,
                            color: '#111827',
                            marginBottom: '1rem'
                        }}>
                        AME Church Lay Organization Mission
                    </h2>
                    <p style={{
                        color: '#4B5563',
                        letterSpacing: '0.05em',
                        fontWeight: 500,
                        fontSize: '0.9rem'
                    }}>
                        ARTICLE II – MISSION STATEMENT, PURPOSE AND OBJECTIVES
                    </p>
                </div>


                <div className="bg-white rounded-lg p-8 shadow-lg"
                     style={{
                         backgroundColor: '#ffffff',
                         borderRadius: '0.75rem',
                         padding: 'clamp(1.5rem, 5vw, 3rem)',
                         boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                         maxWidth: '56rem',
                         margin: '0 auto'
                     }}>
                    <div className="grid  gap-8 items-center" style={{ color: '#374151', lineHeight: '1.7' }}>
                        <div >
                            <h3 className="font-bold text-lg mt-6 text-center"  style={{
                                fontWeight: 700,
                                fontSize: '1.125rem',
                                marginTop: '2rem',
                                textAlign: 'center',
                                color: '#1B365D', // Using your primary blue
                                textTransform: 'uppercase'
                            }}>
                                Section 1.
                            </h3>
                            <p className="mb-4" style={{ marginBottom: '1.5rem', textAlign: 'justify' }}>
                                The Lay Organization of the African Methodist Episcopal Church is commissioned to teach, train and empower its members for lay ministry, global leadership and service following the tenets of Jesus Christ.

                            </p>
                            <h3 className="font-bold text-lg mt-6 text-center" style={{
                                fontWeight: 700,
                                fontSize: '1.125rem',
                                marginTop: '2rem',
                                textAlign: 'center',
                                color: '#1B365D', // Using your primary blue
                                textTransform: 'uppercase'
                            }}>
                                Section 2.
                            </h3>
                            <p className="mb-4" style={{ marginBottom: '1.5rem', textAlign: 'justify' }}>
                                The purpose of this organization shall be to organize and train the laity of the African Methodist Episcopal Church so that lay persons may maximally utilize their God given abilities (page 471), and skills to improve and extend the kingdom, to create happiness, peace, and harmony among its members.
                            </p>
                            <h3 className="font-bold text-lg mt-6 text-center" style={{
                                fontWeight: 700,
                                fontSize: '1.125rem',
                                marginTop: '2rem',
                                textAlign: 'center',
                                color: '#1B365D', // Using your primary blue
                                textTransform: 'uppercase'
                            }}>
                                Section 3.
                            </h3>
                            <p className="mb-4" style={{ marginBottom: '1.5rem', textAlign: 'justify' }}>
                                Objectives – To accomplish this purpose, the following objectives are adopted;
                            </p>


                            <ol className="list-lower-alpha list-outside pl-6 mt-6 space-y-3" style={{
                                listStyleType: "lower-alpha",
                                paddingLeft: "1.5rem",
                                marginTop: "1.5rem"
                            }}>
                                <li>
                                    To instill in the membership of the church a love for, and an appreciation of the history, traditions, principles and development of African Methodism by encouraging, motivating, and educating all lay persons,
                                </li>
                                <li>To keep forever alive the sacred memory of Richard Allen, the illustrious founder of the AMEC.

                                </li>
                                <li>To advocate respect and loyalty at all times to constituted authority and leadership.
                                </li>
                                <li>To encourage the laity to support the total program of the church in the local congregation, in the community, and throughout the Connection.
                                </li>
                                <li>To foster a systematic and regular study of The Doctrine and Discipline of the African Methodist Episcopal Church and parliamentary procedure, to the end that greater knowledge and information may be disseminated among the laity, and with the further purpose of encouraging lay members to participate more largely in the general functioning and supervision of the African Methodist Episcopal Church.
                                </li>
                                <li>To foster, influence, and support all constructive and progressive legislation for the church that promotes the teachings of Jesus Christ.
                                </li>
                                <li>To encourage development, recognition, and utilization of the most appropriate operational practices and modern technology in conducting the activities of the African Methodist Episcopal Church.
                                </li>
                                <li>To promote the spread of personal evangelism through activities designed to prepare lay members for appropriately conveying God’s Word.
                                </li>
                                <li>To provide training in Christian stewardship, which causes lay members to recognize that the connotation of stewardship addresses more than giving money.
                                </li>
                                <li>To increase the circulation of church periodicals.
                                </li>
                                <li>To provide for the orderly and systematic training of lay persons, especially officers, in order that they might more effectively perform their service responsibilities.
                                </li>
                                <li>To promote activities which will result in harmonious fellowship for lay persons throughout the Connection.
                                </li>
                                <li>To help in the support of the AME educational institutions.
                                </li>
                                <li>To give financial assistance to the Connectional Lay Economic Development Corporation (CLEDC) in support of Connectional programs.
                                </li>


                            </ol>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}