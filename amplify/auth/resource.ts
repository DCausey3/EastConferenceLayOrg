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
            fromEmail: "info@eastconferencelay.org",
            fromName: "East Conference Lay Organization",
            replyTo: "info@eastconferencelay.org"
        },
    },
    groups: ["ADMINS", "DISTRICT_LEADERS"],
});