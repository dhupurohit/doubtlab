import Container from "./Container";

const Footer = () => {
  return (
    <footer className="border-t border-(--color-border) py-10 mt-20">
      <Container>
        <div className="text-center text-sm text-gray-500 space-y-2">

          <p className="font-medium text-(--color-primary)">
            Purohit Infotech
          </p>

          <p>
            Structured doubt-solving platform for BCA students.
          </p>

          <p className="text-xs">
            © {new Date().getFullYear()} All rights reserved
          </p>

        </div>
      </Container>
    </footer>
  );
};

export default Footer;