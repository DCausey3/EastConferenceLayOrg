declare module '*.jpg';
declare module '*.jpeg';
declare module '*.png';
declare module '*.svg';
declare module '*.gif';

import React from "react";

declare global {
    namespace JSX {
        interface IntrinsicElements {
            "stripe-buy-button": React.DetailedHTMLProps<
                React.HTMLAttributes<HTMLElement>,
                HTMLElement
            > & {
                "buy-button-id": string;
                "publishable-key": string;
            };
        }
    }
}

export {};
