import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Terminal } from 'lucide-react';
import { Button } from '@/components/ui/button';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      '404 Error: User attempted to access non-existent route:',
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080B12] px-6 text-[#F8FAFC]">
      <div className="max-w-md rounded-2xl border border-slate-800 bg-[#0D111B] p-8 text-center shadow-card-elevated">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-300">
          <Terminal className="h-6 w-6" />
        </div>
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
          Error 404
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-50">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          The route{' '}
          <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-xs text-slate-200">
            {location.pathname}
          </code>{' '}
          does not exist on this portfolio.
        </p>
        <Button
          asChild
          className="mt-6 bg-sky-500 font-semibold text-slate-950 hover:bg-sky-400"
        >
          <Link to="/">
            <ArrowLeft className="h-4 w-4" />
            Return to Portfolio
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
