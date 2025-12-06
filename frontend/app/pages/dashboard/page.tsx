import URLShortenerForm from '@/app/components/ui/URLShortenerForm';
import URLTable from '@/app/components/ui/URLTable';

const DashboardPage = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <main className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <URLShortenerForm />
            <URLTable />
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
