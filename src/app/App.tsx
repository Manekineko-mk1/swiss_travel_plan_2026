import { Header } from '../components/Header/Header';
import { OverviewSection } from '../sections/Overview/OverviewSection';
import { RouteSection } from '../sections/Route/RouteSection';
import { ZurichSection } from '../sections/Zurich/ZurichSection';
import { StoosSection } from '../sections/Stoos/StoosSection';

export function App() {
  return (
    <div className="page">
      <Header />
      <main>
        <OverviewSection />
        <RouteSection />
        <ZurichSection />
        <StoosSection />
      </main>
    </div>
  );
}
