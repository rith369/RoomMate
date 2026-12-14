import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Badge, Button, Card } from '../components/ui';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-lg mx-auto py-12">
      <Card variant="featured" padding="lg" className="text-center space-y-4">
        <div className="flex justify-center">
          <Badge variant="highlight" brutal>
            404 &middot; Route Not Found
          </Badge>
        </div>
        <h1 className="text-2xl font-display font-bold text-[#202020]">
          This RoomMate page does not exist
        </h1>
        <p className="text-sm text-[#737373]">
          The link you followed may have moved. Return to Find a Room to continue exploring accommodations in Cambodia.
        </p>
        <div className="pt-2 flex justify-center">
          <Button variant="primary" onClick={() => navigate('/find-room')}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Find a Room
          </Button>
        </div>
      </Card>
    </div>
  );
}
