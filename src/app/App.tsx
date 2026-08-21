import { Header } from '../components/Header/Header';
import { OverviewSection } from '../sections/Overview/OverviewSection';
import { RouteSection } from '../sections/Route/RouteSection';
import { ZurichSection } from '../sections/Zurich/ZurichSection';
import { StoosSection } from '../sections/Stoos/StoosSection';
import { JungfrauSection } from '../sections/Jungfrau/JungfrauSection';

export function App() {
  return (
    <div className="page">
      <Header />
      <main>
        <OverviewSection />
        <RouteSection />
        <ZurichSection />
        <StoosSection />
        <JungfrauSection />
      </main>
    </div>
  );
}
