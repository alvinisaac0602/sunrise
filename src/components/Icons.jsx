function BaseIcon({ children, size = 20, className = '', strokeWidth = 1.75 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export function HomeIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 001 1h12a1 1 0 001-1V9.5" />
      <path d="M9.5 21v-6h5v6" />
    </BaseIcon>
  )
}

export function OrdersIcon(props) {
  return (
    <BaseIcon {...props}>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </BaseIcon>
  )
}

export function ChatIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M21 12a8 8 0 01-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1121 12z" />
    </BaseIcon>
  )
}

export function TeamIcon(props) {
  return (
    <BaseIcon {...props}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0113 0" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M16.5 14a5.2 5.2 0 015 5.2V20" />
    </BaseIcon>
  )
}

export function WalletIcon(props) {
  return (
    <BaseIcon {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M16 12h5" />
      <circle cx="16.5" cy="12" r="1" fill="currentColor" stroke="none" />
      <path d="M3 9h18" />
    </BaseIcon>
  )
}

export function UserIcon(props) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20a7.5 7.5 0 0115 0" />
    </BaseIcon>
  )
}

export function SearchIcon(props) {
  return (
    <BaseIcon {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.8-3.8" />
    </BaseIcon>
  )
}

export function ArrowLeftIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M19 12H5M11 18l-6-6 6-6" />
    </BaseIcon>
  )
}

export function ArrowRightIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </BaseIcon>
  )
}

export function CheckIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </BaseIcon>
  )
}

export function CloseIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M18 6L6 18M6 6l12 12" />
    </BaseIcon>
  )
}

export function PlusIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M12 5v14M5 12h14" />
    </BaseIcon>
  )
}

export function MinusIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M5 12h14" />
    </BaseIcon>
  )
}

export function EditIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
    </BaseIcon>
  )
}

export function TrashIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M4 7h16" />
      <path d="M10 11v6M14 11v6" />
      <path d="M6 7l1 13a1.5 1.5 0 001.5 1.4h7A1.5 1.5 0 0017 20l1-13" />
      <path d="M9 7V4.5A1.5 1.5 0 0110.5 3h3A1.5 1.5 0 0115 4.5V7" />
    </BaseIcon>
  )
}

export function ShieldIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M12 3l8 3.5v5.5c0 4.5-3.2 8-8 9.5-4.8-1.5-8-5-8-9.5V6.5L12 3z" />
      <path d="M9 12l2 2 4-4" />
    </BaseIcon>
  )
}

export function LockIcon(props) {
  return (
    <BaseIcon {...props}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 018 0v4" />
    </BaseIcon>
  )
}

export function DownloadIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M12 4v11M7.5 10.5L12 15l4.5-4.5" />
      <path d="M4 19h16" />
    </BaseIcon>
  )
}

export function InfoIcon(props) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </BaseIcon>
  )
}

export function MailIcon(props) {
  return (
    <BaseIcon {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </BaseIcon>
  )
}

export function HelpIcon(props) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 015 0c0 1.8-2.5 2-2.5 3.5" />
      <path d="M12 16.5h.01" />
    </BaseIcon>
  )
}

export function LogOutIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M10 4H6a2 2 0 00-2 2v12a2 2 0 002 2h4" />
      <path d="M14 16l4-4-4-4M18 12H9" />
    </BaseIcon>
  )
}

export function CopyIcon(props) {
  return (
    <BaseIcon {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v1" />
    </BaseIcon>
  )
}

export function BuildingIcon(props) {
  return (
    <BaseIcon {...props}>
      <rect x="4" y="3" width="16" height="18" rx="1.5" />
      <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3" />
    </BaseIcon>
  )
}

export function MapPinIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M12 21s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </BaseIcon>
  )
}

export function BedIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M3 18V7M3 14h18v4M7 14v-3a2 2 0 012-2h9a3 3 0 013 3v2" />
      <circle cx="7" cy="11" r="1.5" />
    </BaseIcon>
  )
}

export function BathIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M4 12h16v3a4 4 0 01-4 4H8a4 4 0 01-4-4v-3z" />
      <path d="M6 12V6a2 2 0 014 0v1M7 19l-1 2M17 19l1 2" />
    </BaseIcon>
  )
}

export function AreaIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
      <path d="M9 9h6v6H9z" />
    </BaseIcon>
  )
}

export function TrendingUpIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </BaseIcon>
  )
}

export function SendIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M21 3L10 14" />
      <path d="M21 3l-7 18-4-7-7-4 18-7z" />
    </BaseIcon>
  )
}

export function SettingsIcon(props) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.6 1.6 0 00.3 1.8l.1.1a2 2 0 01-2.8 2.8l-.1-.1a1.6 1.6 0 00-1.8-.3 1.6 1.6 0 00-1 1.5V21a2 2 0 01-4 0v-.1a1.6 1.6 0 00-1-1.5 1.6 1.6 0 00-1.8.3l-.1.1a2 2 0 01-2.8-2.8l.1-.1a1.6 1.6 0 00.3-1.8 1.6 1.6 0 00-1.5-1H3a2 2 0 010-4h.1a1.6 1.6 0 001.5-1 1.6 1.6 0 00-.3-1.8l-.1-.1a2 2 0 012.8-2.8l.1.1a1.6 1.6 0 001.8.3H9a1.6 1.6 0 001-1.5V3a2 2 0 014 0v.1a1.6 1.6 0 001 1.5 1.6 1.6 0 001.8-.3l.1-.1a2 2 0 012.8 2.8l-.1.1a1.6 1.6 0 00-.3 1.8V9a1.6 1.6 0 001.5 1H21a2 2 0 010 4h-.1a1.6 1.6 0 00-1.5 1z" />
    </BaseIcon>
  )
}

export function SlidersIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" />
      <circle cx="16" cy="6" r="2" />
      <circle cx="10" cy="12" r="2" />
      <circle cx="18" cy="18" r="2" />
    </BaseIcon>
  )
}

export function RefreshIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M3 12a9 9 0 0115.3-6.4L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 01-15.3 6.4L3 16" />
      <path d="M3 21v-5h5" />
    </BaseIcon>
  )
}

export function AlertIcon(props) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4M12 16h.01" />
    </BaseIcon>
  )
}

export function ExternalIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M14 4h6v6M10 14L20 4" />
      <path d="M19 14v4a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h4" />
    </BaseIcon>
  )
}

export function MenuIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </BaseIcon>
  )
}

export function ArrowDownLeftIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M17 7L7 17M15 17H7V9" />
    </BaseIcon>
  )
}

export function ArrowUpRightIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M7 17L17 7M9 7h8v8" />
    </BaseIcon>
  )
}

export function LayoutIcon(props) {
  return (
    <BaseIcon {...props}>
      <rect x="3" y="3" width="8" height="8" rx="1.5" />
      <rect x="13" y="3" width="8" height="5" rx="1.5" />
      <rect x="13" y="10" width="8" height="11" rx="1.5" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" />
    </BaseIcon>
  )
}

export function ChevronDownIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M6 9l6 6 6-6" />
    </BaseIcon>
  )
}
