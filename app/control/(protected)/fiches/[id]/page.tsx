import { notFound } from 'next/navigation';
import { adminPage } from '@/lib/admin-api';
import { GmbWorkboard } from '@/components/admin/gmb-workboard';
import { getWorkData } from '@/lib/gmb-work-data';
export const dynamic='force-dynamic';
export default async function ProfilePage({params}:{params:Promise<{id:string}>}) {
  await adminPage();
  const {id}=await params;const data=await getWorkData(id);if(!data.profiles.some(p=>p.id===id))notFound();
  return <GmbWorkboard {...data} selectedId={id} />;
}
