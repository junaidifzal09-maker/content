import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dashboard } from '@/components/Dashboard';
import { useAuth } from '@/hooks/useAuth';
import { Loader2 } from 'lucide-react';

const Index = () => {
  const { isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  // Override authentication for development/testing
  const overrideAuth = true; // Set to false to re-enable authentication

  useEffect(() => {
    if (!loading && !isAuthenticated && !overrideAuth) {
      navigate('/auth');
    }
  }, [isAuthenticated, loading, navigate, overrideAuth]);

  if (loading && !overrideAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated && !overrideAuth) {
    return null;
  }

  return <Dashboard />;
};

export default Index;
