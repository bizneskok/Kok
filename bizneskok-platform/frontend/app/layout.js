export const metadata = {
  title: "Bizneskok",
  description: "Biznes platforma"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
