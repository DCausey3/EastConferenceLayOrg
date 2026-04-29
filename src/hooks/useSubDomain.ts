const subdomainRoutes: Record<string, string> = {
    alachuacentral: "/AlachuaCentral",
    suwanneenorth: "/SuwanneeNorth",
    southdistrict: "/SouthDistrict",
};

export const useSubdomain = () => {
    const host = window.location.hostname;
    // host = "alachuacentral.eastconferencelay.org"
    const parts = host.split(".");

    // If subdomain exists (more than 2 parts)
    const subdomain = parts.length > 2 ? parts[0] : null;
    const route = subdomain ? subdomainRoutes[subdomain] : null;

    return { subdomain, route };
};