export default function AuthGuard({ isAllowed, children, fallback = null }) {
  if (!isAllowed) return fallback;
  return children;
}
