import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FraudLensProvider } from "../context/FraudLensContext";

export const metadata = {
  title: "FraudLens",
  description: "Transaction anomaly and review dashboard (CPAN 144 project)",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <FraudLensProvider>
          <Navbar />
          <main className="page">{children}</main>
          <Footer />
        </FraudLensProvider>
      </body>
    </html>
  );
}
