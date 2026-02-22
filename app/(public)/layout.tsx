import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>{children}</main>
    </>
  );
}
