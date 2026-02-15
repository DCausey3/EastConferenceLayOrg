import { Card, CardContent } from "./ui/card";
import { Book, HeartHandshake, Sparkles } from "lucide-react";
import { useState } from "react";

export function About() {
    const [openArticle, setOpenArticle] = useState(null);

    const toggleArticle = (id) => {
        setOpenArticle(openArticle === id ? null : id);
    };

    const articles = [
        {
            id: 1,
            title: "1. Of Faith in the Holy Trinity",
            text: "There is but one living and true God, everlasting, without body or parts, of infinite power, wisdom and goodness; " +
                "the maker and preserver of all things, both visible and invisible. And in unity of this God-head, " +
                "there are three persons of one substance, power and eternity; the Father, the Son and the Holy Ghost."
        },
        {
            id: 2,
            title: "2. Of the Word or Son of God, Who Was Made Very Man",
            text: "The Son, who is the Word of the Father, the very and eternal God, of one substance with the Father, " +
                "took man’s nature in the womb of the blessed Virgin; so that two whole and perfect natures," +
                " that is to say, the God-head and manhood, were joined together in one person, never to be divided, " +
                "whereof is one Christ, very God and very man, who suffered, was crucified, dead and buried, to reconcile his Father to us," +
                " and to be a sacrifice, " +
                "not only for original guilt, but also for actual sins of men."
        },
        {
            id: 3,
            title: "3. Of the Resurrection of Christ",
            text: "Christ did truly rise from the dead, and took again his body with all " +
                "things appertaining to the perfection of man’s nature, " +
                "wherewith he ascended into heaven, and sitteth until he returns to judge all men at last day."
        },
        {
            id: 4,
            title: "4. OF THE HOLY GHOST",
            text: "The Holy Ghost, proceeding from the Father and the Son, " +
                "is of one substance, majesty and glory with the Father and the Son, very and eternal God."
        },
        {
            id: 5,
            title: "5. THE SUFFICIENCY OF THE HOLY SCRIPTURES FOR SALVATION",
            intro: `The Holy Scripture containeth all things necessary to salvation; so that 
whatever is not read therein, nor may be proved thereby, is not to be required 
of any man, that it should be believed as an article of faith, or be thought 
requisite or necessary to salvation.

In the name of the Holy Scriptures, we do understand those canonical books of 
the Old and New Testament, of whose authority was never any doubt in the Church.`,

            canonicalBooks: [
                "Genesis",
                "Exodus",
                "Leviticus",
                "Numbers",
                "Deuteronomy",
                "Joshua",
                "Judges",
                "Ruth",
                "The First Book of Samuel",
                "The Second Book of Samuel",
                "The First Book of Kings",
                "The Second Book of Kings",
                "The First Book of Chronicles",
                "The Second Book of Chronicles",
                "The Book of Ezra",
                "The Book of Nehemiah",
                "The Book of Esther",
                "The Book of Job",
                "The Book of Psalms",
                "The Book of Lamentations",
                "The Proverbs",
                "Ecclesiastes (The Preacher)",
                "Cantica / Song of Solomon",
                "Four Prophets, the Greater",
                "Twelve Prophets, the Lesser"
            ],

            conclusion: `All the books of the New Testament as they are commonly 
received, we do receive and account canonical.`
        },
        {
            id: 6,
            title: "6. OF THE OLD TESTAMENT",
            text: "The Old Testament is not contrary to the New; for both in the Old and the New Testament, everlasting life is offered to mankind by Christ, who is the only Mediator between God and man, being both God and man. Wherefore, they are not to be heard, who feign that the old fathers did look only for transitory promises. Although the law given from God by Moses, as touching ceremonies and rites, doth not bind Christians, nor ought the civil precepts thereof of necessity be received in any commonwealth; " +
                "yet notwithstanding, no Christian whatsoever is free from the obedience of the Commandments, which are called moral."
        },
        {
            id: 7,
            title: "7. OF ORIGINAL OR BIRTH SIN",
            text: "Original sin standeth not in the following of Adam (as the Pelagians do vainly talk) but it is the corruption of the nature of every man, that naturally is engendered of the offspring of Adam, " +
                "whereby man is very far gone from original righteousness, and of his own nature inclined to evil, and that continually."
        },
        {
            id: 8,
            title: "8. OF FREE WILL",
            text: "The condition of man after the fall of Adam is such that he cannot turn and prepare himself by his own natural strength " +
                "and works to faith, and calling upon God; wherefore, we have no power to do good works, pleasant and acceptable to God, without the grace of God; " +
                "by Christ preventing us, that we may have a good will, and working with us, when we have that good will."
        },
        {
            id: 9,
            title: "9. OF THE JUSTIFICATION OF MAN",
            text: "We are accounted righteous before God only for the merit of our Lord and Savior, " +
                "Jesus Christ, by faith, and not by our own works or deservings; " +
                "wherefore, that we are justified by faith only, is a most wholesome doctrine, and very full of comfort."
        },
        {
            id: 10,
            title: "10. OF GOOD WORKS",
            text: "Although good works, which are the fruit of faith, and follow after justification, " +
                "cannot put away our sins, and endure the severity of God’s judgments: yet are they pleasing and acceptable to God in Christ, and spring out of a true and lively faith," +
                " insomuch that they by them a lively faith may be as evidently known, as a tree is discerned by its fruit."
        },
        {
            id: 11,
            title: "11. OF WORKS OF SUPEREROGATION",
            text: "Voluntary works, besides, over and above God’s Commandments, " +
                "which they call works of supererogation, cannot be taught without arrogancy and impiety. " +
                "For by them men do declare that they do not only render unto God as much as they are bound to do, " +
                "but that they do more for His sake than of bounden duty is required; " +
                "whereas Christ said plainly,” When ye have done all that is commanded you, say, we are unprofitable servants.”"
        },
        {
            id: 12,
            title: "12. OF SIN AFTER JUSTIFICATION",
            text: "Not every sin willingly committed after justification is the sin against the Holy Ghost, and unpardonable. " +
                "Wherefore, the grant of repentance is not to be denied to such as fall into sin after justification. " +
                "After we have received the Holy Ghost, we may depart from grace given, and fall into sin, and by the grace of God, rise again," +
                " and amend your lives. And therefore they are to be condemned who say they can do no more sin as long as they live here;" +
                " or deny the place of forgiveness to such as truly repent."
        },
        {
            id: 13,
            title: "13. OF THE CHURCH",
            text: "The visible Church of Christ is a congregation of faithful men, " +
                "in which the pure Word of God is preached, and the sacraments duly administered according to Christ’s ordinance, " +
                "in all those things that of necessity are requisite to the same.."
        },
        {
            id: 14,
            title: "14. OF PURGATORY",
            text: "The Romish doctrine concerning purgatory, pardon, worshipping, and adoration, as well as images, as of relics, and also invocations of saints, is a fond thing, vainly invented, and grounded upon no warrant of Scripture, but repugnant of the Word of God."
        },

        {
            id: 15,
            title: "15. OF SPEAKING IN THE CONGREGATION IN SUCH A TONGUE AS THE PEOPLE UNDERSTAND",
            text: "It is a thing plainly repugnant to the Word of God, and the custom of the primitive Church, to have public prayer in the Church, or to minister the Sacraments, in a tongue not understood by the people."
        },

        {
            id: 16,
            title: "16. OF THE SACRAMENTS",
            text: "Sacraments ordained of Christ are not only badges or tokens of Christian men’s profession, but rather they are certain signs of grace, and God’s good will towards us, by which He works invisibly in us, not only quickening but also strengthening and confirming our faith in Him.\n\nThere are two Sacraments ordained of Christ our Lord in the Gospel: Baptism and the Supper of the Lord.\n\nThose five commonly called sacraments — Confirmation, Penance, Orders, Matrimony, and Extreme Unction — are not to be counted as Sacraments of the Gospel, being such as have partly grown from the corrupt following of the Apostles and partly are states of life allowed in Scripture, yet have not the nature of Baptism and the Lord’s Supper, for they have no visible sign or ceremony ordained by God.\n\nThe Sacraments were not ordained by Christ to be gazed upon or carried about, but that we should duly use them. And in those who receive them worthily, they have a wholesome effect and operation; but those who receive them unworthily purchase to themselves condemnation, as St. Paul saith."
        },

        {
            id: 17,
            title: "17. OF BAPTISM",
            text: "Baptism is not only a sign of profession and mark of difference, but it is also a sign of regeneration or the new birth. The baptism of young children is to be retained in the Church."
        },

        {
            id: 18,
            title: "18. OF THE LORD’S SUPPER",
            text: "The Supper of the Lord is not only a sign of the love that Christians ought to have among themselves, but rather is a Sacrament of our redemption by Christ’s death. To such as rightly, worthily, and with faith receive it, the bread which we break is a partaking of the body of Christ, and likewise the cup of blessing is a partaking of the blood of Christ.\n\nTransubstantiation, or the change of the substance of bread and wine, cannot be proved by Holy Scripture, is repugnant to its plain words, overthrows the nature of a Sacrament, and has given rise to many superstitions.\n\nThe body of Christ is given, taken, and eaten in the Supper only after a heavenly and spiritual manner, and the means by which the body of Christ is received and eaten is faith.\n\nThe Sacrament of the Lord’s Supper is not by Christ’s ordinance reserved, carried about, lifted up, or worshipped."
        },

        {
            id: 19,
            title: "19. OF BOTH KINDS",
            text: "The cup of the Lord is not to be denied to the lay people; for both parts of the Lord’s Supper, by Christ’s ordinance and commandment, ought to be administered to all Christians alike."
        },

        {
            id: 20,
            title: "20. OF THE ONE OBLATION OF CHRIST, FINISHED UPON THE CROSS",
            text: "The offering of Christ, once made, is the perfect redemption, propitiation, and satisfaction for all the sins of the whole world, both original and actual. There is none other satisfaction for sin but that alone.\n\nWherefore the sacrifice of masses, in which it is commonly said that the priest offers Christ for the quick and the dead to have remission of pain or guilt, is a blasphemous fable and dangerous deceit."
        },

        {
            id: 21,
            title: "21. OF THE MARRIAGE OF MINISTERS",
            text: "The ministers of Christ are not commanded by God’s law to vow the estate of single life or to abstain from marriage. Therefore, it is lawful for them, as for all other Christians, to marry at their discretion, as they shall judge the same to serve best to godliness."
        },

        {
            id: 22,
            title: "22. OF THE RITES AND CEREMONIES OF CHURCHES",
            text: "It is not necessary that rites and ceremonies should be in all places the same or exactly alike, for they have always been different and may be changed according to the diversity of countries, times, and manners, so long as nothing is ordained against God’s Word.\n\nWhoever, through private judgment, willingly breaks the rites and ceremonies of the Church to which he belongs — which are not repugnant to the Word of God and are approved by common authority — ought to be rebuked openly, so that others may fear to do the same.\n\nEvery particular Church may ordain, change, or abolish rites and ceremonies that all things may be done to edification."
        },

        {
            id: 23,
            title: "23. OF THE RULERS OF THE UNITED STATES OF AMERICA",
            text: "The President, the Congress, the General Assemblies, the Governors, and the Councils of State, as the delegates of the people, are the rulers of the United States of America according to the division of powers made by the Constitution of the United States and by the constitutions of their respective states.\n\nThe African Methodist Episcopal Church acknowledges its organization in the United States, but it is an international Christian body with a global witness. Article 23 presumes the duty of all Christian citizens to obey just laws, support civil government, and uphold the constitution of the nation in which they hold citizenship.\n\nObedience to civil government was honored by Christ and His apostles, and all just governments rightly commend the loyalty, support, and defense of the Christian men and women they protect."
        },

        {
            id: 24,
            title: "24. OF CHRISTIAN MEN’S GOODS",
            text: "The riches and goods of Christians are not common as touching rights, titles, and possession, as some falsely boast. Nevertheless, every person ought, out of the things he possesses, to give alms to the poor according to his ability."
        },

        {
            id: 25,
            title: "25. OF A CHRISTIAN MAN’S OATH",
            text: "Vain and rash swearing is forbidden to Christian men by our Lord Jesus Christ and by James His Apostle. Yet the Christian religion does not prohibit a man from swearing when required by the magistrate in a cause of faith and charity, so long as it is done according to the prophet’s teaching — in justice, judgment, and truth."
        }

    ];

    return (
        <section id="about" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">

                {/* ------------------- HEADER ------------------- */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                        Our Beliefs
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
                        I believe in God the Father Almighty, Maker of heaven and earth, and
                        in Jesus Christ his only son our Lord who was conceived by the Holy Spirit,
                        born of the Virgin Mary, suffered under Pontius Pilate, was crucified, dead;
                        and buried. The third day he arose from the dead’ he ascended into heaven and sitteth at the right hand of God the Father Almighty;
                        from thence he shall come to judge the quick and the dead. I believe in the Holy Spirit, the Church Universal,
                        the communion of saints, the forgiveness of sins, the resurrection of the body and the life everlasting. Amen.
                    </p>
                </div>
                <div className="bg-white rounded-lg p-8 shadow-lg mb-12">
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold">Articles 25</h2>
                    {articles.map((article) => (
                        <div
                            key={article.id}
                            className="border rounded-lg py-4 px-8 bg-gray-50 cursor-pointer"
                            onClick={() => toggleArticle(article.id)}
                        >
                            <h4 className="font-semibold text-lg flex justify-between items-center">
                                {article.title}
                                <span className="text-primary text-xl">
          {openArticle === article.id ? "-" : "+"}
        </span>
                            </h4>

                            {openArticle === article.id && (
                                <div className="mt-2 text-gray-700 leading-relaxed space-y-4">

                                    {/* If article uses simple text */}
                                    {article.text && (
                                        <p className="whitespace-pre-line">
                                            {article.text}
                                        </p>
                                    )}

                                    {/* If article uses the special structured format */}
                                    {article.intro && (
                                        <p className="whitespace-pre-line">
                                            {article.intro}
                                        </p>
                                    )}

                                    {article.canonicalBooks && (
                                        <div>
                                            <h5 className="font-semibold mb-2">The Canonical Books:</h5>
                                            <ul className="list-disc list-inside space-y-1">
                                                {article.canonicalBooks.map((book, index) => (
                                                    <li key={index}>{book}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {article.conclusion && (
                                        <p className="whitespace-pre-line">
                                            {article.conclusion}
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
                </div>


            </div>
        </section>
    );
}
