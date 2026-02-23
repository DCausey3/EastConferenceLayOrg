import { defineAuth } from '@aws-amplify/backend';

export const auth = defineAuth({
    loginWith: {
        email: true,
    },
    userAttributes: {
        // Highly recommended for church organizations to capture names
        givenName: { required: true, mutable: true },
        familyName: { required: true, mutable: true },
    },
    senders: {
        email: {
            // IMPORTANT: This email must have a "Verified" status in SES
            fromEmail: "alachuacentraldistrictlay@gmail.com",
            fromName: "East Conference Lay Organization",
            replyTo: "11eastconf@gmail.com"
        },
    },
    groups: ["ADMINS", "DISTRICT_LEADERS"],
});