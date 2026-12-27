import { FC } from "react"

const createIcon =
  (path: string): FC<{ className?: string }> =>
  ({ className = "size-4" }) => (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d={path} />
    </svg>
  )

export const PlayIcon = createIcon("M4.5 2.5l9 5.5-9 5.5z")
export const PauseIcon = createIcon("M3 2.5h3.5v11H3zM9.5 2.5H13v11H9.5z")
export const SpeakerIcon = createIcon(
  "M8.5 2v12L4.5 10.5H1.5v-5h3zM10.5 5.2a4 4 0 0 1 0 5.6l1 1a5.4 5.4 0 0 0 0-7.6zM12.6 3.1a7 7 0 0 1 0 9.8l1 1a8.4 8.4 0 0 0 0-11.8z",
)
export const SpeakerOffIcon = createIcon(
  "M8.5 2v12L4.5 10.5H1.5v-5h3zM10.6 5.5l-.9.9L11.3 8l-1.6 1.6.9.9 1.6-1.6 1.6 1.6.9-.9L13.1 8l1.6-1.6-.9-.9-1.6 1.6z",
)

export const LoadingIcon: FC<{ className?: string }> = ({
  className = "size-4",
}) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    className={`animate-spin ${className}`}
    aria-hidden
  >
    <path d="M8 2a6 6 0 1 0 6 6" />
  </svg>
)
