export const release = {
  production: import.meta.env.PUBLIC_DA_RELEASE_MODE !== "preview",
} as const;

export const site = {
  name: "DelishAfrica®",
  title: "DelishAfrica® — Le goût d’un continent, mis en mouvement",
  description: "Restaurants africains, récits culinaires et livraison orchestrée dans une expérience internationale.",
  url: "https://delishafrica.me",
  locale: "fr_FR",
  indexable: release.production,
  mode: release.production ? "" : "C6 · private production-candidate preview",
  supportEmail: "support@delishafrica.me",
} as const;

export const appGateways = {
  client: {
    label: "Client",
    scheme: "delishafricaclient://",
    web: "https://client.delishafrica.me",
    preparedPath: "/open/client/",
  },
  merchant: {
    label: "Merchant",
    scheme: "delishafricamerchant://",
    web: "https://merchant.delishafrica.me",
    preparedPath: "/open/merchant/",
  },
  courier: {
    label: "Courier",
    scheme: "delishafricacourier://",
    web: "https://delishafrica.me/courier/",
    preparedPath: "/open/courier/",
  },
} as const;

// POG_LEGAL_IDENTITY_20261230_R1 — verified RCS and Guichet public register.
export const publisher = {
  name: "Purple Orchid Group S.à r.l.",
  register: "RCS Luxembourg B315464",
  businessPermit: "10202578 / 0",
  registeredOffice: "14, rue de la Fonderie, L-1531 Luxembourg",
  capital: "12 000 EUR",
  manager: "Raoul FANKEM",
  website: "https://www.purpleorchidgroup.com",
} as const;
