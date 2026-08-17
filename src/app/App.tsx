import { Header } from '../components/Header/Header';
import { OverviewSection } from '../sections/Overview/OverviewSection';

export function App() {
  return (
    <div className="page">
      <Header />
      <main>
        <OverviewSection />
      </main>
    </div>
  );
}
