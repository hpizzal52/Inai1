
export const metadata = {
  title: "IntelliNerd AI",
  description: "AI Infrastructure for Biotech, Technology, and Healthcare"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
