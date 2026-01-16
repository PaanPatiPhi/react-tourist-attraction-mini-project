import { Link } from "lucide-react";

function CopyButton({ url }) {
  return (
    <button
      onClick={() => navigator.clipboard.writeText(url)}
      className="icon-copy"
    >
      <Link />
    </button>
  );
}

export default CopyButton;
