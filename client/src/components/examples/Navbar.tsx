import Navbar from '../Navbar';
import { ThemeProvider } from '../ThemeProvider';

export default function NavbarExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen">
        <Navbar />
        <div className="h-[200vh] p-12">
          <p className="text-muted-foreground">Scroll to see navbar behavior</p>
        </div>
      </div>
    </ThemeProvider>
  );
}
