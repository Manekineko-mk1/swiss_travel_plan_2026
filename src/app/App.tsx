import { Header } from '../components/Header/Header';
import { OverviewSection } from '../sections/Overview/OverviewSection';
import { RouteSection } from '../sections/Route/RouteSection';

export function App() {
  return (
    <div className="page">
      <Header />
      <main>
        <OverviewSection />
        <RouteSection />
      </main>
    </div>
  );
}
