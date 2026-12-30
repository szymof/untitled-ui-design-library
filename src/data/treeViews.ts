export type TreeNodeKind = "folder" | "file" | "attachment" | "avatar";

export type TreeCheckState = "checked" | "unchecked" | "indeterminate";

export type TreeGuideSegment = "line" | "branch" | "none";

export interface TreeNodeData {
  id: string;
  label: string;
  kind: TreeNodeKind;
  avatar?: string;
  expanded?: boolean;
  selected?: boolean;
  checked?: boolean;
  children?: TreeNodeData[];
}

export const INITIAL_TREE_NODES: TreeNodeData[] = [
  {
    id: "organization",
    label: "Organization",
    kind: "folder",
    expanded: true,
    selected: true,
    children: [
      {
        id: "org-engineering",
        label: "Engineering",
        kind: "folder",
        expanded: false,
        selected: false,
        children: [
          { id: "org-frontend", label: "Frontend", kind: "folder", selected: false, checked: false },
          { id: "org-backend", label: "Backend", kind: "folder", selected: false, checked: false },
        ],
      },
      {
        id: "org-design",
        label: "Design",
        kind: "folder",
        expanded: true,
        selected: true,
        children: [
          {
            id: "sienna-hewitt",
            label: "Sienna Hewitt",
            kind: "avatar",
            avatar: "/assets/avatars-users/Image-1.jpg",
            selected: true,
            checked: true,
          },
          {
            id: "ammar-foley",
            label: "Ammar Foley",
            kind: "avatar",
            avatar: "/assets/avatars-users/Image-2.jpg",
            selected: true,
            checked: true,
          },
          {
            id: "caitlyn-king",
            label: "Caitlyn King",
            kind: "avatar",
            avatar: "/assets/avatars-users/Image-3.jpg",
            selected: true,
            checked: true,
          },
        ],
      },
      {
        id: "org-product",
        label: "Product",
        kind: "folder",
        expanded: false,
        selected: false,
        children: [
          { id: "org-roadmap", label: "Roadmap", kind: "file", selected: false, checked: false },
        ],
      },
      {
        id: "org-marketing",
        label: "Marketing",
        kind: "folder",
        expanded: false,
        selected: false,
        children: [
          { id: "org-campaigns", label: "Campaigns", kind: "file", selected: false, checked: false },
        ],
      },
      {
        id: "org-sales",
        label: "Sales",
        kind: "folder",
        expanded: false,
        selected: false,
        children: [
          { id: "org-playbook", label: "Playbook", kind: "file", selected: false, checked: false },
        ],
      },
      {
        id: "org-customer-success",
        label: "Customer Success",
        kind: "folder",
        expanded: false,
        selected: false,
        children: [
          { id: "org-onboarding", label: "Onboarding", kind: "file", selected: false, checked: false },
        ],
      },
      {
        id: "org-operations",
        label: "Operations",
        kind: "folder",
        expanded: false,
        selected: false,
        children: [
          { id: "org-sops", label: "SOPs", kind: "file", selected: false, checked: false },
        ],
      },
      {
        id: "org-finance",
        label: "Finance",
        kind: "folder",
        expanded: false,
        selected: false,
        children: [
          { id: "org-budgets", label: "Budgets", kind: "file", selected: false, checked: false },
        ],
      },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    kind: "folder",
    expanded: true,
    selected: true,
    children: [
      {
        id: "powersurge",
        label: "Powersurge",
        kind: "folder",
        expanded: true,
        selected: true,
        children: [
          {
            id: "client-brief",
            label: "Client brief",
            kind: "folder",
            expanded: true,
            selected: false,
            children: [
              { id: "brief-v1", label: "Brief_v1", kind: "file", selected: false, checked: false },
              { id: "brief-v2", label: "Brief_v2", kind: "file", selected: false, checked: false },
            ],
          },
          { id: "deliverables", label: "Deliverables", kind: "file", selected: false, checked: false },
          { id: "assets-zip", label: "assets.zip", kind: "attachment", selected: true, checked: true },
        ],
      },
      {
        id: "ikigai-labs",
        label: "Ikigai Labs",
        kind: "folder",
        expanded: false,
        selected: false,
        children: [
          { id: "specs", label: "Specs", kind: "file", selected: false, checked: false },
        ],
      },
      {
        id: "lightspeed",
        label: "Lightspeed",
        kind: "folder",
        expanded: false,
        selected: false,
        children: [
          { id: "design-system", label: "Design system", kind: "file", selected: false, checked: false },
        ],
      },
      {
        id: "voxel-labs",
        label: "Voxel Labs",
        kind: "folder",
        expanded: false,
        selected: false,
        children: [
          { id: "prototype", label: "Prototype", kind: "file", selected: false, checked: false },
        ],
      },
    ],
  },
  {
    id: "engineering",
    label: "Engineering",
    kind: "folder",
    expanded: false,
    selected: true,
    children: [
      { id: "architecture", label: "Architecture", kind: "file", selected: false, checked: true },
    ],
  },
  {
    id: "marketing",
    label: "Marketing",
    kind: "folder",
    expanded: false,
    selected: false,
    children: [
      { id: "brand-assets", label: "Brand assets", kind: "file", selected: false, checked: false },
    ],
  },
  {
    id: "customer-data",
    label: "Customer data",
    kind: "folder",
    expanded: false,
    selected: false,
    children: [
      { id: "exports", label: "Exports", kind: "file", selected: false, checked: false },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    kind: "folder",
    expanded: false,
    selected: false,
    children: [
      { id: "permissions", label: "Permissions", kind: "file", selected: false, checked: false },
    ],
  },
];

export function cloneTreeNodes(nodes: TreeNodeData[]): TreeNodeData[] {
  return nodes.map((node) => ({
    ...node,
    children: node.children ? cloneTreeNodes(node.children) : undefined,
  }));
}

export function getTreeNodeCheckState(node: TreeNodeData): TreeCheckState {
  if (!node.children?.length) {
    return node.checked ? "checked" : "unchecked";
  }
  const childStates = node.children.map(getTreeNodeCheckState);
  if (childStates.every((state) => state === "checked")) {
    return "checked";
  }
  if (childStates.some((state) => state === "checked" || state === "indeterminate")) {
    return "indeterminate";
  }
  return "unchecked";
}
