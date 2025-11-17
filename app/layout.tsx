export const metadata = {
  title: "Cinematic 3D: Diamond Center, Antwerp",
  description: "A cinematic 3D render inspired by the Diamond Center, Antwerp, Belgium.",
  metadataBase: new URL("https://agentic-a49043d9.vercel.app")
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body style={{ margin: 0, background: "#0a0a0a", color: "white" }}>{children}</body>
    </html>
  );
}
