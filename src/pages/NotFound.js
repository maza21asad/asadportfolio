import { Link } from "react-router-dom";
import PageStub from "../components/PageStub/pagestub";

function NotFound() {
  return (
    <PageStub
      eyebrow="404"
      title="Page not found"
      note="The page you are looking for does not exist."
    >
      <Link to="/" className="stub-link">
        Back to Home
      </Link>
    </PageStub>
  );
}

export default NotFound;
