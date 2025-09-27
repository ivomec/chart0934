
import PatientDetailClientPage from './components/PatientDetailClientPage';

interface PageProps {
  params: {
    id: string;
  };
}

// params는 Promise가 아니므로 await를 사용하지 않습니다.
export default function PatientPage({ params }: PageProps) {
  const { id } = params;
  return <PatientDetailClientPage patientId={id} />;
}
