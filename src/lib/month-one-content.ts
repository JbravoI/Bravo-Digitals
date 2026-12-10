export type TrainingModule = {
  number: number;
  title: string;
  outcome: string;
  videos: { title: string; youtubeId: string; description: string }[];
};

export const monthOneModules: TrainingModule[] = [
  {
    number: 1,
    title: "Azure subscriptions, resources, and resource groups",
    outcome: "Learn how Azure ownership, billing, deployment, and lifecycle boundaries fit together.",
    videos: [
      { title: "Azure Regions and Global Infrastructure", youtubeId: "x93O4hUzsO8", description: "How Azure regions and global cloud infrastructure are organised." },
      { title: "Understanding Cloud Costs", youtubeId: "dalPCDhDTKs", description: "Cloud pricing, cost management, and infrastructure cost drivers." },
      { title: "Month 1 Class Recording", youtubeId: "FlgFC7VfzOE", description: "Azure resource organisation and governance foundations." },
    ],
  },
  {
    number: 2,
    title: "Management groups, tags, and consistent resource organisation",
    outcome: "Organise subscriptions at scale and make resources easier to find, allocate, and govern.",
    videos: [
      { title: "Azure Management Groups, Subscriptions, Resource Groups, and Resources", youtubeId: "zfh0yIuWHew", description: "A practical walkthrough of Azure's resource hierarchy." },
      { title: "Month 1 Class Recording", youtubeId: "FlgFC7VfzOE", description: "Azure resource organisation and governance foundations." },
    ],
  },
  {
    number: 3,
    title: "RBAC and least-privilege access",
    outcome: "Control who can perform which actions at management-group, subscription, resource-group, and resource scope.",
    videos: [
      { title: "Month 1 Class Recording: RBAC & Azure Policy", youtubeId: "emdAtws5Ddk", description: "Securing Azure environments with RBAC and Azure Policy basics." },
    ],
  },
  {
    number: 4,
    title: "Azure Policy basics and governance guardrails",
    outcome: "Use Azure Policy to audit, deny, modify, or deploy configuration aligned with organisational rules.",
    videos: [
      { title: "Month 1 Class Recording: RBAC & Azure Policy", youtubeId: "emdAtws5Ddk", description: "Securing Azure environments with RBAC and Azure Policy basics." },
    ],
  },
  {
    number: 5,
    title: "Capacity, performance, availability, and cost monitoring",
    outcome: "Create an operational baseline from health signals and use it to respond to reliability and cost concerns.",
    videos: [],
  },
  {
    number: 6,
    title: "Hybrid connectivity with Azure Arc, ExpressRoute, and VPN Gateway",
    outcome: "Compare management-plane and private-connectivity choices for hybrid scenarios.",
    videos: [],
  },
];
