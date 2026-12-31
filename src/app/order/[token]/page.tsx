import { PortalApp } from "./PortalApp";

export default async function OrderPortalPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <PortalApp token={token} />;
}
