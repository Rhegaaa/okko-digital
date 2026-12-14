
import { adminPage } from '@/lib/admin-api';
import { GmbWorkboard } from '@/components/admin/gmb-workboard';
import { getWorkData } from '@/lib/gmb-work-data';
export const dynamic = 'force-dynamic';
export default async function ControlHome() {
  await adminPage();
  return <GmbWorkboard {...await getWorkData()} />;
}
