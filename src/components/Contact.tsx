'use client';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import {useState} from "react";

export function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    // 1. Create the state for the form
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });

    // 2. Handle input changes
    const handleChange = (e: { target: { id: any; value: any; }; }) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    // 3. Update your submit function to use the state
    const handleSubmit = async (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        const payload = {
            ...formData,
            org: 'east' // This ensures it goes to alachuacentraldeistrict@gmail.com
        };

        try {
            const response = await fetch('https://be66w66vol.execute-api.us-east-2.amazonaws.com/prod/handle', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });
            if (response.ok) {
                setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    phone: '',
                    subject: '',
                    message: '',
                });
                alert("Message sent successfully!");
            }
        } catch (error) {
            console.error("Error sending email", error);
            alert("There was an error sending your message. Please try again.");
        } finally {
            setIsSubmitting(false); // Stop loading state regardless of outcome
        }
    };
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We'd love to hear from you! Whether you have questions,
            or need support, we're here to help.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Send East Conference Lay a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                        First Name
                      </label>
                      <Input id="firstName" value={formData.firstName} onChange={handleChange} placeholder="Your first name" required/>
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                        Last Name
                      </label>
                      <Input id="lastName" placeholder="Your last name" value={formData.lastName} onChange={handleChange} required />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <Input id="email" type="email" placeholder="your.email@example.com" value={formData.email} onChange={handleChange} required/>
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Phone
                    </label>
                    <Input id="phone" type="tel" placeholder="(555) 123-4567" value={formData.phone} onChange={handleChange} required />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                      Subject
                    </label>
                      <Input id="subject" placeholder="How can we get invovled?"  value={formData.subject} onChange={handleChange} required/>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      Message
                    </label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell us more about how we can help or what you'd like to know..."
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full"  disabled={isSubmitting}>
                      {isSubmitting ? "Sending.." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/*<div className="flex items-start space-x-3">*/}
                {/*  <MapPin className="h-5 w-5 text-primary mt-1" />*/}
                {/*  <div>*/}
                {/*    <h4 className="font-semibold">Address</h4>*/}
                {/*    <p className="text-gray-600 text-sm">*/}
                {/*      123 Faith Avenue<br />*/}
                {/*      Community City, CC 12345*/}
                {/*    </p>*/}
                {/*  </div>*/}
                {/*</div>*/}
                {/*<div className="flex items-start space-x-3">*/}
                {/*  <Phone className="h-5 w-5 text-primary mt-1" />*/}
                {/*  <div>*/}
                {/*    <h4 className="font-semibold">Phone</h4>*/}
                {/*    <p className="text-gray-600 text-sm">(555) 123-4567</p>*/}
                {/*  </div>*/}
                {/*</div>*/}
                <div className="flex items-start space-x-3">
                    <div className="flex items-start gap-4">
                        <Mail className="h-5 w-5 text-primary mt-1" />

                        <div>
                            <h4 className="font-semibold">Email</h4>

                            <a
                                href="mailto:Eastconlay@gmail.com"
                                className="text-gray-600 text-sm hover:text-primary underline"
                            >
                                Eastconlay@gmail.com
                            </a>

                            <p className="text-gray-600 text-sm">
                                11th Episcopal District East Conference Lay Organization - AME Church
                            </p>
                        </div>
                    </div>
                </div>
              </CardContent>
            </Card>
            
            {/*<Card className="shadow-lg">*/}
            {/*  <CardHeader>*/}
            {/*    <CardTitle>Office Hours</CardTitle>*/}
            {/*  </CardHeader>*/}
            {/*  <CardContent className="space-y-3">*/}
            {/*    <div className="flex items-center space-x-3">*/}
            {/*      <Clock className="h-5 w-5 text-primary" />*/}
            {/*      <div>*/}
            {/*        <h4 className="font-semibold">Weekdays</h4>*/}
            {/*        <p className="text-gray-600 text-sm">9:00 AM - 5:00 PM</p>*/}
            {/*      </div>*/}
            {/*    </div>*/}
            {/*    <div className="flex items-center space-x-3">*/}
            {/*      <Clock className="h-5 w-5 text-primary" />*/}
            {/*      <div>*/}
            {/*        <h4 className="font-semibold">Saturday</h4>*/}
            {/*        <p className="text-gray-600 text-sm">10:00 AM - 2:00 PM</p>*/}
            {/*      </div>*/}
            {/*    </div>*/}
            {/*    <div className="flex items-center space-x-3">*/}
            {/*      <Clock className="h-5 w-5 text-primary" />*/}
            {/*      <div>*/}
            {/*        <h4 className="font-semibold">Sunday</h4>*/}
            {/*        <p className="text-gray-600 text-sm">8:00 AM - 12:00 PM</p>*/}
            {/*      </div>*/}
            {/*    </div>*/}
            {/*  </CardContent>*/}
            {/*</Card>*/}
            
            {/*<Card className="shadow-lg bg-primary text-white">*/}
            {/*  <CardContent className="p-6">*/}
            {/*    <h3 className="font-semibold mb-2">Emergency Contact</h3>*/}
            {/*    <p className="text-sm text-blue-100 mb-4">*/}
            {/*      For urgent pastoral care or emergencies, please call our 24/7 helpline.*/}
            {/*    </p>*/}
            {/*    <Button variant="secondary" size="sm" className="w-full">*/}
            {/*      (555) 911-HELP*/}
            {/*    </Button>*/}
            {/*  </CardContent>*/}
            {/*</Card>*/}
          </div>
        </div>
      </div>
    </section>
  );
}