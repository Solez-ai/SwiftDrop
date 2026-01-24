import { HomePage } from '@/pages/HomePage';
import { Header } from '@/components/Header';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <HomePage />
    </div>
  );
};

export default Index;
