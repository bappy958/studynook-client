import { Mail, Phone } from 'lucide-react';
import XIcon from '../icons/XIcon';
import InstagramIcon from '../icons/InstagramIcon';
import LinkedInIcon from '../icons/LinkedInIcon';
import FacebookIcon from '../icons/FacebookIcon';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border-default bg-surface-default py-12 px-4">
      <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <span className="font-serif text-xl font-bold text-ink-default">
              Study<span className="text-brass-default">Nook</span>
            </span>
            <p className="mt-2 text-sm text-foreground max-w-xs">
              Find your perfect quiet corner in the university library — study rooms
              designed for focused work and collaboration.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-ink-default mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-sm text-foreground hover:text-ink-default transition-colors">Home</a></li>
              <li><a href="/rooms" className="text-sm text-foreground hover:text-ink-default transition-colors">Rooms</a></li>
              <li><a href="/login" className="text-sm text-foreground hover:text-ink-default transition-colors">Login</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-ink-default mb-4 uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm text-foreground">
                <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                <p>library@university.edu</p>
              </li>
              <li className="flex items-start gap-2 text-sm text-foreground">
                <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                <p>(555) 123-4567</p>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-ink-default mb-4 uppercase tracking-wider">
              Follow Us
            </h4>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-lg border border-border-default flex items-center justify-center hover:bg-surface-muted transition-colors">
                <FacebookIcon className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg border border-border-default flex items-center justify-center hover:bg-surface-muted transition-colors">
                <XIcon className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg border border-border-default flex items-center justify-center hover:bg-surface-muted transition-colors">
                <LinkedInIcon className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg border border-border-default flex items-center justify-center hover:bg-surface-muted transition-colors">
                <InstagramIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-border-default pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-foreground">
          <p>© {new Date().getFullYear()} StudyNook University Library. All rights reserved.</p>
          <div className="flex gap-4 text-xs">
            <a href="#" className="hover:text-ink-default transition-colors">Privacy</a>
            <a href="#" className="hover:text-ink-default transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
