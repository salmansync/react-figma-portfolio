import { Link } from "react-router-dom";
import Container from "../components/Container";
import Button from "../components/Button";

const Error = () => {
  return (
    <section className="py-24 sm:py-32 bg-main font-Inter">
      <Container className="text-center">
        <p className="text-Green text-[13px] font-medium uppercase tracking-wider pb-3">
          // 404 NOT FOUND
        </p>
        <h1 className="text-white font-Space font-bold text-[44px] sm:text-[64px] leading-[110%] pb-4">
          Page not found
        </h1>
        <p className="text-[#94A3B8] text-[15px] sm:text-[17px] max-w-md mx-auto pb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link to="/">
          <Button btnName="Back to Home" variant="primary" />
        </Link>
      </Container>
    </section>
  );
};

export default Error;
