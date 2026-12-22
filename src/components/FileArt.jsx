export default function FileArt({ item }) {
  if (!item.tag) {
    return (
      <svg className="file-art" viewBox="0 0 64 54" aria-hidden="true">
        <path d="M3 9a5 5 0 0 1 5-5h15l6 6h27a5 5 0 0 1 5 5v31a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5Z" fill="#3d9df0" />
        <path d="M3 18h58v28a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5Z" fill="#79c3ff" />
      </svg>
    );
  }
  return (
    <svg className="file-art" viewBox="0 0 64 54" aria-hidden="true">
      <path d="M14 1h25l12 12v40H14Z" fill="#f4f6fa" /><path d="M39 1v12h12Z" fill="#c3cad8" />
      <rect x="8" y="25" width="42" height="17" rx="3" fill={item.color} />
      <text x="29" y="38" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">{item.tag}</text>
    </svg>
  );
}
