
import GuardianDetailPage from './components/GuardianDetailPage';

export default async function GuardianPage({ 
  params,
}: {
  params: { phone: string };
}) {
  // `params`는 Promise가 아니므로 await를 사용하지 않습니다.
  const decodedPhone = decodeURIComponent(params.phone);
  return <GuardianDetailPage phone={decodedPhone} />;
}
