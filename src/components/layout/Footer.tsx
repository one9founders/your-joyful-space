import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">IIT</span>
              </div>
              <span className="font-semibold text-lg">Startup Navigator</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-md">
              Your one-stop destination to explore the IIT Bombay startup ecosystem. 
              Discover grants, programs, mentors, and resources to turn your ideas into reality.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/grants" className="text-muted-foreground hover:text-foreground transition-colors">
                  Grants & Funding
                </Link>
              </li>
              <li>
                <Link to="/journey" className="text-muted-foreground hover:text-foreground transition-colors">
                  Journey Navigator
                </Link>
              </li>
              <li>
                <Link to="/bodies" className="text-muted-foreground hover:text-foreground transition-colors">
                  Ecosystem Bodies
                </Link>
              </li>
              <li>
                <Link to="/resources" className="text-muted-foreground hover:text-foreground transition-colors">
                  Learning Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h3 className="font-semibold mb-4">Connect</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/faculty" className="text-muted-foreground hover:text-foreground transition-colors">
                  Faculty Mentors
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-muted-foreground hover:text-foreground transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/stories" className="text-muted-foreground hover:text-foreground transition-colors">
                  Success Stories
                </Link>
              </li>
              <li>
                <a 
                  href="https://www.iitb.ac.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  IIT Bombay ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} IITB Startup Ecosystem Navigator. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-foreground transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
