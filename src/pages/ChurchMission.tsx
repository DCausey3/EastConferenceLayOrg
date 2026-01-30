import { Card, CardContent } from "../components/ui/card";
import { Heart, Users, HandHeart } from "lucide-react";

export function ChurchMission() {
    return (
        <section id="Docs" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                         Lay Organization Mission
                    </h2>
                    <p>
                        The Mission of the AME Church is to minister to the social, spiritual, and physical development of all people.
                    </p>
                </div>


                <div className="bg-white rounded-lg p-8 shadow-lg">
                    <div className="grid  gap-8 items-center">
                        <div >
                            <h3 className="font-bold text-lg mt-6 text-center" >
                                THE VISION
                            </h3>
                            <p className="mb-4">
                                At every level of the Connection and in every local church, the AME Church shall engage in carrying out the spirit of the original Free African Society, out of which the AME Church evolved: that is, to seek out and save the lost, and to serve the needy.
                                It is also the duty of Church to continue to encourage all members to become involved in all aspects of church training.

                            </p>
                            <h3 className="font-bold text-lg mt-6 text-center">
                                THE PURPOSES
                            </h3>
                            <p className="mb-4">
                                The ultimate purposes are:
                            </p>

                            <ol type="1">
                                <li>
                                    Make available God’s biblical principles
                                </li>
                                <li>
                                    Spread Christ’s liberating gospel, and
                                </li>
                                <li>
                                    Provide continuing programs which will enhance the entire social development of all people.
                                </li>
                            </ol>
                            <h3 className="font-bold text-lg mt-6 text-center">
                                THE OBJECTIVE
                            </h3>

                            <p className="mb-4">
                                In order to meet the needs of every level of the Connection and in every local church,
                                the AME Church shall implement strategies to train all members in:
                            </p>
                            <ol type="1">
                                <li>
                                    Christian discipleship
                                </li>
                                <li>
                                    Christian leadership
                                </li>
                                <li>
                                    Current teaching methods and materials
                                </li>
                                <li>The history and significance of the AME Church
                                </li>
                                <li>social development to which all should be applied to daily living
                                </li>
                                <li>Each President of the Lay Organization or a duly elected representative of the
                                    local Station, Churches or Circuits Lay Organization located within the Districts
                                    of the East Annual Conference.
                                </li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}